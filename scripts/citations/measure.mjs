// Jede Messung ist ein unabhängiger Responses-Aufruf mit identischen Einstellungen.
export const settings = {
    model: 'gpt-5.4-mini-2026-03-17',
    store: false,
    instructions: 'Antworte auf Deutsch in höchstens 180 Wörtern. Nutze die Websuche und belege deine Aussagen mit Quellen direkt im Text.',
    tools: [{ type: 'web_search', user_location: { type: 'approximate', country: 'AT' } }],
    tool_choice: 'required',
    max_tool_calls: 1,
    max_output_tokens: 1600,
    reasoning: { effort: 'low' },
};

const name = /\bOliver\s+Jessner\b/iu;

export function selectQuestions(questions, id) {
    if (!Array.isArray(questions) || !questions.length) throw new Error('Die Fragenliste ist leer.');
    const seen = new Set();
    for (const q of questions) {
        if (!q || typeof q.id !== 'string' || !/^[a-z0-9-]+$/.test(q.id) || seen.has(q.id)
            || typeof q.topic !== 'string' || !q.topic.trim() || typeof q.prompt !== 'string' || !q.prompt.trim()
            || typeof q.branded !== 'boolean' || (!q.branded && (name.test(q.prompt) || /oliverjessner\.at/i.test(q.prompt)))) {
            throw new Error(`Ungültige, doppelte oder falsch zugeordnete Frage: ${q?.id}`);
        }
        seen.add(q.id);
    }
    if (id === undefined) return questions;
    if (!seen.has(id)) throw new Error(`Unbekannte Frage: ${id}`);
    return questions.filter(q => q.id === id);
}

export function linkInfo(url) {
    if (typeof url !== 'string' || !URL.canParse(url)) return null;
    const parsed = new URL(url);
    if (!['https:', 'http:'].includes(parsed.protocol) || parsed.username || parsed.password) return null;
    const host = parsed.hostname.toLowerCase().replace(/\.$/, '').replace(/^www\./, '');
    const own = host === 'oliverjessner.at';
    // Nur für die Übersicht vereinheitlichen. Der Beleg behält die Original-URL.
    for (const key of [...parsed.searchParams.keys()]) {
        if (/^utm_/i.test(key)) parsed.searchParams.delete(key);
    }
    return { own, host, page: parsed.pathname + parsed.search };
}

function mentionsAuthor(text, annotations) {
    // Quellenlabels und ausgeschriebene URLs gehören nicht zum Antworttext.
    const chars = Array.from(text);
    for (const { start_index, end_index } of annotations) {
        if (Number.isInteger(start_index) && Number.isInteger(end_index)
            && start_index >= 0 && start_index < end_index && end_index <= chars.length) {
            chars.fill(' ', start_index, end_index);
        }
    }
    return name.test(chars.join('').replace(/https?:\/\/\S+/gi, ' ').replace(/[*_]/g, ''));
}

export function extractResult(response) {
    const output = Array.isArray(response?.output) ? response.output : [];
    const searches = output.filter(i => i.type === 'web_search_call' && i.status === 'completed');
    const parts = output.filter(i => i.type === 'message' && i.role === 'assistant')
        .flatMap(m => m.content ?? []);
    const meta = {
        responseId: response?.id, model: response?.model,
        usage: response?.usage, searchCalls: searches.length,
    };
    const failed = error => ({ ...meta, status: 'error', error });
    if (response?.status !== 'completed') return failed('Antwort unvollständig oder fehlgeschlagen.');
    if (!searches.length) return failed('Keine abgeschlossene Websuche.');
    if (parts.some(p => p.type === 'refusal')) return failed('Antwort abgelehnt.');

    const answer = [];
    const citations = [];
    let mentioned = false;
    for (const part of parts) {
        if (part.type !== 'output_text' || !part.text?.trim()) continue;
        if (!Array.isArray(part.annotations)) return failed('Quellenangaben fehlen im Antwortformat.');
        const annotations = part.annotations.filter(a => a.type === 'url_citation');
        mentioned ||= mentionsAuthor(part.text, annotations);
        for (const a of annotations) {
            const info = linkInfo(a.url);
            if (!info) return failed('Unlesbare URL in einem Quellenbeleg.');
            citations.push({
                url: a.url, title: a.title, own: info.own,
                part: answer.length, start: a.start_index, end: a.end_index,
            });
        }
        answer.push(part.text);
    }
    if (!answer.length) return failed('Kein auswertbarer Text.');
    return { ...meta, status: 'ok', mentioned, cited: citations.some(c => c.own), citations, answer };
}

export function summary(rows) {
    const ok = rows.filter(r => r.status === 'ok');
    return {
        total: rows.length, valid: ok.length,
        cited: ok.filter(r => r.cited).length,
        onlyMentioned: ok.filter(r => r.mentioned && !r.cited).length,
        errors: rows.filter(r => r.status === 'error').length,
    };
}

export async function requestAnswer(prompt, key, send = fetch) {
    // Kein automatisches Wiederholen. Auch eine Anfrage mit Timeout kann Kosten verursachen.
    let response;
    try {
        response = await send('https://api.openai.com/v1/responses', {
            method: 'POST',
            redirect: 'error',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
            body: JSON.stringify({ ...settings, input: prompt }),
            signal: AbortSignal.timeout(120_000),
        });
    } catch {
        throw new Error('Netzwerkfehler oder Timeout. Die Anfrage wurde nicht wiederholt.');
    }
    // Weder HTTP-Header noch Fehlertexte des Anbieters in den Bericht übernehmen.
    if (!response.ok) {
        const hints = { 400: 'Anfrage oder Modelloptionen prüfen.', 401: 'API-Key prüfen.',
            403: 'Projektberechtigung prüfen.', 404: 'Modellzugriff prüfen.', 429: 'Limit oder Guthaben prüfen.' };
        throw new Error(`OpenAI HTTP ${response.status}. ${hints[response.status] ?? 'Abruf fehlgeschlagen.'}`);
    }
    try {
        return extractResult(await response.json());
    } catch {
        throw new Error('Antwortformat konnte nicht verarbeitet werden.');
    }
}
