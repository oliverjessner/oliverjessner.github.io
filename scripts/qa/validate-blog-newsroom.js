import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseDocument, DomUtils } from 'htmlparser2';
import { postUrl } from '../plugins/blog-newsroom.js';
import { publishedArticleSources } from '../plugins/article-sources.js';

const sources = publishedArticleSources();
const origin = 'https://oliverjessner.at';
const articleUrls = new Set(sources.map(postUrl));
assert.equal(articleUrls.size, sources.length, 'One unique route per article across both folders');
for (const source of sources) {
  assert.equal(source.inputPath.startsWith('./collections/_tuts/'), source.data.editorial_type === 'tutorial', source.inputPath);
  assert.ok(fs.existsSync(path.join('_site', postUrl(source), 'index.html')), `Missing article: ${postUrl(source)}`);
}

function checkPage(kind, index, pages, expected, dates) {
  const file = pages[index];
  const pagePath = n => n === 1 ? `/${kind}/` : `/${kind}/page/${n}/`;
  const document = parseDocument(fs.readFileSync(file, 'utf8'));
  const nodes = (predicate, node = document) => DomUtils.findAll(predicate, node.children || []);
  const hasClass = (node, name) => node.attribs?.class?.split(' ').includes(name);
  const main = nodes(node => node.name === 'main');
  assert.equal(main.length, 1, `${file}: one main`);
  assert.equal(nodes(node => node.name === 'h1').length, 1, `${file}: one H1`);
  const primary = nodes(node => hasClass(node, 'news-main'))[0];
  assert.ok(primary, `${file}: primary archive`);
  const stories = nodes(node => node.name === 'a' && (hasClass(node, 'news-row__link') || hasClass(node, 'news-feature__link')), primary);
  const urls = stories.map(node => node.attribs.href);
  const canonical = nodes(node => node.name === 'link' && node.attribs.rel === 'canonical');
  assert.deepEqual(canonical.map(node => node.attribs.href), [origin + pagePath(index + 1)], `${file}: canonical`);
  const schemas = nodes(node => node.name === 'script' && node.attribs.type === 'application/ld+json')
    .flatMap(node => JSON.parse(DomUtils.textContent(node))['@graph'] || []);
  const collection = schemas.find(item => item['@type'] === 'CollectionPage');
  assert.equal(collection.url, origin + pagePath(index + 1));
  assert.equal(collection.isPartOf['@id'], origin + pagePath(1) + '#blog');
  assert.deepEqual(collection.mainEntity.itemListElement.map(item => item.url).sort(), urls.map(url => new URL(url, origin).href).sort());
  const sidebar = nodes(node => hasClass(node, 'news-sidebar'))[0];
  for (const link of nodes(node => node.name === 'a' && articleUrls.has(node.attribs.href), sidebar)) {
    assert.ok(expected.has(link.attribs.href) && !urls.includes(link.attribs.href), `${file}: relevant sidebar link ${link.attribs.href}`);
  }
  assert.equal(new Set(urls).size, urls.length, `${file}: no repeated primary stories`);
  assert.ok(urls.length > 0 && urls.length <= 24, `${file}: page size`);
  assert.equal(nodes(node => hasClass(node, 'news-feature'), primary).length, index === 0 ? Math.min(4, urls.length) : 0);
  const pagination = nodes(node => hasClass(node, 'news-pagination'))[0];
  if (pages.length > 1) {
    assert.ok(pagination, `${file}: archive navigation`);
    const indicator = nodes(node => node.attribs?.['aria-current'] === 'page', pagination);
    assert.equal(indicator.length, 1);
    assert.equal(DomUtils.getText(indicator[0]).trim(), `Seite ${index + 1}`);
    const links = nodes(node => node.name === 'a', pagination);
    const relPaths = rel => links.filter(link => link.attribs.rel === rel).map(link => link.attribs.href);
    assert.deepEqual(relPaths('prev'), index > 0 ? [pagePath(index)] : []);
    assert.deepEqual(relPaths('next'), index < pages.length - 1 ? [pagePath(index + 2)] : []);
    assert.ok(links.every(link => link.attribs.href.startsWith(pagePath(1))), `${file}: pagination stays in its archive`);
  }
  for (const time of nodes(node => node.name === 'time')) assert.ok(Number.isFinite(Date.parse(time.attribs.datetime)), `${file}: valid timestamp`);
  let previousHeading = 0;
  for (const heading of nodes(node => /^h[1-6]$/.test(node.name || ''), main[0])) {
    const level = Number(heading.name[1]);
    assert.ok(level <= previousHeading + 1, `${file}: logical heading hierarchy`);
    previousHeading = level;
  }
  for (const link of nodes(node => node.name === 'a' || node.name === 'button', main[0])) {
    assert.equal(nodes(node => node.name === 'a' || node.name === 'button', link).length, 0, `${file}: no nested controls`);
  }
  const feed = nodes(node => hasClass(node, 'news-feed'))[0];
  dates.push(...nodes(node => node.name === 'time', feed).map(node => Date.parse(node.attribs.datetime)));
  return urls;
}

for (const kind of ['blog', 'tutorials']) {
  const root = path.join('_site', kind);
  const directory = path.join(root, 'page');
  const numbers = fs.existsSync(directory) ? fs.readdirSync(directory).filter(name => /^\d+$/.test(name)).map(Number).sort((a, b) => a - b) : [];
  const pages = [path.join(root, 'index.html'), ...numbers.map(n => path.join(directory, String(n), 'index.html'))];
  const expected = new Set(sources.filter(item => (item.data.editorial_type === 'tutorial') === (kind === 'tutorials')).map(postUrl));
  assert.equal(pages.length, Math.ceil(expected.size / 24), `${kind}: page count`);
  const dates = [];
  const allStories = pages.flatMap((_, index) => checkPage(kind, index, pages, expected, dates));
  assert.equal(allStories.length, expected.size, `${kind}: one slot per published article`);
  assert.deepEqual(new Set(allStories), expected, `${kind}: correct articles across all pages`);
  assert.ok(dates.every((date, index) => index === 0 || date <= dates[index - 1]), 'Feed remains chronological across archive pages');
  console.log(`[${kind}-newsroom-qa] PASS: ${pages.length} archive pages, ${allStories.length} unique articles, complete pagination, metadata and archive membership.`);
}
