import { mkdir, readFile, readdir, rename, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { randomUUID } from 'node:crypto';
import { requestAnswer, selectQuestions, settings, summary } from './measure.mjs';
import { renderReport } from './report.mjs';

const directory = fileURLToPath(new URL('../../.cache/ai-citations/', import.meta.url));
const index = join(directory, 'index.html');
const questionsFile = new URL('./questions.json', import.meta.url);

async function save(file, content) {
    const temp = `${file}.${randomUUID()}.tmp`;
    await writeFile(temp, content, { mode: 0o600, flag: 'wx' });
    await rename(temp, file);
}

async function history() {
    const files = (await readdir(directory)).filter(f => /^run-[\dT.Z-]+-[a-f0-9-]+\.json$/.test(f));
    const runs = [];
    for (const file of files.sort().reverse()) {
        const run = JSON.parse(await readFile(join(directory, file), 'utf8'));
        if (run.version !== 1) throw new Error(`Unbekanntes Format in ${file}`);
        runs.push({ ...run, file });
    }
    return runs;
}

async function measure(questions, key) {
    const startedAt = new Date().toISOString();
    const file = join(directory, `run-${startedAt.replaceAll(':', '-')}-${randomUUID()}.json`);
    const rows = questions.map(q => ({ ...q, status: 'pending' }));
    const run = { version: 1, provider: 'OpenAI Responses API', startedAt, settings, rows };
    const persist = () => save(file, JSON.stringify(run, null, 2) + '\n');
    // Erst den lokalen Speicher prüfen, dann kostenpflichtige Anfragen senden.
    await persist();
    for (const row of rows) {
        console.log(`[${row.id}] ${row.prompt}`);
        row.requestedAt = new Date().toISOString();
        try {
            Object.assign(row, await requestAnswer(row.prompt, key));
        } catch (error) {
            Object.assign(row, { status: 'error', error: error.message });
        }
        await persist();
        if (row.status !== 'ok') {
            console.error(`Abbruch bei ${row.id}: ${row.error} Weitere Fragen bleiben offen.`);
            process.exitCode = 1;
            break;
        }
        console.log(`  ${row.citations.length} Belege · eigene Seite ${row.cited ? 'ja' : 'nein'} · Name ${row.mentioned ? 'ja' : 'nein'}`);
    }

    for (const branded of [false, true]) {
        const counts = summary(rows.filter(r => r.branded === branded));
        if (counts.total) {
            console.log(`${branded ? 'Mit Namen' : 'Offen'} · ${counts.valid} von ${counts.total} auswertbar · ${counts.cited} mit Link zur Website · ${counts.onlyMentioned} nur mit Namen`);
        }
    }
    console.log(`Messdaten: ${file}`);
}

async function main() {
    const { values } = parseArgs({
        options: { run: { type: 'boolean' }, id: { type: 'string' }, help: { type: 'boolean' } },
    });
    if (values.help) {
        console.log('npm run citations                       Fragen und Verlauf lokal anzeigen');
        console.log('npm run citations -- --run --id steam   Eine kostenpflichtige Frage stellen');
        console.log('npm run citations -- --run              Alle Fragen kostenpflichtig stellen');
        return;
    }
    const questions = selectQuestions(JSON.parse(await readFile(questionsFile, 'utf8')), values.id);
    await mkdir(directory, { recursive: true, mode: 0o700 });
    const runs = await history();
    if (values.run) {
        const key = process.env.OPENAI_API_KEY?.trim();
        if (!key) throw new Error('OPENAI_API_KEY fehlt in der Umgebung. Keine API-Anfrage gesendet.');
        console.log(`OpenAI · ${settings.model} · bis zu ${questions.length} kostenpflichtige Anfragen mit je einer Websuche`);
        await measure(questions, key);
    } else {
        console.log(`Offline · ${runs.length} gespeicherte Läufe · keine API-Anfrage`);
        for (const q of questions) console.log(`[${q.id}] ${q.prompt}`);
    }
    await save(index, renderReport(questions, values.run ? await history() : runs));
    console.log(`Bericht: ${index}`);
}

main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
});
