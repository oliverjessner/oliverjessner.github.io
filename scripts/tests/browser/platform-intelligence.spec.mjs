import { test, expect } from '@playwright/test';
import fs from 'node:fs';

const data = file => JSON.parse(fs.readFileSync(`_data/${file}.json`, 'utf8'));
const cases = data('platform-intelligence/data_analysis');
const metrics = data('platform-intelligence/research_metrics').metrics;
const media = data('data/partners').filter(partner => partner.type === 'media_outlet');
const publications = data('publications/golem');
const url = '/platform-intelligence/';
const grid = '.strategic-advisor-case-grid';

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

  await expect(page.locator(`${grid} > *`)).toHaveCount(cases.length);
  for (const [index, study] of cases.entries()) {
    const card = page.locator(`${grid} > article`).nth(index);
    await expect(card.locator('h3')).toHaveText(study.title);
    await expect(card).toContainText(study.goal);
    await expect(card.locator('.strategic-advisor-case-card__methods .oj-tag')).toHaveText(study.methods);
    const amounts = card.locator('.strategic-advisor-case-card__data');
    await expect(amounts.locator('li')).toHaveText(study.data_amount);
    await expect(amounts.locator('strong').first()).toBeVisible();
    const link = card.locator('.oj-card-actions a');
    const href = await link.getAttribute('href');
    await expect(card.locator('a.strategic-advisor-case-card__media')).toHaveAttribute('href', href);
    if (study.medium === 'golem') {
      expect(href).toBe(publications.find(article => article.id === Number(study.id)).link);
    } else {
      expect(href).toMatch(/^\/blog\//);
      expect(href.endsWith(`-${study.article_slug}/`)).toBe(true);
    }
  }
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

// Capture just the requested sections, including the complete first row of cards.
async function capture(page, first, last, path) {
  const clip = await page.evaluate(([start, end]) => {
    const top = document.querySelector(start).getBoundingClientRect().top;
    const bottom = document.querySelector(end).getBoundingClientRect().bottom;
    return { x: 0, y: Math.floor(top + scrollY), width: innerWidth, height: Math.ceil(bottom - top) };
  }, [first, last]);
  await page.screenshot({ path, fullPage: true, clip });
}

for (const colorScheme of ['light', 'dark']) {
  for (const width of [390, 768, 1024, 1440, 1920, 2560]) {
    test(`Platform Intelligence at ${width}px in ${colorScheme} mode`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 1000 });
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(url);
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator('.platform-network-hero ~ #research-metrics + .strategic-advisor-partners + #case-studies')).toBeVisible();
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

      const cards = page.locator(`${grid} > article`);
      await expect(cards).toHaveCount(cases.length);
      const geometry = () => cards.evaluateAll(nodes => nodes.map(node => {
        const { width, height, x, y, bottom } = node.getBoundingClientRect();
        const link = node.querySelector('.oj-card-actions a').getBoundingClientRect();
        return { width, height, x, y: y + scrollY, inset: bottom - link.bottom };
      }));
      const before = await geometry();
      const columns = width < 768 ? 1 : 2;
      for (const [index, card] of before.entries()) {
        expect(card.width).toBeCloseTo(before[0].width, 0);
        expect(card.height).toBeCloseTo(before[0].height, 0);
        expect(card.inset).toBeCloseTo(before[0].inset, 0);
        expect(card.x).toBeCloseTo(before[0].x + (index % columns) * (card.width + 32), 0);
        expect(card.y).toBeCloseTo(before[0].y + Math.floor(index / columns) * (card.height + 32), 0);
      }
      for (const image of await page.locator('.strategic-advisor-partners img, .strategic-advisor-case-card__media img').all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(node => node.decode());
      }
      expect(await geometry()).toEqual(before);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await capture(page, '#research-metrics', '.strategic-advisor-partners', testInfo.outputPath('numbers-and-media.png'));
      await capture(page, '#case-studies', `${grid} > article`, testInfo.outputPath('case-studies.png'));
    });
  }
}
