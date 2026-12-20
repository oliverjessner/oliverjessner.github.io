import { test, expect } from '@playwright/test';

for (const width of [1440, 768, 320]) {
  test(`Home introduction, work links, blog and contact sections at ${width}px`, async ({ page }, testInfo) => {
    await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
      ? route.continue() : route.fulfill({ status: 204, body: '' }));
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    await expect(page.locator('main h1')).toHaveText('Was Technologie verspricht. Was die Daten zeigen.');
    await expect(page.locator('.home-hero .oj-lead')).toHaveText(
      'Ich bin Oliver Jessner, freier Datenjournalist für Tech und Wirtschaft. ' +
      'Ich untersuche, wie Plattformen mit KI-Inhalten umgehen, prüfe Dokumente und teste die Versprechen von Tech-Unternehmen.'
    );
    const paths = page.locator('#arbeitsfelder a');
    await expect(paths).toHaveCount(2);
    await expect(paths.first()).toHaveAttribute('href', '/journalismus/uebersicht/');
    await expect(paths.last()).toHaveAttribute('href', 'https://dynamiq.agency/monitoring/');
    await expect(paths.last()).toHaveAccessibleName('Ein größeres Datenprojekt für dein Unternehmen?');
    await expect(paths.last().locator('.home-focus-paths__link-label')).toHaveText('Marktanalysen und Monitoring bei dynamiq');
    await expect(page.locator('.home-selected-work .oj-lead')).toContainText('Was steckt hinter den Versprechen von Tech-Unternehmen?');
    await expect(page.locator('.home-selected-work .oj-text').first()).toContainText('Ich verbinde investigative Recherche');
    const editorialLink = page.locator('.home-selected-work').getByRole('link', { name: 'Datenrecherche für Redaktionen', exact: true });
    await expect(editorialLink).toBeVisible();
    await expect(editorialLink).toHaveAttribute('href', '/platform-intelligence/#zusammenarbeit');
    await expect(page.locator('main .reach-section, main .home-video-work')).toHaveCount(0);
    await expect(page.locator('main > .get-in-touch')).toHaveCount(2);
    const contact = page.locator('main > .home-blog-teaser + #kontakt.get-in-touch');
    await expect(contact).toHaveAccessibleName('Interesse an einer Zusammenarbeit?');
    await expect(contact.locator('a[href="mailto:team@oliverjessner.at"]')).toBeVisible();
    await expect(page.locator('main > #kontakt ~ :not(script)')).toHaveCount(0);
    await expect(page.locator('main + footer')).toBeVisible();
    await expect(page.locator('[id="social"]')).toHaveCount(1);
    await expect(page.locator('footer .social#social')).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await page.screenshot({ path: testInfo.outputPath(`home-${width}.png`) });
  });
}
