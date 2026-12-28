import { test, expect } from '@playwright/test';

const email = 'team@oliverjessner.at';
const url = '/kontakt/';
const copyButton = page => page.locator('.contact-actions').getByRole('button');
const status = page => page.locator('.contact-hero [aria-live]');

test.use({ timezoneId: 'UTC' });
test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
    ? route.continue() : route.fulfill({ status: 204, body: '' }));
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the letter, confidential first contact and business links remain usable', async ({ page }) => {
    await page.goto(url);
    const main = page.locator('main');
    await expect(main.locator('h1')).toHaveCount(1);
    for (const name of [email, 'E-Mail schreiben']) {
      const link = main.getByRole('link', { name, exact: true });
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute('href', 'mailto:' + email);
    }
    await expect(copyButton(page)).toBeHidden();
    const routes = main.locator('.contact-routes');
    await expect(routes.locator('h2')).toHaveText(['Vertraulicher Hinweis', 'Datenanalyse für Unternehmen']);
    await expect(routes).toContainText('Beschreib mir zuerst nur grob, worum es geht. Bitte schick noch keine sensiblen Details oder Dokumente.');
    await expect(main).not.toContainText('Dokumente kannst du mir jederzeit zusenden');
    const tip = routes.getByRole('link', { name: 'Zum Erstkontakt' });
    await expect(tip).toBeVisible();
    await expect(tip).toHaveAttribute('href', '/journalismus/hinweise/');
    expect((await tip.boundingBox()).y).toBeGreaterThan((await main.locator('.contact-actions').boundingBox()).y);
    await expect(routes.getByRole('link', { name: 'dynamiq.', exact: true })).toHaveAttribute('href', 'https://dynamiq.agency/');
    await expect(routes.getByRole('link', { name: 'oliver@dynamiq.agency' })).toHaveAttribute('href', 'mailto:oliver@dynamiq.agency');
  });
});

test('the postmark changes at Vienna midnight while the browser is still on June 30', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-06-30T21:59:00Z') });
  await page.clock.pauseAt(new Date('2026-06-30T21:59:59Z'));
  await page.goto(url);
  const date = page.locator('[data-contact-date]');
  await expect(date).toHaveText('30.06.2026');
  await page.clock.fastForward(1000);
  await expect(date).toHaveText('01.07.2026');
});

test('responsive letter geometry', async ({ page }) => {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    for (const item of await page.locator('.contact-letter, .contact-letter__email, .contact-actions > :is(a, button)').all()) {
      const box = await item.boundingBox();
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    for (const action of await page.locator('.contact-actions :is(a, button)').all()) {
      expect((await action.boundingBox()).height).toBeGreaterThanOrEqual(44);
    }
    const stamp = await page.locator('.contact-letter__stamp').boundingBox();
    const postmark = await page.locator('.contact-letter__postmark').boundingBox();
    const address = await page.locator('.contact-letter__email').boundingBox();
    expect(postmark.x + postmark.width).toBeLessThan(stamp.x);
    expect(Math.max(stamp.y + stamp.height, postmark.y + postmark.height)).toBeLessThan(address.y);
  }
});

test('keyboard copy stamps the letter for three seconds without moving the button', async ({ page, browserName }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.clock.install({ time: new Date('2026-07-01T10:00:00Z') });
  await page.goto(url);
  await page.clock.pauseAt(new Date('2026-07-01T10:01:00Z'));
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async text => { window.copiedAddress = text; } },
    });
  });
  const button = copyButton(page);
  const stamp = page.locator('.contact-letter__copied');
  const tab = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await page.locator('.contact-letter__email').focus();
  await page.keyboard.press(tab);
  await expect(page.getByRole('link', { name: 'E-Mail schreiben' })).toBeFocused();
  await page.keyboard.press(tab);
  await expect(button).toBeFocused();
  await expect(button).toHaveAccessibleName('Adresse kopieren');
  const before = await button.boundingBox();
  await page.keyboard.press('Enter');
  expect(await page.evaluate(() => window.copiedAddress)).toBe(email);
  await expect(status(page)).toContainText(/kopiert/i);
  await expect(button).toHaveAccessibleName('Kopiert');
  expect((await button.boundingBox()).width).toBe(before.width);
  await expect(stamp).not.toHaveCSS('animation-name', 'none');
  await page.clock.fastForward(1500);
  await page.keyboard.press('Enter');
  await page.clock.fastForward(2999);
  await expect(stamp).toHaveCSS('opacity', '0.87');
  await page.clock.fastForward(1);
  await expect(button).toHaveAccessibleName('Adresse kopieren');
  await expect(stamp).toHaveCSS('opacity', '0');
  await expect(status(page)).toBeEmpty();
});

for (const succeeds of [true, false]) {
  test('denied clipboard with reduced motion and ' + (succeeds ? 'working' : 'failed') + ' fallback', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(url);
    await page.evaluate(succeeds => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: async () => { throw new DOMException('Denied', 'NotAllowedError'); } },
      });
      document.execCommand = command => {
        const field = document.activeElement;
        window.fallbackCopy = [command, field.value?.slice(field.selectionStart, field.selectionEnd) ?? getSelection().toString()];
        return succeeds;
      };
    }, succeeds);
    const button = copyButton(page);
    const stamp = page.locator('.contact-letter__copied');
    await button.press('Space');
    expect(await page.evaluate(() => window.fallbackCopy)).toEqual(['copy', email]);
    await expect(button).toBeFocused();
    await expect(status(page)).toContainText(succeeds ? /kopiert/i : /nicht|fehl|manuell/i);
    await expect(stamp).toHaveCSS('animation-name', 'none');
    if (succeeds) {
      await expect(stamp).toHaveCSS('opacity', '0.85');
    } else {
      await expect(button).not.toHaveAccessibleName('Kopiert');
      await expect(stamp).toHaveCSS('opacity', '0');
    }
  });
}
