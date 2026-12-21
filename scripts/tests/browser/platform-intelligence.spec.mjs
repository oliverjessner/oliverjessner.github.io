import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';

const data = file => JSON.parse(fs.readFileSync(`_data/${file}.json`, 'utf8'));
const cases = data('platform-intelligence/data_analysis');
const metrics = data('platform-intelligence/research_metrics').metrics;
const media = data('data/partners').filter(partner => partner.type === 'media_outlet');
const publications = data('publications/golem');
const url = '/platform-intelligence/';
const showcase = '#case-studies .research-showcase';
const rows = `${showcase} > article.research-case`;
const number = index => String(index + 1).padStart(2, '0');

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
    ? route.continue() : route.fulfill({ status: 204, body: '' }));
});

test('research figures, media and study destinations retain their source data', async ({ page }) => {
  await page.goto(url);
  const numbers = page.locator('#research-metrics');
  await expect(numbers.locator('dt')).toHaveText(metrics.map(metric => metric.label));
  await expect(numbers.locator('dd')).toHaveText(metrics.map(metric => metric.value));
  const partners = page.locator('.strategic-advisor-partners');
  await expect(partners.locator('h2')).toHaveText('Veröffentlicht bei');
  expect(await partners.locator('a').evaluateAll(links => links.map(link =>
    [link.getAttribute('href'), link.querySelector('img').getAttribute('src')]
  ))).toEqual(media.map(partner => [partner.url, `/${partner.image}`]));

  const studies = page.locator(rows);
  await expect(studies).toHaveCount(cases.length);
  await expect(studies.last()).toHaveAttribute('data-visual', 'whatsapp');
  await expect(studies.last().locator('a.oj-button-primary')).toContainText('Unternehmensanalyse von dynamiq · PDF');
  // Published fragment URLs must keep pointing to the same study after reordering.
  const originalOrder = ['labels', 'steam', 'redactions', 'tiktok', 'whatsapp', 'markets', 'rentahuman'];
  for (const [index, visual] of originalOrder.entries()) {
    const anchor = `study-${index + 1}`;
    const study = studies.filter({ has: page.locator(`h3#${anchor}`) });
    await expect(study).toHaveAttribute('data-visual', visual);
    await expect(study).toHaveAttribute('aria-labelledby', anchor);
  }
  for (const [index, study] of cases.entries()) {
    const row = studies.nth(index);
    await expect(row).toHaveAttribute('data-visual', study.visual);
    const copy = row.locator('.research-case__copy');
    await expect(copy.locator('.research-case__index span')).toHaveText(number(index));
    await expect(copy).toContainText(study.category, { ignoreCase: true });
    await expect(copy.locator('h3')).toHaveText(study.title);
    await expect(copy.locator('.research-case__summary')).toHaveText([study.summary, study.limitation].filter(Boolean));
    await expect(copy.locator('.research-case__methods > li')).toHaveText(study.methods);
    await expect(copy.getByRole('heading')).toHaveCount(1);
    const figure = row.locator('figure.research-visual');
    await expect(figure.locator('svg[aria-hidden="true"]')).toBeVisible();
    await expect(figure.locator('svg')).not.toContainText('Schema');
    await expect(figure.locator('figcaption.oj-sr-only')).toHaveText(study.chart.caption);
    const link = copy.locator('a.oj-button-primary');
    if (study.not_published_yet || (!study.medium && !study.article_slug && !study.pdf_url)) {
      await expect(link).toHaveCount(0);
      continue;
    }
    await expect(link).toBeVisible();
    const href = await link.getAttribute('href');
    if (study.medium === 'golem') {
      expect(href).toBe(publications.find(article => article.id === Number(study.id)).link);
    } else if (study.pdf_url) {
      expect(href).toBe(study.pdf_url);
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener');
    } else {
      expect(href).toMatch(/^\/blog\//);
      expect(href.endsWith(`-${study.article_slug}/`)).toBe(true);
    }
  }

  const pdfTool = studies.filter({ has: page.locator('h3#study-3') })
    .getByRole('link', { name: 'PDF-Schwärzungen lokal prüfen', exact: true });
  await expect(pdfTool).toBeVisible();
  await expect(pdfTool).toHaveAttribute('href', '/redaction-research/');
  await expect(studies.locator('a[href="/redaction-research/"]')).toHaveCount(1);

  // The published matrix counts only labels visible after publication.
  const labels = page.locator(`${rows}[data-visual="labels"]`);
  const dossier = labels.getByRole('link', { name: 'KI-Kennzeichnung im Detail', exact: true });
  await expect(dossier).toBeVisible();
  await expect(dossier).toHaveAttribute('href', '/journalismus/ai-slop/#ki-kennzeichnung');
  await expect(studies.locator('a[href="/journalismus/ai-slop/#ki-kennzeichnung"]')).toHaveCount(1);
  await expect(labels).toContainText('180');
  await expect(labels).not.toContainText('360');
  const distribution = labels.locator('svg');
  await expect(distribution.locator('text')).toHaveText([
    '132', 'ohne KI-Hinweis', '24', 'mit KI-Hinweis', '156 Uploads auf 13 Plattformen',
  ]);
  const segments = distribution.locator('rect');
  await expect(segments).toHaveCount(2);
  const [missing, visible] = await segments.evaluateAll(bars => bars.map(bar => bar.width.baseVal.value));
  expect(missing / (missing + visible)).toBeCloseTo(132 / 156, 4);
  const chart = name => page.locator(`${rows}[data-visual="${name}"] svg`);
  for (const [name, values] of Object.entries({
    steam: ['2.803', '1.168', '1.635', '41,67'],
    redactions: ['4.957', '83'],
    tiktok: ['21', '357', '426'],
    whatsapp: ['100 öffentliche Kanäle · 14 Tage', '7.966 Nachrichten erfasst', '5.727 Beiträge ausgewertet',
      '33,8 %', '711 von 2.102 Bildern und Videos', '1,22 %', '42 von 3.446 Textbeiträgen'],
    markets: ['>400', '>4.500', '+1', '+3', '+5'],
    rentahuman: ['22', '30–40', '0'],
  })) {
    for (const value of values) await expect(chart(name)).toContainText(value);
  }
  await expect(chart('steam').locator('[pathLength]')).toHaveAttribute('stroke-dasharray', '1168 1635');
  await expect(page.locator(`${rows}[data-visual="steam"]`).getByRole('link', { name: /^Datensatz/ }))
    .toHaveAttribute('href', 'https://doi.org/10.5281/zenodo.25493602');
});

test('editorial services precede the case studies and lead directly to Oliver', async ({ page }) => {
  await page.goto(url);
  const hero = page.locator('.platform-network-hero');
  await expect(hero.locator('h1')).toHaveText('Datenrecherche und OSINT für Redaktionen');
  await expect(hero.locator('.oj-hero-copy .oj-lead')).toContainText('eine überprüfte Auswertung mit Quellen und den Grenzen der Methode');
  for (const [name, target] of [['Beispiele ansehen', '#case-studies'], ['Recherche besprechen', '#kontakt']]) {
    const link = hero.getByRole('link', { name, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', target);
    await expect(page.locator(target)).toHaveCount(1);
  }
  const editorial = page.locator('#zusammenarbeit');
  await expect(editorial.locator('h2')).toHaveText('Technische Recherche für komplexe Geschichten.');
  await expect(editorial.locator('.editorial-services li h3')).toHaveText([
    'Investigative Recherche', 'Datenerhebung & Datenjournalismus',
    'Technische Selbstversuche', 'Recherchekooperationen',
  ]);
  const contact = page.locator('#kontakt');
  await expect(contact.locator('h2')).toHaveText('Welche Frage soll ich für deine Redaktion prüfen?');
  await expect(contact.locator('header .oj-lead')).toHaveText(
    'Du arbeitest an einer investigativen Recherche, möchtest eine technologische Behauptung überprüfen ' +
    'oder brauchst eine belastbare Datengrundlage? Lass uns über deine Fragestellung sprechen.'
  );
  for (const [section, name] of [[editorial, 'Recherche besprechen'], [contact, 'Kontakt aufnehmen']]) {
    const link = section.getByRole('link', { name, exact: true });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', 'mailto:team@oliverjessner.at');
  }
  // Only the WhatsApp report credits dynamiq.
  expect((await page.locator('main').innerText()).match(/dynamiq/gi)).toHaveLength(1);
  const report = page.locator('main [href*="dynamiq" i], main [src*="dynamiq" i]');
  await expect(report).toHaveCount(1);
  await expect(report).toHaveAttribute('href', 'https://dynamiq.agency/assets/pdfs/market_signal_report.pdf');
  expect(await page.content()).not.toMatch(/chatgpt\.com|claude\.ai|ask-chatgpt|ask-claude/i);
  const footer = page.locator('footer .menu-bottom');
  for (const item of data('menu').bottom['work-with-me']) {
    await expect(footer.locator(`a[href="${item.url}"]`)).toHaveCount(1);
  }
});

test('the FAQ schema matches the editorial questions and answers', async ({ page }) => {
  await page.goto(url);
  const items = page.locator('#faq details');
  const questions = await items.locator('summary').allTextContents();
  expect(questions).toHaveLength(5);
  expect(new Set(questions).size).toBe(questions.length);
  const schemas = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
    scripts.map(script => JSON.parse(script.textContent)).filter(schema => schema['@type'] === 'FAQPage'));
  expect(schemas).toHaveLength(1);
  const answers = await items.locator('.oj-accordion-body').allTextContents();
  expect(schemas[0].mainEntity).toEqual(questions.map((name, index) => ({
    '@type': 'Question', name,
    acceptedAnswer: { '@type': 'Answer', text: answers[index] },
  })));
});

test('count-up animations keep the figures and the following section stable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  const metricsBlock = page.locator('#research-metrics');
  const nextTop = () => page.locator('.strategic-advisor-partners').evaluate(node => node.offsetTop);
  const before = await nextTop();
  await metricsBlock.evaluate(node => {
    window.metricShifts = [];
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        if (entry.sources.some(source => node.contains(source.node))) window.metricShifts.push(entry.value);
      }
    }).observe({ type: 'layout-shift' });
    node.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
  await expect(metricsBlock.locator('[data-oj-count-state="complete"]')).toHaveCount(metrics.length);
  expect(await nextTop()).toBe(before);
  expect(await page.evaluate(() => window.metricShifts)).toEqual([]);
});

async function captureMetrics(page, path) {
  const clip = await page.evaluate(() => {
    const top = document.querySelector('#research-metrics').getBoundingClientRect().top;
    const bottom = document.querySelector('.strategic-advisor-partners').getBoundingClientRect().bottom;
    return { x: 0, y: Math.floor(top + scrollY), width: innerWidth, height: Math.ceil(bottom - top) };
  });
  await page.screenshot({ path, fullPage: true, clip });
}

function geometry(studies) {
  return studies.evaluateAll(nodes => {
    const bounds = node => {
      const { x, y, width, height } = node.getBoundingClientRect();
      return { x, y: y + scrollY, width, height };
    };
    return nodes.map(row => {
      const copy = row.querySelector('.research-case__copy');
      const figure = row.querySelector('figure.research-visual');
      const visual = figure.querySelector('svg');
      const clipped = [row, copy, figure, visual].filter(node =>
        node.scrollWidth > node.clientWidth + 1 || node.scrollHeight > node.clientHeight + 1
      ).map(node => node.className);
      return { row: bounds(row), copy: bounds(copy), visual: bounds(visual), clipped };
    });
  });
}

for (const colorScheme of ['light', 'dark']) {
  for (const width of [390, 768, 1024, 1440, 1920, 2560]) {
    test(`Platform Intelligence at ${width}px in ${colorScheme} mode`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.addInitScript(() => {
        window.caseShifts = [];
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput && entry.sources.some(source => source.node?.closest?.('#case-studies'))) {
              window.caseShifts.push(entry.value);
            }
          }
        }).observe({ type: 'layout-shift', buffered: true });
      });
      await page.goto(url);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('.platform-network-hero ~ #research-metrics + .strategic-advisor-partners + #zusammenarbeit + #case-studies')).toBeVisible();
      for (const [section, cap] of [['#research-metrics', 2000], ['.strategic-advisor-partners', 1200], ['#case-studies', 1600]]) {
        const container = page.locator(`${section} > .oj-container`);
        expect((await container.boundingBox()).width).toBeCloseTo(Math.min(width, cap), 0);
        expect(await container.evaluate(node => getComputedStyle(node).getPropertyValue('--oj-color-scheme').trim())).toBe(colorScheme);
      }
      const figures = await page.locator('#research-metrics .research-metrics__number').evaluateAll(nodes =>
        nodes.map(node => ({
          size: parseFloat(getComputedStyle(node).fontSize),
          width: node.closest('.oj-big-number').offsetWidth,
          lines: Math.round(node.offsetHeight / parseFloat(getComputedStyle(node).lineHeight)),
        })));
      expect(figures).toHaveLength(metrics.length);
      for (const figure of figures) {
        expect(figure.size).toBeGreaterThanOrEqual(64);
        expect(figure.size).toBeLessThanOrEqual(96);
        expect(figure.lines).toBe(1);
        expect(Math.abs(figure.width - figures[0].width)).toBeLessThanOrEqual(1);
      }

      const studies = page.locator(rows);
      await expect(studies).toHaveCount(cases.length);
      const before = await geometry(studies);
      for (const image of await page.locator('.strategic-advisor-partners img').all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(node => node.decode());
      }
      await captureMetrics(page, testInfo.outputPath('numbers-and-media.png'));
      const available = await page.locator(showcase).boundingBox();
      for (const [index, { row, copy, visual, clipped }] of before.entries()) {
        expect(clipped, cases[index].title).toEqual([]);
        expect(row.width).toBeCloseTo(available.width, 0);
        expect(row.x).toBeCloseTo(available.x, 0);
        if (index) {
          const previous = before[index - 1].row;
          expect(row.y).toBeGreaterThanOrEqual(previous.y + previous.height);
        }
        expect(visual.width / visual.height).toBeCloseTo(16 / 10, 2);
        expect(visual.width).toBeCloseTo(before[0].visual.width, 0);
        expect(visual.height).toBeCloseTo(before[0].visual.height, 0);
        if (width >= 992) {
          expect(row.height).toBeCloseTo(before[0].row.height, 0);
          expect(copy.width).toBeCloseTo(row.width * 0.45, 0);
          expect(visual.width).toBeCloseTo(row.width * 0.55, 0);
          expect(visual.x).toBeCloseTo(copy.x + copy.width, 0);
        } else {
          expect(copy.width).toBeCloseTo(row.width, 0);
          expect(visual.width).toBeCloseTo(row.width, 0);
          expect(visual.y).toBeGreaterThanOrEqual(copy.y + copy.height);
        }
        await studies.nth(index).screenshot({ path: testInfo.outputPath(`case-${number(index)}.png`) });
      }
      expect(await geometry(studies)).toEqual(before);
      expect(await page.evaluate(() => window.caseShifts)).toEqual([]);
      const editorial = page.locator('#zusammenarbeit');
      const services = await editorial.locator('.editorial-services > li').evaluateAll(items =>
        items.map(item => item.getBoundingClientRect().toJSON()));
      expect(services).toHaveLength(4);
      const columns = width >= 768 ? 2 : 1;
      expect(new Set(services.map(item => item.x)).size).toBe(columns);
      expect(new Set(services.map(item => item.y)).size).toBe(4 / columns);
      for (const item of services) expect(item.width).toBeCloseTo(services[0].width, 0);
      await editorial.screenshot({ path: testInfo.outputPath('editorial.png') });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const result = await new AxeBuilder({ page }).include('#case-studies, #zusammenarbeit, #kontakt, #faq')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      expect(result.violations.map(v => ({ id: v.id, nodes: v.nodes.map(node => node.target) }))).toEqual([]);
    });
  }
}
