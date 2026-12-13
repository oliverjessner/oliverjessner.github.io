import { test, expect } from '@playwright/test';

for (const width of [1440, 768, 320]) {
  test(`Home introduction, work links, three clips and final contact at ${width}px`, async ({ page }, testInfo) => {
    await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
      ? route.continue() : route.fulfill({ status: 204, body: '' }));
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    await expect(page.locator('main h1')).toHaveText('Was Technologie verspricht. Was die Daten zeigen.');
    await expect(page.locator('.home-hero .oj-lead')).toContainText('Tech- und Wirtschaftsjournalist und Gründer von dynamiq.');
    const paths = page.locator('#arbeitsfelder a');
    await expect(paths).toHaveCount(2);
    await expect(paths.first()).toHaveAttribute('href', '/journalismus/uebersicht/');
    await expect(paths.last()).toHaveAttribute('href', 'https://dynamiq.agency/');
    await expect(page.locator('.home-selected-work .oj-lead')).toContainText('Was steckt hinter den Versprechen von Tech-Unternehmen?');
    await expect(page.locator('.home-selected-work .oj-text').first()).toContainText('Ich verbinde investigative Recherche');
    const videos = page.locator('main > .home-blog-teaser + .home-video-work');
    await expect(videos.locator('h2')).toHaveText('Drei Clips');
    await expect(videos.locator('video')).toHaveCount(3);
    await expect(page.locator('main > .get-in-touch')).toHaveCount(2);
    const contact = page.locator('main > .home-video-work + #kontakt.get-in-touch');
    await expect(contact).toHaveAccessibleName('Interesse an einer Zusammenarbeit?');
    await expect(contact.locator('a[href="mailto:team@oliverjessner.at"]')).toBeVisible();
    await expect(page.locator('main > #kontakt ~ :not(script)')).toHaveCount(0);
    await expect(page.locator('main + footer')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.screenshot({ path: testInfo.outputPath(`home-${width}.png`) });
    for (const clip of await videos.locator('video').all()) {
      await clip.scrollIntoViewIfNeeded();
      await clip.evaluate(video => video.play());
      await expect.poll(() => clip.evaluate(video => video.videoWidth > 0 && video.currentTime > 0)).toBe(true);
      await clip.evaluate(video => video.pause());
    }
  });
}
