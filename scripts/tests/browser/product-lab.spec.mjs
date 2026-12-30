import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const url = '/product-lab/';
const title = 'Von meinem Mac auf deinen.';
const names = ['SQLite Hub', 'BulkPixel', 'Pitchary', 'NO-BULLSHIT-RSS', 'PineFetch', 'CloutDock', 'LinkYard'];
const targets = ['/sqlite-hub/', '/bulkpixel/', '/pitchary/', '/no-bullshit-rss/', '/pinefetch/', '/cloutdock/',
  'https://chromewebstore.google.com/detail/linkyard/gjiooiibelbfndjihhkppkflbflopnpp'];
const repos = ['sqlite-hub', 'BulkPixel', 'pitchary', 'NO-BULLSHIT-RSS', 'PineFetch', 'CloutDock', 'LinkYard']
  .map(repo => 'https://github.com/oliverjessner/' + repo);
const screenshots = [
  'slqlite_hub/mockups/charts_1_1200.webp', 'bulkpixel/mockups/dark/bulkpixel_1200.webp',
  'pitchary/mockups/dashboard_1200.webp', 'no-bullshit-rss/mockups/feed_cards_1200.webp',
  'pinefetch/mockups/ocr_1200.webp', 'cloutdock/main.webp', 'linkyard/overview.webp',
].map(path => '/assets/images/side_projects/' + path);
const frames = ['book', 'imac', 'mini', 'classic', 'word'];
const tiles = page => page.locator('.product-lab__dock a.product-lab__tile');
const cards = page => page.locator('.product-lab__grid a.product-lab__card');
const model = page => page.locator('.product-lab__mac');
const dialog = (page, name) => page.getByRole('dialog', { name, exact: true });
const filter = (page, value) => page.locator('button[data-category="' + value + '"]');
const hrefs = links => links.evaluateAll(nodes => nodes.map(node => node.getAttribute('href')));
const rows = links => links.evaluateAll(nodes => new Set(nodes.map(node => node.getBoundingClientRect().top)).size);

test.beforeEach(async ({ context }) => {
  await context.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
    ? route.continue() : route.fulfill({ status: 204, body: '' }));
});
test.afterEach(async ({ page }) => {
  expect((await page.pageErrors()).map(error => error.message)).toEqual([]);
  expect((await page.consoleMessages()).filter(message => message.type() === 'error').map(message => message.text())).toEqual([]);
});

async function open(page, suffix = '') {
  expect((await page.goto(url + suffix)).status()).toBe(200);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('main h1')).toHaveAccessibleName(title);
}

test.describe('server-rendered catalogue', () => {
  test.use({ javaScriptEnabled: false });
  test('seven working links in both lists, canonical, breadcrumbs and matching JSON-LD without JavaScript', async ({ page }) => {
    await open(page);
    await expect(model(page).getByText('Mac', { exact: true })).toBeVisible();
    await expect(cards(page).locator('.product-lab__name')).toHaveText(names);
    for (const list of [tiles(page), cards(page)]) {
      expect(await hrefs(list)).toEqual(targets);
      await expect(list.filter({ visible: true })).toHaveCount(7);
    }
    await expect(page.locator('main')).not.toContainText('OpenEmperor');
    const canonical = 'https://oliverjessner.at' + url;
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', canonical);
    const graph = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
      scripts.flatMap(script => {
        const data = JSON.parse(script.textContent);
        return data['@graph'] ?? data;
      }));
    const collection = graph.find(node => node['@type'] === 'CollectionPage');
    expect(collection.url).toBe(canonical);
    expect(collection.mainEntity).toMatchObject({
      '@type': 'ItemList', numberOfItems: 7,
      itemListElement: targets.map((target, i) => ({
        '@type': 'ListItem', position: i + 1,
        item: { '@type': 'SoftwareApplication', name: names[i], url: new URL(target, canonical).href },
      })),
    });
    expect(graph.find(node => node['@type'] === 'BreadcrumbList').itemListElement.at(-1).item).toBe(canonical);
    expect((await page.goto('/openemperor/')).status()).toBe(200);
    await expect(page).toHaveTitle(/OpenEmperor/);
  });
});

for (const theme of ['dark', 'light']) {
  test(theme + ' OJ theme, single-row dock, grid breakpoints, LinkYard and awards', async ({ page }, testInfo) => {
    await page.emulateMedia({ colorScheme: theme });
    if (theme === 'light') await page.addInitScript(() => localStorage.setItem('oj-theme', 'light'));
    await open(page);
    await expect(page.locator('html')).toHaveAttribute('data-oj-theme', theme);
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--oj-color-scheme').trim())).toBe(theme);
    await expect(tiles(page).nth(1).locator('img')).toHaveAttribute('src', /bulkpixel\/logo_big\.webp$/);
    await expect(page.locator('#recognition a[href]')).toHaveCount(4);
    for (const href of ['/impressum/', '/privacy-policy/', '/designsystem/']) {
      await expect(page.locator('footer a[href="' + href + '"]')).toBeVisible();
    }
    const audit = await new AxeBuilder({ page }).include('main')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(audit.violations).toEqual([]);
    const images = cards(page).locator('img.product-lab__shot');
    await expect(images).toHaveCount(7);
    await page.locator('.product-lab__dock img, .product-lab__grid img').evaluateAll(nodes =>
      Promise.all(nodes.map(img => { img.loading = 'eager'; return img.decode(); })));
    expect(await images.evaluateAll(nodes => nodes.map(img => img.getAttribute('src')))).toEqual(screenshots);
    expect(await images.evaluateAll(nodes => nodes.every(img => img.alt.trim() && img.hasAttribute('width')
      && img.hasAttribute('height')))).toBe(true);
    const crops = await images.evaluateAll(nodes => nodes.map(img => {
      const screen = img.closest('.product-lab__screen').getBoundingClientRect();
      const shot = img.getBoundingClientRect();
      const percent = ratio => Math.round(ratio * 1000) / 10;
      return [percent((shot.x - screen.x) / screen.width), percent((shot.y - screen.y) / screen.height), percent(shot.width / screen.width)];
    }));
    expect(crops).toEqual([[7.5, 12, 116], [7.5, 12, 111], [7.5, 12, 100], [7.5, 12, 126], [7.5, 12, 92.5], [16, 8, 68], [-14, 4, 117]]);

    for (const width of [1440, 1024, 768, 681, 680, 516, 515, 390, 320]) {
      await page.setViewportSize({ width, height: 1000 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      expect(await rows(tiles(page))).toBe(1);
      if (width <= 390) expect(await rows(page.locator('#recognition a'))).toBe(2);
      if (width >= 1024) expect(await rows(page.locator('#recognition a'))).toBe(1);
      const boxes = await cards(page).evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()));
      expect(boxes.filter(box => box.top === boxes[0].top)).toHaveLength(width > 680 ? 3 : width >= 516 ? 2 : 1);
      const grid = await page.locator('.product-lab__grid').boundingBox();
      expect(grid.width).toBeLessThanOrEqual(1112);
      expect(boxes.at(-1).width).toBeCloseTo(grid.width, 0);
      const lastScreen = await cards(page).last().locator('.product-lab__screen').boundingBox();
      expect(lastScreen.width < boxes.at(-1).width / 2).toBe(width >= 516);
      if ([1440, 1024, 768, 390, 320].includes(width)) {
        await page.screenshot({ fullPage: true, path: testInfo.outputPath(theme + '-' + width + '.png') });
      }
    }
  });
}

// The clock controls the dwell timers. The real browser runs both halves of each flip.
async function startClock(page, reducedMotion = 'no-preference') {
  await page.emulateMedia({ reducedMotion, colorScheme: 'dark' });
  await page.clock.install({ time: new Date('2026-01-01T10:00:00Z') });
  await page.clock.pauseAt(new Date('2026-01-01T10:01:00Z'));
  await open(page);
  await expect(model(page)).toBeInViewport();
}

async function expectFrame(page, frame) {
  const mac = model(page);
  await expect(mac).toHaveAttribute('data-frame', frame);
  await expect.poll(() => mac.evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
  const visible = frame === 'word' ? '.product-lab__word' : '[data-model="' + frame + '"]';
  await expect(mac.locator(visible)).toBeVisible();
}

test('the automatic Mac cycle respects dwell times and keeps both lines, actions and dock still', async ({ page }) => {
  await startClock(page);
  const anchors = page.locator('.product-lab__first, .product-lab__second, .product-lab__mac, .product-lab__cta, .product-lab__dock');
  const positions = () => anchors.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().toJSON()));
  const initial = await positions();
  await expectFrame(page, 'word');
  for (const [index, frame] of frames.entries()) {
    await page.clock.fastForward(index ? 1849 : 3349);
    await expectFrame(page, index ? frames[index - 1] : 'word');
    await page.clock.fastForward(1);
    await expectFrame(page, frame);
    await expect(page.locator('main h1')).toHaveAccessibleName(title);
    expect(await positions()).toEqual(initial);
  }
});

test('manual changes, rapid clicks, motion preference changes and pausing offscreen or in a dialog', async ({ page }) => {
  await startClock(page, 'reduce');
  const mac = model(page);
  await page.clock.fastForward(10_000);
  await expectFrame(page, 'word');
  for (const [index, frame] of frames.entries()) {
    if (!index) await mac.click();
    else await mac.press(index % 2 ? 'Enter' : 'Space');
    expect(await mac.getAttribute('data-frame')).toBe(frame);
    expect(await mac.evaluate(node => node.getAnimations({ subtree: true }).length)).toBe(0);
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await mac.click({ clickCount: 3 });
  await expectFrame(page, 'book');
  await page.getByRole('button', { name: 'GitHub', exact: true }).click();
  await expect(dialog(page, 'GitHub-Projekte')).toBeVisible();
  await page.clock.fastForward(10_000);
  await expectFrame(page, 'book');
  await page.keyboard.press('Escape');
  await expect(dialog(page, 'GitHub-Projekte')).toBeHidden();
  await page.clock.fastForward(1850);
  await expectFrame(page, 'imac');
  await page.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }));
  await expect(mac).not.toBeInViewport();
  await page.clock.fastForward(10_000);
  await expectFrame(page, 'imac');
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(mac).toBeInViewport();
  await page.clock.fastForward(1850);
  await expectFrame(page, 'mini');
  // Headless Chromium keeps every tab visible. Exercise the Page Visibility event explicitly.
  const visibility = hidden => page.evaluate(hidden => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: hidden });
    document.dispatchEvent(new Event('visibilitychange'));
  }, hidden);
  await visibility(true);
  await page.clock.fastForward(10_000);
  await expectFrame(page, 'mini');
  await visibility(false);
  await page.clock.fastForward(1850);
  await expectFrame(page, 'classic');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expectFrame(page, 'word');
});

test('dock ends, centre, neighbours and keyboard focus magnify only the logos', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page);
  const dock = tiles(page);
  const hitAreas = () => dock.evaluateAll(links => links.map(link => link.getBoundingClientRect().toJSON()));
  const original = await hitAreas();
  const check = async index => {
    const scales = () => dock.locator('.product-lab__logo').evaluateAll(logos => logos.map(logo => {
      const { transform } = getComputedStyle(logo);
      return transform === 'none' ? 100 : Math.round(100 * new DOMMatrix(transform).a);
    }));
    await expect.poll(scales).toEqual(names.map((_, i) => i === index ? 134 : Math.abs(i - index) === 1 ? 109 : 100));
    const caption = dock.nth(index).locator('.product-lab__caption');
    await expect(caption).toHaveText(names[index]);
    await expect(caption).toHaveCSS('opacity', '1');
    await expect(caption).toBeInViewport({ ratio: 1 });
    expect(await hitAreas()).toEqual(original);
  };
  for (const index of [0, 3, 6]) {
    await dock.nth(index).hover();
    await check(index);
    if (index === 3) await page.screenshot({ path: testInfo.outputPath('dock-hover.png') });
  }
  await page.mouse.move(0, 0);
  await dock.nth(2).focus();
  await page.keyboard.press('Tab');
  await expect(dock.nth(3)).toBeFocused();
  await check(3);
  await page.keyboard.press('Enter');
  await expect(dialog(page, names[3])).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dock.nth(3)).toBeFocused();
});

test('catalogue hover and keyboard focus lift the image only when motion is enabled', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page);
  const card = cards(page).first();
  const shot = card.locator('.product-lab__shot');
  await card.hover();
  await expect(shot).not.toHaveCSS('transform', 'none');
  await page.mouse.move(0, 0);
  await expect(shot).toHaveCSS('transform', 'none');
  await filter(page, 'browser-extension').focus();
  await page.keyboard.press('Tab');
  await expect(card).toBeFocused();
  await expect(shot).not.toHaveCSS('transform', 'none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(shot).toHaveCSS('transform', 'none');
  await tiles(page).nth(3).hover();
  await expect(tiles(page).nth(3).locator('.product-lab__logo')).toHaveCSS('transform', 'none');
});

async function checkFilter(page, category, indices = [...names.keys()]) {
  await expect(page.locator('button[data-category][aria-pressed=true]')).toHaveAttribute('data-category', category);
  await expect(page.locator('button[data-category][aria-pressed=false]')).toHaveCount(4);
  await expect(page.locator('.product-lab__count')).toHaveText(String(indices.length));
  await expect(cards(page).filter({ visible: true }).locator('.product-lab__name')).toHaveText(indices.map(i => names[i]));
  await expect(page.locator('.product-lab__grid .product-lab__card[hidden]')).toHaveCount(7 - indices.length);
  await expect(tiles(page).filter({ visible: true })).toHaveCount(7);
}

test('direct filters, query and fragment preservation, history, unknown category and browse reset', async ({ page }) => {
  await open(page, '?source=tests&category=desktop-app#recognition');
  await expect(page.locator('button[data-category]')).toHaveText(['Alle', 'Desktop', 'Web', 'CLI', 'Chrome']);
  await expect(page.locator('#products [aria-live="polite"]')).toHaveCount(1);
  await checkFilter(page, 'desktop-app', [1, 2, 3, 4, 5]);
  for (const [category, indices] of [['saas', [0]], ['cli', [0, 1, 3, 4]], ['browser-extension', [6]]]) {
    await filter(page, category).click();
    await checkFilter(page, category, indices);
    const current = new URL(page.url());
    expect(current.searchParams.get('category')).toBe(category);
    expect(current.searchParams.get('source')).toBe('tests');
    expect(current.hash).toBe('#recognition');
  }
  const chrome = await cards(page).last().boundingBox();
  expect(chrome.width).toBeLessThan((await page.locator('.product-lab__grid').boundingBox()).width / 2);
  await page.goBack();
  await checkFilter(page, 'cli', [0, 1, 3, 4]);
  await page.goForward();
  await checkFilter(page, 'browser-extension', [6]);
  await page.getByRole('link', { name: 'Apps entdecken' }).click();
  await expect(page).toHaveURL(url + '?source=tests#products');
  await expect(filter(page, 'all')).toBeFocused();
  await checkFilter(page, 'all');
  await open(page, '?category=unknown');
  await checkFilter(page, 'all');
});

test('modified and middle clicks keep native product navigation', async ({ page }) => {
  await open(page);
  for (const [link, options] of [[tiles(page).first(), { modifiers: ['ControlOrMeta'] }], [cards(page).first(), { button: 'middle' }]]) {
    const [tab] = await Promise.all([page.context().waitForEvent('page'), link.click(options)]);
    await expect(tab).toHaveURL(targets[0]);
    await tab.close();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  }
});

async function preview(page, index, position) {
  const modal = dialog(page, names[index]);
  await expect(modal).toBeVisible();
  await expect(modal).toContainText('App ' + position);
  const destination = new URL(targets[index], page.url()).href;
  await expect(modal.locator('#preview-title')).toHaveJSProperty('href', destination);
  await expect(modal.locator('a.product-lab__full')).toHaveJSProperty('href', destination);
  await expect(modal.locator('.product-lab__full img')).toHaveJSProperty('src', new URL(screenshots[index], page.url()).href);
  await expect(modal.locator('[data-repository]')).toHaveJSProperty('href', repos[index]);
  if (index === 0 || index === 5) {
    const install = index === 0 ? '/sqlite-hub/#install' : repos[index] + '#install';
    await expect(modal.getByRole('link', { name: 'Installation' })).toHaveAttribute('href', install);
  } else if (index === 6) {
    await expect(modal.locator('[data-download]')).toBeHidden();
  } else {
    await expect(modal.getByRole('link', { name: 'Download' })).toHaveAttribute('href', /\/releases\/download\//);
  }
  expect(await modal.evaluate(node => node.contains(document.activeElement))).toBe(true);
  return modal;
}

test('filtered previews wrap within matches, the dock always visits all seven and closing restores context', async ({ page }, testInfo) => {
  await open(page, '?category=cli');
  const trigger = cards(page).nth(1);
  await trigger.evaluate(node => node.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const scroll = await page.evaluate(() => scrollY);
  await trigger.click();
  const bulk = await preview(page, 1, '2 von 4');
  await bulk.getByRole('button', { name: 'Nächste App' }).click();
  await preview(page, 3, '3 von 4');
  await page.keyboard.press('ArrowRight');
  await preview(page, 4, '4 von 4');
  await page.keyboard.press('ArrowRight');
  const sqlite = await preview(page, 0, '1 von 4');
  await sqlite.getByRole('button', { name: 'Vorherige App' }).click();
  await preview(page, 4, '4 von 4');
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(scroll);
  await filter(page, 'browser-extension').click();
  await cards(page).last().click();
  const single = await preview(page, 6, '1 von 1');
  await expect(single.getByRole('button', { name: /Nächste App|Vorherige App/ })).toHaveCount(0);
  await page.keyboard.press('ArrowRight');
  await single.getByRole('button', { name: 'Schließen' }).click();
  await expect(cards(page).last()).toBeFocused();
  await tiles(page).first().click();
  await preview(page, 0, '1 von 7');
  await page.keyboard.press('ArrowLeft');
  const last = await preview(page, 6, '7 von 7');
  await last.locator('img').evaluateAll(nodes => Promise.all(nodes.map(img => img.decode())));
  await page.screenshot({ path: testInfo.outputPath('preview.png') });
  await page.mouse.click(3, 3);
  await expect(last).toBeHidden();
  await expect(tiles(page).first()).toBeFocused();
  await checkFilter(page, 'browser-extension', [6]);
});

test('GitHub destinations and Pagefind still use separate dialogs', async ({ page }) => {
  await open(page);
  await expect(page.locator('#header')).toHaveCount(1);
  await expect(page.locator('#github-projects')).toHaveCount(1);
  const github = page.getByRole('button', { name: 'GitHub', exact: true });
  await github.click();
  const list = dialog(page, 'GitHub-Projekte');
  await expect(list).toBeVisible();
  expect(await hrefs(list.locator('a[href^="https://github.com/oliverjessner/"]'))).toEqual(repos);
  await page.keyboard.press('Escape');
  await expect(github).toBeFocused();
  await page.keyboard.press('Control+k');
  const search = dialog(page, 'Suche');
  await expect(search.getByRole('searchbox')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(search).toBeHidden();
});

test.describe('mobile touch', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  test('one tap changes the Mac or opens a preview, and the mobile menu stays reachable', async ({ page }) => {
    await open(page);
    await model(page).tap();
    await expectFrame(page, 'book');
    await tiles(page).last().tap();
    const mobile = await preview(page, 6, '7 von 7');
    expect(await mobile.evaluate(node => node.scrollWidth <= node.clientWidth)).toBe(true);
    await mobile.getByRole('button', { name: 'Schließen' }).tap();
    await page.getByRole('button', { name: 'Menü öffnen' }).tap();
    const menu = dialog(page, 'Hauptnavigation');
    await expect(menu.getByRole('link', { name: 'Kontakt' })).toHaveAttribute('href', '/kontakt/');
    await menu.getByRole('button', { name: 'Menü schließen' }).tap();
    await expect(menu).toBeHidden();
  });
});
