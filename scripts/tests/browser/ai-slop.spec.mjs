import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';

const url = '/journalismus/ai-slop/';
const source = JSON.parse(fs.readFileSync('_data/publications/golem.json', 'utf8'));
const topic = JSON.parse(fs.readFileSync('_data/blog/ai_slop.json', 'utf8'));
const annotations = topic.research;
const ids = [55, 54, 51];
const steamDoi = 'https://doi.org/10.5281/zenodo.25493602';
const steamRecord = 'https://zenodo.org/records/25493602';
const steamPost = '/blog/2026-11-09-ki-auf-steam-datensatz-und-methodik-zur-golem-recherche/';

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
    ? route.continue() : route.fulfill({ status: 204, body: '' }));
});

test('three source-backed investigations, scoped figures, real materials and collection metadata', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const response = await page.goto(url);
  expect(response.status()).toBe(200);
  await expect(page.locator('main h1')).toHaveText('AI Slop, KI-Kennzeichnung und Propaganda auf TikTok');
  await expect(page.locator('.topic-hero .oj-lead')).toContainText('Wann kennzeichnen Plattformen KI-Bilder?');
  await expect(page).toHaveTitle('AI Slop und KI-generierte Inhalte – Recherchen von Oliver Jessner');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://oliverjessner.at' + url);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://oliverjessner.at' + url);
  await expect(page.locator('[data-topic-research]')).toHaveCount(3);
  for (const [index, id] of ids.entries()) {
    const record = source.find(article => article.id === id);
    const card = page.locator('[data-topic-research]').nth(index);
    await expect(card.locator('h3')).toHaveText(annotations.find(article => article.id === id).display_title);
    await expect(card.locator('details cite')).toHaveText(record.title);
    await expect(card.locator('time')).toHaveAttribute('datetime', record.date);
    await expect(card.getByRole('link', { name: /Artikel lesen:/ })).toHaveAttribute('href', record.link);
  }
  const labels = page.locator('#ki-kennzeichnung');
  for (const text of ['15. September 2026', 'allgemeine Erkennungsgenauigkeit', 'heutige Plattformverhalten']) {
    await expect(labels.locator('.topic-essential')).toContainText(text);
  }
  await expect(page.locator('main')).not.toContainText('360');
  for (const text of ['2.803', '1.168', '41,67 Prozent', '31. Juli bis 30. August 2026', 'weder den Anteil minderwertiger Spiele']) await expect(page.locator('#steam')).toContainText(text);
  for (const text of ['357 Videos', '21 untersuchte Supporter-Accounts', 'Wahlentscheidungen']) await expect(page.locator('#tiktok')).toContainText(text);
  await expect(page.locator('#daten').getByRole('link', { name: /156 dokumentierte Einzelergebnisse/ })).toHaveAttribute('href', 'https://doi.org/10.5281/zenodo.25017267');
  const steamData = page.locator('#daten').getByRole('link', { name: /Steam-Datensatz auf Zenodo/ });
  await expect(steamData).toHaveAttribute('href', steamDoi);
  await expect(steamData).toContainText('Version 1.0.0');
  await expect(steamData).toContainText('Sieben aggregierte Tabellen zu 2.803 Spielen');
  await expect(page.locator('#daten').getByRole('link', { name: /Steam-Auswertung und Methodik/ })).toHaveAttribute('href', steamPost);
  await expect(page.locator('#daten')).toContainText('Forschungsdaten');
  await expect(page.locator('#daten')).toContainText('Begleitartikel');
  await expect(page.locator('#daten').getByRole('link', { name: /auf ORCID/ })).toHaveAttribute('href', 'https://orcid.org/0009-0001-8209-4703');
  const contact = page.locator('#kontakt');
  await expect(contact.locator('.oj-lead')).toContainText('Du recherchierst zu KI-Kennzeichnung oder politischer Kommunikation auf TikTok?');
  await expect(contact.getByRole('link', { name: 'Kontakt aufnehmen' })).toHaveAttribute('href', 'mailto:team@oliverjessner.at');
  await expect(contact.getByRole('link', { name: 'Für Redaktionen' })).toHaveAttribute('href', '/platform-intelligence/#zusammenarbeit');
  const graph = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts => scripts.flatMap(script => JSON.parse(script.textContent)['@graph'] || []));
  expect(graph.find(item => item['@type'] === 'ItemList').numberOfItems).toBe(3);
  expect(graph.filter(item => item['@type'] === 'Person')).toHaveLength(0);
  expect(graph.some(item => item['@type'] === 'ScholarlyArticle')).toBe(false);
  expect(graph.find(item => item['@type'] === 'CollectionPage').about['@id']).toBe('https://oliverjessner.at/#oliverjessner');
  const breadcrumb = graph.find(item => item['@type'] === 'BreadcrumbList');
  expect(breadcrumb.itemListElement.map(item => item.name)).toEqual(['Startseite', 'Journalismus', 'AI Slop']);
  expect(errors).toEqual([]);
});

test('standard sitemap and Pagefind include the topic route', async ({ page }) => {
  await page.goto(url);
  const sitemap = await page.request.get('/sitemap.xml');
  expect(await sitemap.text()).toContain('https://oliverjessner.at' + url);
  const results = await page.evaluate(async () => {
    const pagefind = await import('/pagefind/pagefind.js');
    const search = await pagefind.search('AI Slop synthetische Medien');
    return Promise.all(search.results.slice(0, 20).map(async result => (await result.data()).url));
  });
  expect(results.some(result => result.endsWith('/journalismus/ai-slop/'))).toBe(true);
});

test('desktop and mobile navigation, active states, footer and both topic teasers', async ({ page }) => {
  await page.goto(url);
  await expect(page.locator('.menu-main__link[aria-current="location"]')).toContainText('Recherchen');
  await page.getByRole('button', { name: 'Recherchen: Untermenü öffnen' }).click();
  await expect(page.locator('.menu-main a[aria-current="page"]')).toHaveAttribute('href', url);
  const nav = await page.locator('.menu-main .dropdown-menu a').evaluateAll(links => links.map(link => link.getAttribute('href')));
  expect(nav.indexOf(url)).toBe(nav.indexOf('/journalismus/publications/') + 1);
  await expect(page.locator('footer').getByRole('link', { name: 'AI Slop', exact: true })).toHaveAttribute('href', url);
  await page.setViewportSize({ width: 390, height: 900 });
  await page.getByRole('button', { name: /Menü öffnen|Menu/ }).first().click();
  const mobile = page.getByRole('navigation', { name: 'Mobile Hauptnavigation' });
  await expect(mobile.getByRole('link', { name: 'AI Slop', exact: true })).toBeVisible();
  await expect(mobile.getByRole('link', { name: 'AI Slop', exact: true })).toHaveAttribute('aria-current', 'page');
  for (const path of ['/journalismus/publications/', '/journalismus/uebersicht/']) {
    await page.goto(path);
    const teaser = page.locator('.journalism-topic-teaser');
    await expect(teaser).toContainText('Recherche-Schwerpunkt: AI Slop & synthetische Medien');
    await teaser.getByRole('link', { name: /Zum Schwerpunkt/ }).click();
    await expect(page).toHaveURL(new RegExp(url));
  }
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`responsive, keyboard and light/dark presentation at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    for (const image of await page.locator('main img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(node => node.complete && node.naturalWidth > 0)).toBe(true);
    }
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const splitWords = await page.locator('.topic-hero h1').evaluate(heading => {
      const range = document.createRange();
      return [...heading.textContent.matchAll(/\p{L}+/gu)].filter(match => {
        range.setStart(heading.firstChild, match.index);
        range.setEnd(heading.firstChild, match.index + match[0].length);
        return range.getClientRects().length > 1;
      }).map(match => match[0]);
    });
    expect(splitWords).toEqual([]);
    for (const theme of ['dark', 'light']) {
      await page.evaluate(theme => document.documentElement.setAttribute('data-oj-theme', theme), theme);
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(result.violations.map(v => ({ id: v.id, nodes: v.nodes.map(node => node.target) }))).toEqual([]);
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await page.screenshot({ path: testInfo.outputPath(`ai-slop-${width}-${theme}.png`), fullPage: true });
      if (width === 1440) {
        await page.locator('.topic-secondary-grid').screenshot({ path: testInfo.outputPath(`research-cards-${width}-${theme}.png`) });
      }
    }
    const target = page.getByRole('link', { name: 'Recherchen entdecken', exact: true });
    await target.focus();
    await expect(target).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#recherchen$/);
    await page.locator('#kontakt a').first().scrollIntoViewIfNeeded();
    await expect(page.getByRole('link', { name: 'Kontakt aufnehmen' })).toBeInViewport();
  });
}

test('Steam companion, author profile and Linkhub link to the same Zenodo release', async ({ page }) => {
  await page.goto(steamPost);
  await expect(page.locator(`main a[href="${steamRecord}"]`)).toBeVisible();
  await expect(page.locator(`main a[href="${steamDoi}"]`)).toBeVisible();
  const schemas = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes => nodes.map(node => JSON.parse(node.textContent)));
  expect(schemas.find(schema => schema['@type'] === 'BlogPosting').citation).toMatchObject({
    '@type': 'Dataset', '@id': steamDoi, version: '1.0.0', license: 'https://creativecommons.org/licenses/by/4.0/',
  });
  await page.goto('/authors/oliverjessner/');
  const research = page.locator('#forschung-datensaetze');
  await expect(research.getByRole('heading', { name: 'Datenjournalismus und eigene Forschungsdaten' })).toBeVisible();
  await expect(research.getByRole('link', { name: 'Originalartikel auf Golem.de' })).toHaveAttribute('href', source.find(article => article.id === 54).link);
  await expect(research.getByRole('link', { name: /Auswertung und Methodik/ })).toHaveAttribute('href', steamPost);
  await expect(research.getByRole('link', { name: /Datensatz auf Zenodo/ })).toHaveAttribute('href', steamDoi);
  await expect(research.getByRole('link', { name: /KI auf Steam/ })).toHaveAttribute('href', steamRecord);
  await page.goto('/linkhub.html');
  await expect(page.locator('#section-research').getByRole('link', { name: /KI auf Steam/ })).toHaveAttribute('href', steamRecord);
});

test('all research and material links remain available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(url);
  await expect(page.locator('[data-topic-research]')).toHaveCount(3);
  await expect(page.locator('#daten a')).toHaveCount(5);
  await expect(page.locator('#daten').getByRole('link', { name: /Steam-Datensatz auf Zenodo/ })).toHaveAttribute('href', steamDoi);
  const details = page.locator('#ki-kennzeichnung details');
  await details.locator('summary').click();
  await expect(details.locator('.topic-method-detail__body')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Kontakt aufnehmen' })).toHaveAttribute('href', 'mailto:team@oliverjessner.at');
  await context.close();
});

test('editorial hierarchy preserves the hero and aligns the research cards', async ({ page }) => {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator('.topic-hero');
  const image = hero.locator('figure img');
  await expect(image).toHaveAttribute('src', source.find(article => article.id === 55).image);
  const bounds = await image.boundingBox();
  expect(bounds.width).toBeGreaterThan(500);
  expect(bounds.width / bounds.height).toBeCloseTo(1200 / 675, 2);
  expect(bounds.y + bounds.height).toBeLessThan(1000);
  expect(await hero.locator('h1').evaluate(node => parseFloat(getComputedStyle(node).fontSize))).toBeGreaterThanOrEqual(48);
  await expect(hero.locator('.topic-hero__entry')).toHaveCount(0);
  await expect(page.locator('.topic-jumps a')).toHaveText(['01Kennzeichnung↘', '02Steam↘', '03TikTok↘']);
  await expect(page.locator('#ki-kennzeichnung img')).toHaveCount(0);
  await expect(page.locator('#ki-kennzeichnung .topic-stat strong')).toHaveText('13');
  await expect(page.locator('#ki-kennzeichnung .topic-lead__finding')).toHaveText(
    'Bei 24 von 156 dokumentierten Uploads war nach der Veröffentlichung ein KI-Hinweis sichtbar. ' +
    'Bei keinem der 78 Uploads ohne Metadaten erschien ein solcher Hinweis.'
  );
  await expect(page.locator('#steam .topic-stat strong')).toHaveText('2.803');
  await expect(page.locator('#steam .topic-essential')).toContainText('öffentliche Entwicklerangaben');
  await expect(page.locator('#tiktok figcaption')).toHaveText('Artikelillustration zur TikTok-Recherche.');
  const steam = await page.locator('#steam').boundingBox();
  const tiktok = await page.locator('#tiktok').boundingBox();
  expect(Math.abs(steam.y - tiktok.y)).toBeLessThan(1);
  expect(tiktok.x).toBeGreaterThan(steam.x + steam.width);
  for (const selector of ['figure img', 'h3', '.topic-stat', '.topic-study__result', '.topic-essential', '.topic-study__body > .oj-card-meta', '.topic-actions', 'summary']) {
    const first = await page.locator('#steam').locator(selector).boundingBox();
    const second = await page.locator('#tiktok').locator(selector).boundingBox();
    expect(Math.abs(first.y - second.y), selector + ' aligns across the cards').toBeLessThan(1);
    expect(Math.abs(first.height - second.height), selector + ' shares the same size logic').toBeLessThan(1);
  }
  for (const id of ['steam', 'tiktok']) {
    expect(await page.locator('#' + id + ' figure img').evaluate(node => getComputedStyle(node).objectFit)).toBe('contain');
  }
  await expect(page.locator('.topic-resources li')).toHaveCount(4);
});

test('definitions precede the investigations and link to the TikTok study', async ({ page }) => {
  await page.goto(url);
  const intro = page.locator('.topic-intro');
  await expect(page.locator('.topic-intro + #recherchen')).toHaveCount(1);
  await expect(intro.locator('h2')).toHaveText(['Was ist AI Slop?', 'Was ist Slopaganda?']);
  await expect(intro.locator('.topic-definition p')).toHaveText([topic.definition, topic.slopaganda_definition]);
  await expect(page.locator('#daten')).not.toContainText(topic.definition);
  const link = intro.getByRole('link', { name: 'Zur TikTok-Recherche mit 357 KI-Videos' });
  await expect(link).toHaveAttribute('href', '#tiktok');
  await link.click();
  await expect(page.locator('#tiktok')).toBeInViewport();
});

test('compact results retain detailed findings and sources inside the disclosures', async ({ page }) => {
  await page.goto(url);
  for (const id of ['steam', 'tiktok']) {
    const card = page.locator('#' + id);
    const body = card.locator('.topic-study__body');
    expect(await body.evaluate(node => [...node.children].map(child => child.tagName))).toEqual(['H3', 'P', 'P', 'P', 'P', 'DIV', 'DETAILS']);
    await expect(body.locator(':scope > .topic-stat strong')).toHaveCount(1);
    await expect(card.locator('summary')).toHaveText('Methodik & Quellen');
    await expect(card.locator('.topic-method-detail__body')).toBeHidden();
    await expect(card.locator('.topic-study__result')).toBeVisible();
    await expect(card.locator('.topic-essential')).toBeVisible();
    await expect(card.locator('.topic-actions a')).toHaveCount(1);
  }
  const steamMethod = page.locator('#steam details');
  await expect(steamMethod).toContainText('1.168');
  await expect(steamMethod).toContainText('41,67 Prozent');
  await steamMethod.locator('summary').click();
  await expect(steamMethod.locator('.topic-method-detail__body')).toBeVisible();
  await expect(steamMethod.getByRole('link', { name: 'Steam-Auswertung und Methodik' })).toHaveAttribute('href', steamPost);
  await expect(steamMethod.getByRole('link', { name: 'Steam-Datensatz auf Zenodo' })).toHaveAttribute('href', steamDoi);
  await expect(page.locator('#tiktok details')).toContainText('21 untersuchte Supporter-Accounts');
  const labels = page.locator('#ki-kennzeichnung');
  await expect(labels.locator('.topic-method-note')).toHaveText('Von den 180 im Golem-Artikel genannten Testuploads sind 156 im Datensatz einzeln dokumentiert.');
  await expect(labels.getByText('Ein fehlendes KI-Label ist kein Beleg für die Echtheit eines Bildes.', { exact: true })).toBeVisible();
  const method = labels.locator('details');
  await expect(method).not.toContainText('Bei 24 von 156');
  await expect(method).not.toContainText('Ein fehlendes KI-Label');
  for (const text of ['13 Plattformen', '25 positive Einträge', 'LinkedIn', 'nur in der Vorschau', 'Abmessungen']) {
    await expect(method).toContainText(text);
  }
  await expect(page.locator('#ki-kennzeichnung .topic-essential')).toBeVisible();
});

test('method disclosures work with keyboard and touch, while essential limits stay visible', async ({ page, browser }, testInfo) => {
  await page.goto(url);
  for (const id of ['ki-kennzeichnung', 'steam', 'tiktok']) {
    const entry = page.locator('#' + id);
    const detail = entry.locator('details');
    await expect(entry.locator('.topic-essential')).toBeVisible();
    await expect(detail.locator('.topic-method-detail__body')).toBeHidden();
    await detail.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(detail).toHaveAttribute('open', '');
    await expect(detail.locator('cite')).toBeVisible();
    await page.keyboard.press('Space');
    await expect(detail).not.toHaveAttribute('open');
  }
  const context = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  const touch = await context.newPage();
  await touch.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.fulfill({ status: 204, body: '' }));
  await touch.goto(url);
  for (const id of ['ki-kennzeichnung', 'steam', 'tiktok']) {
    const detail = touch.locator('#' + id + ' details');
    await detail.locator('summary').tap();
    await expect(detail).toHaveAttribute('open', '');
    await expect(detail.locator('.topic-method-detail__body')).toBeVisible();
    await expect(detail.getByRole('link', { name: /Originalartikel bei/ })).toBeVisible();
  }
  expect(await touch.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const accessibility = await new AxeBuilder({ page: touch }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(accessibility.violations.map(item => item.id)).toEqual([]);
  for (const image of await touch.locator('main img').all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(node => node.complete && node.naturalWidth > 0)).toBe(true);
  }
  await touch.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await touch.screenshot({ path: testInfo.outputPath('ai-slop-mobile-methods-open.png'), fullPage: true });
  await context.close();
});
