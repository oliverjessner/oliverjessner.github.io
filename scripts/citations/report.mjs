import { linkInfo, settings, summary } from './measure.mjs';

const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const date = new Intl.DateTimeFormat('de-AT', {
    dateStyle: 'medium', timeStyle: 'medium', timeZone: 'Europe/Vienna',
});
const when = run => date.format(new Date(run.startedAt));
const tally = rows => {
    const { cited, valid } = summary(rows);
    return valid ? `${cited} / ${valid}` : '–';
};

// Ein Einzelversuch und eine geänderte Fragenliste bilden jeweils eine eigene Reihe.
export function comparable(run, questions) {
    return JSON.stringify(run.settings) === JSON.stringify(settings)
        && run.rows.length === questions.length
        && run.rows.every((r, i) => r.id === questions[i].id && r.prompt === questions[i].prompt
            && r.branded === questions[i].branded && r.status === 'ok' && r.model === settings.model);
}

function sources(rows, own) {
    const counts = new Map();
    for (const row of rows.filter(r => r.status === 'ok' && !r.branded)) {
        const seen = new Set();
        for (const citation of row.citations) {
            const link = linkInfo(citation.url);
            if (!link || link.own !== own) continue;
            const key = own ? link.page : link.host;
            if (seen.has(key)) continue;
            seen.add(key);
            counts.set(key, (counts.get(key) ?? 0) + 1);
        }
    }
    const items = [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'de'));
    if (!items.length) return '<p>Keine Belege in den offenen Fragen.</p>';
    return `<ol>${items.slice(0, 5).map(([key, n]) =>
        `<li><b>${n} ×</b> ${escape(key)}</li>`).join('')}</ol>`;
}

function result(row) {
    if (row.status === 'error') return `<p class="warn">${escape(row.error)}</p>`;
    if (row.status !== 'ok') return '<p>Keine abgeschlossene Messung.</p>';
    const links = [...new Map(row.citations.map(c => [c.url, c])).values()];
    return `<p>Website zitiert <b>${row.cited ? 'ja' : 'nein'}</b> · Name im Text <b>${row.mentioned ? 'ja' : 'nein'}</b>
        · ${row.citations.length} URL-Belege</p>
        <ul>${links.map(({ url, title }) => {
            const info = linkInfo(url);
            if (!info) return '';
            return `<li><a href="${escape(url)}" rel="noreferrer">${escape(title || info.host)}</a>
                <small>${escape(url)}</small></li>`;
        }).join('')}</ul>`;
}

function reportRun(run, index) {
    const open = run.rows.filter(r => !r.branded);
    const branded = run.rows.filter(r => r.branded);
    const { total, valid, errors } = summary(run.rows);
    const models = new Set(run.rows.map(r => r.model).filter(Boolean));
    return `<details id="lauf-${index}" ${index === 0 ? 'open' : ''}>
        <summary>${when(run)} · ${valid} von ${total} auswertbar</summary>
        <p>${escape([...models].join(', ') || run.settings.model)} · <a href="${escape(run.file)}">Antworten und Originalbelege als JSON</a></p>
        ${valid < total ? `<p class="warn">${errors} Fehler · ${total - valid - errors} offen. Dieser Lauf fehlt im Zeitvergleich.</p>` : ''}
        <p>Website zitiert bei offenen Fragen <b>${tally(open)}</b> · bei Fragen mit Namen <b>${tally(branded)}</b></p>
        ${open.length ? `<div class="sources">
            <section><h3>Eigene Seiten</h3>${sources(open, true)}</section>
            <section><h3>Andere Domains</h3>${sources(open, false)}</section>
        </div><small>Jeweils die fünf häufigsten, gezählt pro offener Frage.</small>` : ''}
        ${run.rows.map(row => `<section class="question">
            <small>${escape(row.topic)} · ${row.branded ? 'Mit Namen' : 'Offen'}</small>
            <h3>${escape(row.prompt)}</h3>${result(row)}
        </section>`).join('')}
    </details>`;
}

function comparison(runs) {
    if (!runs.length) return '<p>Für diese Auswahl gibt es noch keinen vollständigen Lauf mit identischem Modell und identischen Einstellungen.</p>';
    return `<div class="table" tabindex="0" role="region" aria-label="Messungen vergleichen"><table>
        <thead><tr><th>Zeit in Wien</th><th>Offen · zitiert</th><th>Offen · nur Name</th><th>Mit Namen · zitiert</th></tr></thead>
        <tbody>${runs.map(run => {
            const open = run.rows.filter(r => !r.branded);
            const stats = summary(open);
            return `<tr><th scope="row">${when(run)}</th><td>${tally(open)}</td>
                <td>${stats.valid ? `${stats.onlyMentioned} / ${stats.valid}` : '–'}</td>
                <td>${tally(run.rows.filter(r => r.branded))}</td></tr>`;
        }).join('')}</tbody></table></div>`;
}

export function renderReport(questions, runs) {
    const matching = runs.filter(run => comparable(run, questions));
    const neutral = questions.filter(q => !q.branded).length;
    return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'">
<title>Wer zitiert oliverjessner.at?</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#f7f4e9;color:#122e36;font:1.04rem/1.55 system-ui,sans-serif}
main{width:min(64rem,100% - 2rem);margin:clamp(1rem,5vw,4rem) auto;overflow-wrap:anywhere}
header{background:#122e36;color:#fff9e9;padding:clamp(1.25rem,4vw,3rem);border-radius:1rem}
header b{color:#ffce52}header p{margin-bottom:0}
h1,h2,h3{line-height:1.15;text-wrap:balance;letter-spacing:-.02em}
h1{font-size:clamp(2rem,4.8vw,3.8rem);max-width:22ch;margin:.45em 0}
h2{margin-top:1.8em}h3{margin:.5rem 0}
a{color:#005b50;text-underline-offset:.2em;font-weight:650}
small{display:block;color:#465c63}details,.table{background:#fff;margin:1rem 0;padding:1.1rem;border:1px solid #c1ccc8;border-radius:.9rem}
summary{font-weight:bold;cursor:pointer}summary::marker{color:#006356}
:focus-visible{outline:3px solid #a43519;outline-offset:4px}
.sources{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr));gap:1rem;margin:1.5rem 0 .4rem}
.sources section{padding:1rem;background:#ebf6f2;border-radius:.6rem;min-width:0}
ol,ul{padding:0;list-style:none}li{margin-block:.65rem}
.question{border-top:1px solid #c1ccc8;margin-top:1.4rem;padding-top:1.2rem}
b,td{color:#005b50;font-weight:bold}.warn{color:#9e321b;font-weight:bold}
.table{overflow:auto}table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums}
th,td{text-align:left;padding:.7rem;white-space:nowrap;border-bottom:1px solid #c1ccc8}
</style>
</head>
<body><main>
<header>
<b>oliverjessner.at · OpenAI Responses API · Österreich</b>
<h1>Bei welchen Fragen wird die Website zitiert?</h1>
<p>${neutral} offene Fragen · ${questions.length - neutral} mit Namen · ${escape(settings.model)}</p>
</header>
<h2>Vergleich der Messungen</h2>
<p>Eine Frage zählt einmal, auch wenn mehrere eigene Seiten verlinkt sind. „Nur Name“ zählt Antworten mit Oliver Jessner im Text ohne Quellenlink zu oliverjessner.at.</p>
${comparison(matching)}
<details ${runs.length ? '' : 'open'}><summary>Aktuelle Fragen</summary>
<ol>${questions.map(q => `<li><b>${escape(q.id)} · ${q.branded ? 'Mit Namen' : 'Offen'}</b><br>${escape(q.prompt)}</li>`).join('')}</ol>
</details>
<h2>Alle Läufe mit Quellen</h2>
<p>Auch Einzelversuche und abgebrochene Läufe sind hier sichtbar. Der Vergleich oben berücksichtigt nur vollständige Läufe mit derselben Fragenauswahl und Konfiguration.</p>
${runs.length ? runs.map(reportRun).join('\n') : '<p>Noch keine Anfragen gespeichert.</p>'}
<p>Jeder Lauf ist eine Stichprobe der API. Er zeigt weder die Häufigkeit echter Nutzerfragen noch die Ergebnisse einzelner ChatGPT-Nutzer.</p>
</main></body></html>`;
}
