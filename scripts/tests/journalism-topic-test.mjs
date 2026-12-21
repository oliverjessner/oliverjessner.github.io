import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildJournalismTopic } from '../plugins/journalism-topic.js';

const config = JSON.parse(fs.readFileSync('_data/blog/ai_slop.json', 'utf8'));
const publications = {
  golem: JSON.parse(fs.readFileSync('_data/publications/golem.json', 'utf8')),
  publications: JSON.parse(fs.readFileSync('_data/publications/publications.json', 'utf8')),
};
const before = JSON.stringify({ config, publications });
const model = buildJournalismTopic(config, publications);
assert.deepEqual(model.research.map(article => article.id), [55, 54, 51]);
assert.deepEqual(model.research.map(article => article.date), ['2026-12-08', '2026-10-30', '2026-08-18']);
for (const article of model.research) {
  const record = publications.golem.find(record => record.id === article.id);
  assert.equal(article.title, record.title);
  assert.equal(article.url, record.link);
  assert.equal(article.image, record.image);
  assert.equal(article.publisher, 'Golem.de');
  assert.ok(fs.existsSync('.' + article.image));
}
assert.deepEqual(model.dataMaterials.map(material => material.url), [
  '/blog/2026-12-09-ki-labels-auf-social-media-datensatz-und-methodik/',
  'https://doi.org/10.5281/zenodo.25017267',
  '/blog/2026-11-09-ki-auf-steam-datensatz-und-methodik-zur-golem-recherche/',
  'https://doi.org/10.5281/zenodo.25493602',
]);
assert.deepEqual(model.dataMaterials, model.research.flatMap(article => article.materials));
assert.match(model.dataMaterials[1].resource_note, /156 dokumentierte Einzelergebnisse/);
assert.match(model.dataMaterials[3].resource_note, /2\.803 Spielen/);
assert.equal(JSON.stringify({ config, publications }), before, 'Inputs remain unchanged');
const modified = structuredClone(publications);
const edited = modified.golem.find(article => article.id === 55);
edited.title = 'Geänderter Titel in der Publikationsquelle';
assert.equal(buildJournalismTopic(config, modified).research[0].title, edited.title, 'Metadata stays source-backed');
const optional = structuredClone(config);
optional.research[0].materials.push({ label: '', kind: 'Datensatz', url: '/leer/' },
  { label: 'Unsicher', kind: 'Datensatz', url: 'javascript:alert(1)' },
  { label: 'Extern', kind: 'Datensatz', url: '//invalid.example/' },
  { label: 'Leerzeichen', kind: 'Datensatz', url: '/invalid path/' });
assert.deepEqual(buildJournalismTopic(optional, publications).dataMaterials, model.dataMaterials);
assert.throws(() => buildJournalismTopic({ research: [{ source: 'golem', id: 999 }] }, publications), /incomplete/);
assert.throws(() => buildJournalismTopic({ research: [config.research[0], config.research[0]] }, publications), /Duplicate/);
console.log('[journalism-topic-test] PASS: real source IDs, chronology, metadata updates, local images, immutable inputs and absent/invalid material handling.');
