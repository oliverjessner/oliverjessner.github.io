import { test, expect } from '@playwright/test';

const articles = [
  '/blog/2025-12-31-git-letzten-commit-rueckgaengig-machen/',
  '/blog/2026-05-17-wie-funktioniert-gitignore/',
  '/blog/2026-01-23-browser-aus-europa-alternativen-zwischen-privacy-nachhaltigkeit-und-power-user-features/',
];

test('Oliver has the same JSON-LD identifier and job title across pages', async ({ page }) => {
  const personId = 'https://oliverjessner.at/#oliverjessner';
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
    ? route.continue() : route.fulfill({ status: 204, body: '' }));
  for (const path of ['/authors/oliverjessner/', '/kontakt/', '/platform-intelligence/', '/linkhub.html']) {
    await page.goto(path);
    const graph = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
      scripts.flatMap(script => {
        const data = JSON.parse(script.textContent);
        return data['@graph'] ?? data;
      })
    );
    const entry = type => graph.find(node => node['@type'] === type);
    const person = entry('Person') ?? entry('ProfilePage')?.mainEntity ??
      entry('ContactPage')?.mainEntity.find(node => node['@type'] === 'Person');
    expect(person, path).toMatchObject({
      '@type': 'Person',
      '@id': personId,
      jobTitle: 'Journalist, Berater, Fractional CTO',
    });
    if (path === '/platform-intelligence/') expect(entry('Service').provider['@id']).toBe(personId);
    if (path === '/linkhub.html') expect(entry('WebPage').mainEntity['@id']).toBe(personId);
  }
});

test('companion cards link to the original article from the matching publisher', async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
    ? route.continue() : route.fulfill({ status: 204, body: '' }));
  await page.goto('/companion/');
  for (const [title, date, publisher, url] of [
    ['Warum wir uns auf KI-Labels nicht verlassen können', '09.12.2026', 'Golem.de', /www\.golem\.de\/news\/ki-kennzeichnung-im-praxistest-/],
    ['Gaming als Handtraining', '12.02.2026', 'IGN', /de\.ign\.com\/gesellschaft-und-politik\/150710\//],
    ['Warum ich Salzburgs Startups sichtbarer machen will', '13.05.2026', 'MeinBezirk', /www\.meinbezirk\.at\/salzburg\/.*_a8638962$/],
  ]) {
    const card = page.locator('main .card-post').filter({ has: page.getByRole('heading', { name: title }) });
    await expect(card.locator('.author-date, .card-date')).toHaveText(`${date} · ${publisher}`);
    await expect(card.getByRole('link', { name: `Originalartikel bei ${publisher} lesen` })).toHaveAttribute('href', url);
  }
});

test('the Razer Prio archive retains the terms and no longer invites entries', async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
    ? route.continue() : route.fulfill({ status: 204, body: '' }));
  const path = '/gewinnspiele/razer-prio/';
  await page.goto(path);
  await expect(page.locator('main h1')).toHaveText('Gewinnspiel beendet');
  await expect(page.locator('.giveaway-hero .oj-lead')).toContainText('20. September 2026 um 13:00 Uhr');
  await expect(page.locator('.giveaway-hero a')).toHaveAttribute('href', '#bedingungen');
  await expect(page.locator('#bedingungen #zeitraum')).toBeVisible();
  await expect(page.locator('main')).not.toContainText('So kannst du teilnehmen');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://oliverjessner.at' + path);
  await expect(page.locator('meta[name="robots"]')).not.toHaveAttribute('content', /noindex/);
});

for (const width of [390, 1440]) {
  for (const url of articles) {
    test(`${width}px: ${url}`, async ({ page }, testInfo) => {
      // Keep responsive/layout checks reproducible; this does not test live ads or consent.
      await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
        ? route.continue() : route.fulfill({ status: 204, body: '' }));
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(url);
      await expect(page.locator('.post-title h1')).toBeVisible();
      await expect(page.locator('.post-description')).toBeVisible();
      const hero = page.locator('.post-image img');
      await expect(hero).toBeVisible();
      await expect.poll(() => hero.evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
      const ratios = await hero.evaluate(image => ({
        declared: Number(image.getAttribute('width')) / Number(image.getAttribute('height')),
        loaded: image.naturalWidth / image.naturalHeight,
      }));
      // Responsive candidates and density-adjusted natural sizes round to whole pixels.
      expect(ratios.declared).toBeCloseTo(ratios.loaded, 2);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const anchors = await page.locator('.post-toc a').evaluateAll(links => links.map(link => link.hash.slice(1)));
      expect(anchors.length).toBeGreaterThan(0);
      for (const id of anchors) {
        expect(await page.evaluate(id => document.querySelectorAll(`[id="${CSS.escape(decodeURIComponent(id))}"]`).length, id)).toBe(1);
      }
      await page.screenshot({ path: testInfo.outputPath(`article-top-${width}.png`) });
      await page.screenshot({ path: testInfo.outputPath(`article-${width}.png`), fullPage: true });
      await page.locator('.post-toc a').first().click();
      expect(new URL(page.url()).hash).not.toBe('');
      expect(errors).toEqual([]);
    });
  }
}
