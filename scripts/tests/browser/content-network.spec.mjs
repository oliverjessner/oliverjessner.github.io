import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const rootSelector = '[data-content-network]';
const card = (page, id) => page.locator(`[data-network-card="${id}"] button`);

async function localOnly(page) {
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
    ? route.continue() : route.fulfill({ status: 204, body: '' }));
}

async function open(page) {
  await localOnly(page);
  await page.goto('/platform-intelligence/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(`${rootSelector} button:visible`)).not.toHaveCount(0);
}

async function expectAnchoredLines(page) {
  await expect.poll(() => page.locator('[data-network-lines] path').count()).toBeGreaterThan(0);
  await expect.poll(() => page.locator(rootSelector).evaluate(root => {
    const stage = root.querySelector('[data-network-stage]').getBoundingClientRect();
    return [...root.querySelectorAll('[data-network-lines] g')].every(group => {
      const dots = [...group.querySelectorAll('circle')];
      return [group.dataset.networkFrom, group.dataset.networkTo].every((id, index) => {
        const anchor = root.querySelector(`[data-network-card="${id}"] [data-network-anchor="${group.dataset.networkAnchor}"]`);
        const rect = anchor.getBoundingClientRect();
        const x = Number(dots[index].getAttribute('cx')) + stage.left;
        const y = Number(dots[index].getAttribute('cy')) + stage.top;
        return anchor.classList.contains('is-highlighted') && rect.width > 0
          && x >= rect.left - 2 && x <= rect.right + 2 && y >= rect.top - 2 && y <= rect.bottom + 2;
      }) && !/NaN|Infinity/.test(group.querySelector('path').getAttribute('d') || 'NaN');
    });
  })).toBe(true);
}

test('desktop hover, pinning, switching and all reset paths keep the hero stable', async ({ page }, testInfo) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page);
  const root = page.locator(rootSelector);
  const hero = page.locator('.platform-network-hero');
  const initial = await hero.boundingBox();
  await expect(root.locator('button:visible')).toHaveCount(10);
  await expect(root).toContainText('Aus meinen Case Studies');
  await expect(page.locator('.strategic-advisor-hero .oj-hero-media')).toHaveCount(0);
  await card(page, 'steam-article').hover();
  await expect(root).toHaveAttribute('data-network-active', 'steam-article');
  await expect(root).not.toHaveAttribute('data-network-pinned');
  await expect(card(page, 'steam-article')).toHaveAttribute('aria-pressed', 'false');
  await expect(root.locator('.is-connected')).toHaveCount(4);
  await expect(root.locator('[role="status"]')).toContainText('Gemeinsames Thema: Generative KI');
  await expect(root.locator('[role="status"]')).toContainText('Gemeinsame Quelle: Steam');
  await expectAnchoredLines(page);
  await card(page, 'steam-article').click();
  await expect(root).toHaveAttribute('data-network-pinned', 'steam-article');
  await card(page, 'tiktok-data').hover();
  await expect(root).toHaveAttribute('data-network-active', 'steam-article');
  await expect(root.locator('[aria-pressed="true"]')).toHaveCount(1);
  await card(page, 'tiktok-data').click();
  await expect(root).toHaveAttribute('data-network-pinned', 'tiktok-data');
  await expect(root.locator('[role="status"]')).toContainText('Gemeinsame Methode: Transkription');
  await expectAnchoredLines(page);
  await card(page, 'tiktok-data').click();
  await expect(root).not.toHaveAttribute('data-network-active');
  await expect(root.locator('[data-network-lines] path')).toHaveCount(0);
  await card(page, 'steam-article').click();
  await page.keyboard.press('Escape');
  await expect(root).not.toHaveAttribute('data-network-pinned');
  await expect(root.locator('.is-highlighted')).toHaveCount(0);
  await card(page, 'steam-article').click();
  await root.locator('.content-network__label').click();
  await expect(root).not.toHaveAttribute('data-network-active');
  const final = await hero.boundingBox();
  expect(final.height).toBeCloseTo(initial.height, 1);
  const heading = await hero.locator('h1').boundingBox();
  const copy = await hero.locator('.oj-hero-copy').boundingBox();
  expect(copy.x).toBeGreaterThan(heading.x + heading.width);
  await page.screenshot({ path: testInfo.outputPath('desktop.png') });
  expect(errors).toEqual([]);
});

test('keyboard focus previews, Space and Enter toggle, and a pin survives focus changes', async ({ page }) => {
  await open(page);
  const root = page.locator(rootSelector);
  await card(page, 'steam-article').focus();
  await expect(root).toHaveAttribute('data-network-active', 'steam-article');
  await expect(card(page, 'steam-article')).toBeFocused();
  await page.keyboard.press('Space');
  await expect(card(page, 'steam-article')).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Tab');
  await expect(card(page, 'tiktok-data')).toBeFocused();
  await expect(root).toHaveAttribute('data-network-active', 'steam-article');
  await page.keyboard.press('Enter');
  await expect(root).toHaveAttribute('data-network-pinned', 'tiktok-data');
  await page.keyboard.press('Enter');
  await expect(root).not.toHaveAttribute('data-network-active');
  await expect(root.locator('[aria-pressed="true"]')).toHaveCount(0);
  const outline = await card(page, 'tiktok-data').evaluate(button => getComputedStyle(button).outlineWidth);
  expect(parseFloat(outline)).toBeGreaterThanOrEqual(2);
});

for (const [width, count] of [[320, 4], [390, 4], [768, 6], [1024, 10]]) {
  test(`responsive scene at ${width}px: readable cards, bounded geometry and reachable contact`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    await open(page);
    const root = page.locator(rootSelector);
    await expect(root.locator('button:visible')).toHaveCount(count);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const dimensions = await root.locator('button:visible').evaluateAll(buttons => buttons.map(button => {
      const rect = button.getBoundingClientRect();
      return { width: rect.width, height: rect.height, font: parseFloat(getComputedStyle(button.querySelector('.network-card__title')).fontSize) };
    }));
    expect(dimensions.every(button => button.width >= 120 && button.height >= 44 && button.font >= 13)).toBe(true);
    const before = await root.boundingBox();
    const intro = await page.locator('.platform-network-hero__intro').boundingBox();
    if (width < 992) {
      expect(before.y).toBeGreaterThanOrEqual(intro.y + intro.height);
    } else {
      expect(intro.y).toBeGreaterThanOrEqual(before.y + before.height);
    }
    await card(page, 'steam-article').click();
    await expectAnchoredLines(page);
    expect((await root.boundingBox()).height).toBeCloseTo(before.height, 1);
    await root.screenshot({ path: testInfo.outputPath(`network-${width}.png`) });
    const cta = page.locator('.platform-network-hero').getByRole('link', { name: 'Recherche besprechen' });
    await cta.scrollIntoViewIfNeeded();
    await expect(cta).toBeInViewport();
    if (width < 704) {
      await expect(root.locator('[data-network-card="labels-article"]')).toBeHidden();
      await expect(root.locator('[data-network-lines] g')).toHaveCount(2);
    }
  });
}

test('lines follow transforms, resize and reduced motion; hidden selections reset', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page);
  await card(page, 'steam-article').click();
  await expectAnchoredLines(page);
  await page.keyboard.press('Tab');
  await expect(card(page, 'tiktok-data')).toBeFocused();
  await expect(card(page, 'tiktok-data')).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, -9)');
  await expectAnchoredLines(page);
  await page.keyboard.down('Space');
  await expect(card(page, 'tiktok-data')).toHaveCSS('transform', 'matrix(0.985, 0, 0, 0.985, 0, 3)');
  await expectAnchoredLines(page);
  await page.keyboard.up('Space');
  await expect(page.locator(rootSelector)).toHaveAttribute('data-network-pinned', 'tiktok-data');
  await page.setViewportSize({ width: 1200, height: 1000 });
  await expectAnchoredLines(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expectAnchoredLines(page);
  const before = await card(page, 'steam-article').boundingBox();
  await card(page, 'steam-article').click();
  expect(await card(page, 'steam-article').boundingBox()).toEqual(before);
  await card(page, 'labels-article').focus();
  await page.keyboard.press('Space');
  await page.setViewportSize({ width: 390, height: 1000 });
  await expect(page.locator(rootSelector)).not.toHaveAttribute('data-network-active');
  await expect(page.locator('[data-network-lines] path')).toHaveCount(0);
  await card(page, 'steam-article').click();
  await expectAnchoredLines(page);
});

test('touch tap selects and releases; native vertical scrolling remains available', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const page = await context.newPage();
  try {
    await open(page);
    await card(page, 'steam-article').tap();
    await expect(card(page, 'steam-article')).toHaveAttribute('aria-pressed', 'true');
    await card(page, 'tiktok-data').tap();
    await expect(card(page, 'tiktok-data')).toHaveAttribute('aria-pressed', 'true');
    await card(page, 'tiktok-data').tap();
    await expect(page.locator(rootSelector)).not.toHaveAttribute('data-network-active');
    const client = await context.newCDPSession(page);
    await client.send('Input.synthesizeScrollGesture', { x: 180, y: 350, yDistance: -300, gestureSourceType: 'touch' });
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(100);
  } finally { await context.close(); }
});

test('controller cleanup removes interaction, and remount restores it without duplicate toggles', async ({ page }) => {
  await open(page);
  await page.evaluate(async () => {
    const { initContentNetwork } = await import('/assets/js/content-network.js');
    const root = document.querySelector('[data-content-network]');
    const cleanup = initContentNetwork(root);
    if (cleanup !== initContentNetwork(root)) throw new Error('Duplicate initialization');
    cleanup();
    cleanup();
  });
  await card(page, 'steam-article').click();
  await expect(page.locator(rootSelector)).not.toHaveAttribute('data-network-pinned');
  await page.evaluate(async () => (await import('/assets/js/content-network.js')).initContentNetwork(document.querySelector('[data-content-network]')));
  await card(page, 'steam-article').click();
  await expect(page.locator(rootSelector)).toHaveAttribute('data-network-pinned', 'steam-article');
});

test('hero accessibility and local assets', async ({ page }) => {
  await open(page);
  const root = page.locator(rootSelector);
  const urls = await root.locator('img').evaluateAll(images => images.map(image => image.getAttribute('src')));
  expect(urls.every(url => url.startsWith('/assets/'))).toBe(true);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    const result = await new AxeBuilder({ page }).include('.platform-network-hero').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(result.violations).toEqual([]);
  }
});

for (const width of [320, 390, 1440]) {
  test(`reserved scene geometry remains stable during font loading at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1100 });
    await page.addInitScript(() => {
      window.networkLayoutMoves = [];
      new PerformanceObserver(list => list.getEntries().forEach(entry => {
        if (entry.hadRecentInput) return;
        for (const source of entry.sources || []) {
          if (source.node?.matches?.('.content-network__caption, .content-network__explanation, .content-network__selection, .platform-network-hero__intro')
            && Math.abs(source.previousRect.y - source.currentRect.y) > 0.5) {
            window.networkLayoutMoves.push({ node: source.node.className, before: source.previousRect.y, after: source.currentRect.y });
          }
        }
      })).observe({ type: 'layout-shift', buffered: true });
    });
    await open(page);
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    expect(await page.evaluate(() => window.networkLayoutMoves)).toEqual([]);
  });
}
