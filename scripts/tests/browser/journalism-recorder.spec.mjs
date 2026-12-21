import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';

const url = '/journalismus/uebersicht/';
const tracks = [
  ['golem', 53, 'Was bleibt unter dem schwarzen Balken lesbar?'],
  ['zeit', 0, 'Ableismus auf dem Arbeitsmarkt'],
  ['golem', 55, 'Wie verlässlich sind KI-Labels?'],
  ['ign', 1, 'Was bleibt, wenn die Disc verschwindet?'],
  ['it-finanzmagazin', 1, 'Warum Europas Zahlungsverkehr bei Scams versagt'],
  ['golem', 39, 'Auf Jobsuche bei KI-Agenten'],
];
const publications = name => JSON.parse(fs.readFileSync('_data/publications/' + name + '.json', 'utf8'));

test.beforeEach(async ({ context, page }) => {
  // Check each new tab's destination without depending on publisher consent screens.
  await context.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
    ? route.continue() : route.fulfill({ contentType: 'text/html', body: '' }));
  expect((await page.goto(url)).status()).toBe(200);
  await page.evaluate(() => document.fonts.ready);
});

test('all six articles, reading links, indicators and wraparound in both directions', async ({ page }) => {
  const deck = page.getByRole('group', { name: 'Ausgewählte Artikel zum Durchblättern' });
  const read = deck.getByRole('link');
  await expect(deck.locator('[data-story]')).toHaveCount(tracks.length);
  await expect(deck.locator('.tape-screen')).toHaveAttribute('aria-live', 'polite');
  for (const [i, [source, id, headline]] of tracks.entries()) {
    const record = publications(source).find(article => article.id === id);
    const publisher = publications('publications').find(entry => entry.key === source);
    const active = deck.locator('[data-story]:visible');
    await expect(active).toHaveCount(1);
    await expect(active.locator('.tape-headline')).toHaveText(headline);
    await expect(active.locator('.tape-credit')).toContainText(publisher.title);
    await expect(active.locator('time')).toHaveAttribute('datetime', record.date);
    await expect(active.locator('time')).toHaveText(record.date.split('-').reverse().join('.'));
    await expect(deck.locator('.tape-counter')).toHaveText('0' + (i + 1) + ' / 06');
    await expect(deck.locator('.lit')).toHaveCount(1);
    await expect(deck.locator('.tape-progress i').nth(i)).toHaveClass('lit');
    await expect(read).toHaveAccessibleName('Lesen – ' + headline + ' (neuer Tab)');
    await expect(read).toHaveAttribute('href', record.link);
    await expect(read).toHaveAttribute('rel', 'noopener noreferrer');
    const [tab] = await Promise.all([page.waitForEvent('popup'), read.click()]);
    await expect(tab).toHaveURL(record.link);
    await tab.close();
    await deck.getByRole('button', { name: 'Nächster Artikel' }).click();
  }
  await expect(deck.locator('[data-position]')).toHaveText('01');
  await deck.getByRole('button', { name: 'Vorheriger Artikel' }).click();
  await expect(deck.locator('[data-position]')).toHaveText('06');
});

test('keyboard focus, arrows, button activation and reduced motion', async ({ page, browserName }) => {
  const position = page.locator('[data-position]');
  const prev = page.locator('[data-step="-1"]');
  // macOS WebKit uses Option+Tab to include links and buttons in keyboard navigation.
  const tabKey = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await page.locator('#wrapper').focus();
  await page.keyboard.press(tabKey);
  await expect(prev).toBeFocused();
  await expect(prev).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(position).toHaveText('06');
  await page.keyboard.press(tabKey);
  await page.keyboard.press('Space');
  await expect(position).toHaveText('01');
  await page.keyboard.press(tabKey);
  await expect(page.locator('.tape-open')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(position).toHaveText('02');
  await page.keyboard.press('Shift+ArrowLeft');
  await expect(position).toHaveText('02');
  await page.keyboard.press('ArrowLeft');
  await expect(position).toHaveText('01');
  await expect(prev).toHaveCSS('transition-duration', '0s');
  expect(await page.locator('[data-tape]').evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
  await page.keyboard.press(tabKey);
  await expect(page.locator('#hero .oj-button')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(position).toHaveText('01');
});

test('reels and active headline wind forward and backward with the original timings', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  for (const step of [1, -1]) {
    const animations = await page.locator('[data-tape]').evaluate(async (deck, step) => {
      deck.querySelector('[data-step="' + step + '"]').click();
      const elements = [...deck.querySelectorAll('.tape-hub, [data-story]:not([aria-hidden])')];
      const effects = elements.map(element => element.getAnimations()[0]);
      const values = effects.map(({ effect }) => ({
        duration: effect.getTiming().duration,
        transforms: effect.getKeyframes().map(key => key.transform),
      }));
      await Promise.all(effects.map(animation => animation.finished));
      return values;
    }, step);
    const reel = { duration: 720, transforms: ['rotate(0deg)', 'rotate(' + step * 720 + 'deg)'] };
    expect(animations).toEqual([reel, reel, { duration: 240, transforms: ['translateX(' + step * 14 + 'px)', 'none'] }]);
  }
});

test.describe('mobile gestures', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });
  test('taps, horizontal swipes, short movement and vertical scrolling', async ({ page, context, browserName }) => {
    await page.locator('[data-step="1"]').tap();
    const position = page.locator('[data-position]');
    await expect(position).toHaveText('02');
    await page.locator('[data-step="-1"]').tap();
    await expect(position).toHaveText('01');
    if (browserName !== 'chromium') return;
    const session = await context.newCDPSession(page);
    const box = await page.locator('.tape-screen').boundingBox();
    async function swipe(dx, dy) {
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      const touch = (type, touchPoints) => session.send('Input.dispatchTouchEvent', { type, touchPoints });
      await touch('touchStart', [{ x, y }]);
      await touch('touchMove', [{ x: x + dx, y: y + dy }]);
      await touch('touchEnd', []);
    }
    await swipe(-90, 4);
    await expect(position).toHaveText('02');
    await swipe(90, -4);
    await expect(position).toHaveText('01');
    await swipe(-24, 0);
    await expect(position).toHaveText('01');
    await swipe(5, -110);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
    await expect(position).toHaveText('01');
  });
});

test('site navigation, section targets and publications link stay usable', async ({ page }) => {
  await expect(page.locator('main h1')).toHaveText('Investigative Recherchen zu KI, Plattformen und Wirtschaft');
  await expect(page.locator('.menu-main__link[aria-current="page"]')).toHaveAttribute('href', url);
  await page.getByRole('button', { name: 'Recherchen: Untermenü öffnen' }).click();
  await expect(page.locator('.menu-main .dropdown-menu a[aria-current="page"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: /Menü öffnen|Menu/ }).first().click();
  const mobile = page.getByRole('navigation', { name: 'Mobile Hauptnavigation' });
  await expect(mobile.getByRole('link', { name: 'Übersicht' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('dialog', { name: 'Hauptnavigation' }).getByRole('button', { name: 'Menü schließen' }).click();
  for (const link of await page.locator('.section-nav a').all()) {
    await expect(page.locator(await link.getAttribute('href'))).toHaveCount(1);
  }
  await page.locator('.section-nav').getByText('Datenrecherchen').click();
  await expect(page.locator('#datenrecherchen')).toBeInViewport();
  await page.locator('#hero').getByRole('link', { name: 'Alle Veröffentlichungen' }).click();
  await expect(page).toHaveURL('/journalismus/publications/');
  await expect(page.locator('[data-tape], [href*="journalism-overview.css"], [src*="journalism-recorder.js"]')).toHaveCount(0);
});

test('cassette stacks at the container breakpoint and keeps controls still for every headline', async ({ page }) => {
  for (const width of [320, 390, 664, 665, 768, 950, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    const deck = page.locator('[data-tape]');
    const buttons = deck.locator('.tape-controls');
    const original = await buttons.boundingBox();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await expect(deck.locator('.tape-vents')).toHaveCSS('display', width <= 664 ? 'none' : 'block');
    for (const key of await buttons.locator('.tape-key').all()) {
      const box = await key.boundingBox();
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    for (const [, , headline] of tracks) {
      await expect(deck.locator('.tape-headline:visible')).toHaveText(headline);
      expect(await buttons.boundingBox()).toEqual(original);
      await deck.locator('[data-step="1"]').click();
    }
  }
});

test('200% text keeps the recorder and the rest of the overview inside the viewport', async ({ page }) => {
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await page.locator('[data-step="-1"]').click();
  await page.locator('[data-step="-1"]').click();
  await expect(page.locator('.tape-credit:visible')).toContainText('IT-Finanzmagazin');
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    for (const element of await page.locator('.tape-screen, .tape-key').all()) {
      const box = await element.boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
  }
});

test('the recorder remains accessible in both site themes', async ({ page }) => {
  for (const theme of ['dark', 'light']) {
    await page.evaluate(theme => document.documentElement.setAttribute('data-oj-theme', theme), theme);
    const result = await new AxeBuilder({ page }).include('#hero').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(result.violations.map(v => [v.id, v.nodes.map(node => node.target)])).toEqual([]);
  }
});
