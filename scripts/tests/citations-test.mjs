import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { extractResult, linkInfo, requestAnswer, selectQuestions, settings, summary } from '../citations/measure.mjs';
import { comparable, renderReport } from '../citations/report.mjs';

const questions = JSON.parse(await readFile(new URL('../citations/questions.json', import.meta.url), 'utf8'));
const url = 'https://oliverjessner.at/blog/test/?utm_source=chatgpt.com&v=1#anfang';
const link = { type: 'url_citation', url, title: '<script>untrusted</script>' };
const search = { type: 'web_search_call', status: 'completed', action: { type: 'search', sources: [{ url }] } };
const message = (text, annotations = []) => ({
    type: 'message', role: 'assistant', status: 'completed',
    content: [{ type: 'output_text', text, annotations }],
});
const response = (...items) => ({
    model: settings.model, status: 'completed', output: [search, ...items],
});

test('Vollständige Liste, Auswahl und Schutz vor verzerrten offenen Fragen', () => {
    assert.equal(selectQuestions(questions).filter(q => !q.branded).length, 8);
    assert.equal(selectQuestions(questions).filter(q => q.branded).length, 2);
    assert.equal(selectQuestions(questions, 'steam').length, 1);
    assert.throws(() => selectQuestions(questions, 'unbekannt'));
    assert.throws(() => selectQuestions([...questions, questions[0]]));
    assert.throws(() => selectQuestions([{ ...questions[0], prompt: 'Wo schreibt Oliver Jessner?' }]));
});

test('Jede Frage nutzt eine unabhängige Responses-Anfrage mit maximal einer Websuche', async () => {
    const calls = [];
    const send = async (endpoint, options) => {
        assert.equal(endpoint, 'https://api.openai.com/v1/responses');
        assert.equal(options.headers.Authorization, 'Bearer offline');
        calls.push(JSON.parse(options.body));
        return Response.json(response(message('Text')));
    };
    for (const q of questions.slice(0, 2)) await requestAnswer(q.prompt, 'offline', send);
    assert.equal(calls.length, 2);
    for (const [i, body] of calls.entries()) {
        assert.equal(body.input, questions[i].prompt);
        assert.equal(body.store, false);
        assert.equal(body.previous_response_id, undefined);
        assert.equal(body.conversation, undefined);
        assert.equal(body.tools[0].type, 'web_search');
        assert.equal(body.tools[0].user_location.country, 'AT');
        assert.equal(body.tool_choice, 'required');
        assert.equal(body.max_tool_calls, 1);
    }
});

test('Gelesene Quellen und URLs im Text sind keine Zitate. Der Name wird separat erfasst.', () => {
    const result = extractResult(response(message(`**Oliver Jessner** schreibt dort: ${url}`)));
    assert.equal(result.mentioned, true);
    assert.equal(result.cited, false);
    assert.deepEqual(result.citations, []);
});

test('Alle Nachrichten, exakte Belege, keine mehrfache Wertung pro Frage', () => {
    const data = response(
        message('Quelle Oliver Jessner', [{ ...link, start_index: 7, end_index: 21 }]),
        message('Siehe Quelle', [link, { type: 'file_citation' }]),
    );
    const result = extractResult(data);
    assert.equal(result.mentioned, false);
    assert.equal(result.cited, true);
    assert.deepEqual(result.citations.map(c => c.url), [url, url]);
    const both = extractResult(response(message('Oliver Jessner berichtet.', [link])));
    assert.ok(both.cited && both.mentioned);
    const mention = extractResult(response(message('Oliver Jessner')));
    assert.deepEqual(summary([result, both, mention, { status: 'pending' }, { status: 'error' }]),
        { total: 5, valid: 3, cited: 2, onlyMentioned: 1, errors: 1 });
});

test('Domain und URL werden getrennt von der Gruppierung ausgewertet', () => {
    assert.equal(linkInfo(url).page, '/blog/test/?v=1');
    assert.equal(linkInfo('https://www.OLIVERJESSNER.at/').own, true);
    assert.equal(linkInfo('https://oliverjessner.at.example.org/').own, false);
    assert.equal(linkInfo('https://example.org/oliverjessner.at/').own, false);
    assert.equal(linkInfo('javascript:alert(1)'), null);
    assert.equal(linkInfo('https://oliverjessner.at@example.org/'), null);
});

test('Unvollständige Messungen sind keine Nulltreffer', () => {
    for (const data of [
        { ...response(message('Text')), status: 'incomplete' },
        { ...response(), output: [message('Text')] },
        response(), response(message('Text', [{ ...link, url: 'kein Link' }])),
    ]) assert.equal(extractResult(data).status, 'error');
});

test('API-Fehler werden ohne Wiederholung und ohne Zugangsdaten gemeldet', async () => {
    let calls = 0;
    await assert.rejects(requestAnswer('Frage', 'offline-secret', async () => {
        calls++;
        return new Response('offline-secret', { status: 401 });
    }), e => e.message.includes('401') && !e.message.includes('offline-secret'));
    assert.equal(calls, 1);
});

test('Vergleich erfordert identische Fragen und Einstellungen. HTML schützt vor fremdem Markup.', () => {
    const rows = questions.map(q => ({ ...q, ...extractResult(response(message('Text', [link]))) }));
    const run = { settings, rows, startedAt: '2026-12-28T08:30:00Z', file: 'offline.json' };
    assert.ok(comparable(run, questions));
    assert.ok(!comparable(run, questions.slice(1)));
    assert.ok(!comparable({ ...run, settings: { ...settings, max_tool_calls: 2 } }, questions));
    assert.ok(!comparable(run, questions.map(q => ({ ...q, prompt: q.prompt + ' Neu' }))));
    assert.ok(!comparable({ ...run, rows: rows.map(r => ({ ...r, status: 'error' })) }, questions));
    const page = renderReport(questions, [run]);
    assert.ok(page.includes('8 / 8') && page.includes('2 / 2'));
    assert.ok(page.includes('&lt;script&gt;untrusted'));
    assert.ok(page.includes('utm_source=chatgpt.com&amp;v=1#anfang'));
    assert.ok(!page.includes('<script>'));
    assert.ok(renderReport(questions, []).includes('Noch keine Anfragen'));
});
