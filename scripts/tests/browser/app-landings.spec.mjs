import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
        ? route.continue() : route.fulfill({ status: 204, body: '' }));
    await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('bulkpixel compares the PNG and JPEG independently of the appearance slider', async ({ page }) => {
    await page.goto('/bulkpixel/');
    const nav = page.locator('.app-nav');
    await expect(nav.getByRole('link', { name: 'Alternatives' })).toHaveAttribute('href', '#comparison');
    await nav.getByRole('link', { name: 'Compare', exact: true }).click();
    await expect(page).toHaveURL(/#compare$/);
    const section = page.locator('#compare');
    await expect(section.locator('h2')).toBeInViewport();
    const screenshot = section.getByRole('link', { name: /full-size BulkPixel Compare/ });
    await expect(screenshot).toHaveAttribute('href', '/assets/images/side_projects/bulkpixel/mockups/dark/compare.webp');
    const demo = section.locator('[data-image-slider]');
    const slider = demo.getByRole('slider', { name: /PNG and JPEG/ });
    const original = demo.getByRole('button', { name: /PNG/ });
    const preview = demo.getByRole('button', { name: /JPEG/ });
    await expect(slider).toHaveAttribute('aria-valuetext', '50% Original PNG, 50% JPEG preview');
    await expect(demo.locator('img')).toHaveCount(2);
    await expect(demo.locator('img').first()).toHaveAttribute('src', /\/compare\/ui\.png$/);
    await expect(demo.locator('img').last()).toHaveAttribute('src', /\/compare\/ui\.15\.jpeg$/);
    for (const image of await section.locator('img').all()) {
        await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
    }
    await original.click();
    await expect(slider).toHaveValue('100');
    await expect(original).toHaveAttribute('aria-pressed', 'true');
    await preview.click();
    await expect(slider).toHaveAttribute('aria-valuetext', 'JPEG preview');
    await slider.press('ArrowRight');
    await expect(demo.locator('.app-appearance__overlay')).toHaveCSS('clip-path', 'inset(0px 0px 0px 1%)');
    await expect(page.locator('#preferences input[type="range"]')).toHaveValue('50');

    for (const width of [1440, 320]) {
        await page.setViewportSize({ width, height: 900 });
        await demo.scrollIntoViewIfNeeded();
        const frame = await demo.locator('.app-appearance__frame').boundingBox();
        expect(frame.height).toBeGreaterThan(100);
        await page.mouse.click(frame.x + frame.width / 2, frame.y + frame.height / 2);
        await expect(slider).toHaveValue('50');
        await expect(original).toBeInViewport({ ratio: 1 });
        await expect(preview).toBeInViewport({ ratio: 1 });
    }
});

test.describe('bulkpixel without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('keeps both comparison files accessible', async ({ page }) => {
        await page.goto('/bulkpixel/#compare');
        const section = page.locator('#compare');
        await expect(section.getByRole('slider')).toHaveCount(0);
        await expect(section.getByRole('link', { name: /Left · PNG/ })).toHaveAttribute('href', /\/compare\/ui\.png$/);
        await expect(section.getByRole('link', { name: /Right · JPEG/ })).toHaveAttribute('href', /\/compare\/ui\.15\.jpeg$/);
    });
});

for (const slug of ['pinefetch', 'no-bullshit-rss', 'pitchary', 'bulkpixel']) {
    test(`${slug} compares one app screenshot in Light and Dark Mode`, async ({ page }) => {
        const lightImage = Promise.withResolvers();
        await page.route('**/appearance/light*.png', async route => {
            await lightImage.promise;
            await route.continue();
        });
        await page.goto(`/${slug}/#preferences`, { waitUntil: 'domcontentloaded' });
        const preview = page.locator('#preferences [data-appearance]');
        await preview.scrollIntoViewIfNeeded();
        const slider = preview.getByRole('slider', { name: /Compare Light and Dark Mode/ });
        const light = preview.getByRole('button', { name: 'Light' });
        const dark = preview.getByRole('button', { name: 'Dark' });
        try {
            await expect(preview.locator('.app-appearance__divider svg')).toBeVisible();
            await expect(slider).toHaveValue('50');
            await expect(light).toBeVisible();
            await expect(dark).toBeVisible();
        } finally {
            lightImage.resolve();
        }
        const images = preview.locator('img');
        await expect(images).toHaveCount(2);
        for (const [index, mode] of ['dark', 'light'].entries()) {
            await expect(images.nth(index)).toHaveAttribute('src', `/assets/images/side_projects/${slug}/appearance/${mode}.png`);
            await expect.poll(() => images.nth(index).evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
        }
        await expect(preview.locator('.app-appearance__overlay')).toHaveCSS('clip-path', 'inset(0px 0px 0px 50%)');
        await dark.click();
        await expect(slider).toHaveValue('100');
        await expect(dark).toHaveAttribute('aria-pressed', 'true');
        await expect(preview.locator('.app-appearance__overlay')).toHaveCSS('clip-path', 'inset(0px 0px 0px 100%)');
        await light.click();
        await expect(slider).toHaveValue('0');
        await expect(light).toHaveAttribute('aria-pressed', 'true');
        await slider.press('ArrowRight');
        await expect(slider).toHaveAttribute('aria-valuetext', '1% Dark Mode, 99% Light Mode');
        await slider.press('End');
        await expect(slider).toHaveAttribute('aria-valuetext', 'Dark Mode');

        for (const width of [1440, 320]) {
            await page.setViewportSize({ width, height: 900 });
            await preview.scrollIntoViewIfNeeded();
            const frame = await preview.locator('.app-appearance__frame').boundingBox();
            const y = frame.y + frame.height / 2;
            await page.mouse.move(frame.x + frame.width, y);
            await page.mouse.down();
            await page.mouse.move(frame.x + frame.width / 2, y, { steps: 6 });
            await page.mouse.up();
            await expect(slider).toHaveValue('50');
            await expect(preview.locator('.app-appearance__overlay')).toHaveCSS('clip-path', 'inset(0px 0px 0px 50%)');
            await dark.click();
            await expect(slider).toHaveValue('100');
        }
    });

    test(`${slug} shares the app layout and keeps its own logos, media and links`, async ({ page }) => {
        await page.goto('/' + slug + '/');
        await page.evaluate(() => document.fonts.ready);

        const hero = page.locator('.app-hero');
        await expect(hero.locator('h1')).toBeVisible();
        await expect(hero.locator('h1')).not.toContainText(/\b(free|local)\b/i, { useInnerText: true });
        const nav = page.locator('.app-nav');
        const product = await nav.locator('.app-brand span').innerText();
        await expect(nav).toHaveCSS('position', 'fixed');
        await expect(nav).not.toContainText(/Product Lab/i);
        await expect(nav.locator('a[href*="/product-lab"]')).toHaveCount(0);
        await expect(nav.locator('a[href="#cli"]')).toHaveText('CLI');
        await expect(nav.locator('a[href="#faq"]')).toHaveText('FAQ');
        await expect(hero.locator('.app-kicker')).toHaveText(product + ' · Open Local Integrated');
        await expect(hero.locator('.app-cta-row a')).toHaveText(['Download ↓', 'GitHub']);
        await expect(page.locator('.app-content > section')).not.toHaveCount(0);
        await expect(page.locator('#faq')).toHaveCount(1);
        await expect(page.locator('.app-content > section')).toHaveCount(
            await page.locator('.app-content > section h2').count()
        );
        const preferences = page.getByRole('region', { name: 'Language & appearance' });
        await expect(preferences).toBeVisible();
        await expect(preferences.locator('li')).toHaveText([
            'Use the app in German or English.',
            'Choose Light Mode or Dark Mode.',
        ]);
        await expect(page.locator('#preferences + #install')).toHaveCount(1);
        const software = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
            scripts.map(script => JSON.parse(script.textContent)).find(item => item['@type'] === 'SoftwareApplication'));
        expect(software.inLanguage).toEqual(['en', 'de']);
        const file = slug === 'no-bullshit-rss' ? 'nobullshitrss' : slug;
        const source = readFileSync(`pages/side_projects/${file}.md`, 'utf8');
        const data = yaml.load(source.split('\n---')[0].slice(4));
        const app = data.software_application;
        expect(data.accent_color).toMatch(/^#[\da-f]{6}$/i);
        const accent = `rgb(${data.accent_color.slice(1).match(/../g).map(pair => parseInt(pair, 16)).join(', ')})`;
        for (const selector of ['.app-hero .app-kicker', '.app-cta-note span', '.app-hero .app-text-link',
            '.app-terminal code span', '.app-terminal__aside span', '#open-source a', '.app-final .app-text-link']) {
            await expect(page.locator(selector).first()).toHaveCSS('color', accent);
        }
        await expect(page.locator('.app-terminal__highlight i')).toHaveCSS('background-color', accent);
        expect(await page.locator('#faq summary').first().evaluate(el => getComputedStyle(el, '::marker').color)).toBe(accent);
        const downloads = page.getByRole('link', { name: /^Download\b/i }).and(page.locator('.app-button'));
        await expect(downloads).toHaveCount(4);
        for (const button of await downloads.all()) {
            await expect(button).toHaveCSS('background-color', accent);
            await button.hover();
            await expect(button).toHaveCSS('background-color', accent);
        }
        await expect(hero.locator('.app-cta-row + .app-cta-note')).toHaveText(
            `v${app.software_version} · Apple Silicon · macOS ${app.macos_minimum}+`
        );
        const guide = hero.locator('.app-cta-note + .app-text-link');
        await expect(guide).toHaveAccessibleName('Installation guide');
        await expect(guide).toHaveAttribute('href', '#install');
        await guide.click();
        await expect(page).toHaveURL(/#install$/);
        const installation = page.locator('#install');
        await expect(installation.locator('article h3')).toHaveText(['Homebrew', 'Download for Mac']);
        await expect(installation.locator('article')).toHaveCount(2);
        await expect(installation.locator('ol li')).toHaveCount(3);
        await expect(installation.locator('ol li').nth(1)).toContainText(data.title + '.app');
        await expect(installation.locator('.app-block, .app-principles')).toHaveCount(0);
        const command = installation.locator('[data-copy-source]');
        const download = installation.getByRole('link', { name: 'Download DMG' });
        await expect(command).toHaveText(`brew install --cask oliverjessner/tap/${slug}`);
        await expect(command).toBeInViewport();
        await expect(download).toBeInViewport();
        expect(app.download_url).toMatch(/\.dmg$/);
        expect(app.download_url).toContain(`/download/v${app.software_version}/`);
        await expect(download).toHaveAttribute('href', app.download_url);
        await expect(hero.locator('.app-cta-row a').first()).toHaveAttribute('href', app.download_url);
        await page.evaluate(() => {
            Object.defineProperty(navigator, 'clipboard', {
                value: { writeText: async text => { window.copiedCommand = text; } },
            });
        });
        await installation.locator('[data-copy-button]').click();
        expect(await page.evaluate(() => window.copiedCommand)).toBe(app.homebrew_command);
        await expect(nav.locator('.app-brand img')).toHaveAttribute('src', `/assets/images/side_projects/${slug}/logo_small.webp`);
        const logos = page.locator('.app-mascot, .app-final__mascot');
        await expect(logos).toHaveCount(9);
        expect(await logos.evaluateAll(images => [...new Set(images.map(img => img.getAttribute('src')))]))
            .toEqual([`/assets/images/side_projects/${slug}/logo_big.webp`]);
        await expect(hero.locator('.app-proof__item')).toHaveCount(4);
        const missing = await page.locator('.app-nav a, .app-cta-row a').evaluateAll(links =>
            links.filter(link => link.hash && !document.getElementById(link.hash.slice(1))).map(link => link.hash));
        expect(missing).toEqual([]);

        const player = hero.locator('video[data-hero-video][controls][muted][playsinline]');
        const videoPath = `/assets/videos/side_projects/${slug}/${product}`;
        await expect(player).toHaveAttribute('poster', `${videoPath}-Cover.png`);
        const coverUrl = `https://oliverjessner.at${data.hero.video_poster}`;
        for (const [attribute, key] of [['property', 'og:image'], ['name', 'twitter:image']]) {
            await expect(page.locator(`meta[${attribute}="${key}"]`)).toHaveAttribute('content', coverUrl);
            await expect(page.locator(`meta[${attribute}="${key}:alt"]`)).toHaveAttribute('content', data.hero.video_poster_alt);
        }
        await expect(player.locator('source')).toHaveAttribute('src', `${videoPath}.mp4`);
        await expect(player).toHaveJSProperty('paused', true);
        await expect(player).toHaveAttribute('preload', 'none');

        await nav.getByRole('link', { name: 'CLI', exact: true }).click();
        const cli = page.locator('#cli');
        const examples = data.sections.find(section => section.type === 'cli');
        await expect(cli.locator('.app-terminal__commands code')).toHaveText(examples.commands.map(cmd => '$ ' + cmd));
        await expect(cli.locator('.app-terminal__aside > div')).toHaveCount(examples.outputs.length);
        await expect(cli.locator('.app-terminal__guide .app-text-link')).toHaveAttribute('href', examples.docs_url);
        await expect(cli.locator('h2')).toBeInViewport();

        const resources = page.locator('#open-source');
        await expect(resources.locator('h2')).toHaveText('Free under the MIT License.');
        expect(await resources.locator('a').evaluateAll(links => links.map(a => a.href))).toEqual([
            app.code_repository, app.code_repository + '/blob/v' + app.software_version + '/LICENSE',
            app.code_repository + '/blob/v' + app.software_version + '/README.md', app.release_url,
            app.code_repository + '/issues',
        ]);
        await nav.getByRole('link', { name: 'FAQ', exact: true }).click();
        const faq = page.locator('#faq .app-split.app-faq');
        await expect(faq.locator('h2')).toHaveText('Questions about ' + product);
        await expect(faq.locator('header p').last()).toHaveText(data.faq_topics);
        await expect(faq.locator('details summary')).toHaveText(data.faq.map(item => item.question));
        const schema = await page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
            scripts.map(script => JSON.parse(script.textContent)).find(item => item['@type'] === 'FAQPage'));
        expect(schema.mainEntity.map(item => item.name)).toEqual(data.faq.map(item => item.question));
        await faq.locator('summary').first().click();
        await expect(faq.locator('.app-answer').first()).toBeVisible();
        await expect(faq.locator('.app-answer p').first()).toHaveCSS('font-size', '18px');
        await expect(faq.locator('.app-answer a.app-text-link')).toHaveCount(data.faq.filter(item => item.button_href).length);
        const badges = page.locator('.app-directories .app-badge');
        await expect(badges).toHaveCount(data.launch_badges?.length ?? 0);
        await expect(badges.locator('img')).toHaveCount(data.launch_badges?.filter(badge => badge.image).length ?? 0);

        if (slug === 'no-bullshit-rss') {
            await page.locator('[data-feed-view="compact"]').click();
            await expect(page.locator('[data-feed-screenshot]')).toHaveAttribute('src', /feed_compact_/);
            await page.locator('[data-feed-view="cards"]').click();
            await expect(page.locator('[data-feed-screenshot]')).toHaveAttribute('src', /feed_cards_/);
            const usage = page.locator('#watchdog + #watchdog-automation');
            await expect(usage.locator('h2')).toHaveText('Automate your news research');
            await expect(usage.locator('li')).toHaveCount(4);
            await expect(usage.locator('pre code')).toHaveText('no-bullshit-rss watchdog matches --range 24h | node process.js');
            await expect(usage.locator('img')).toHaveAttribute('src', '/assets/images/side_projects/no-bullshit-rss/usage/watchdog.webp');
        } else if (slug === 'pinefetch') {
            await page.locator('.app-gallery [data-app-screenshot]').first().click();
            await expect(page.locator('[data-app-lightbox]')).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(page.locator('[data-app-lightbox]')).toBeHidden();
        } else if (slug === 'bulkpixel') {
            const story = page.locator('#watched-folders + #time-saved');
            await expect(story.locator('h2 strong')).toHaveText('15 hours');
            await expect(story.locator('h2 strong')).toHaveCSS('color', accent);
            await expect(story.locator('p')).toContainText('3,600 images');
            await expect(story.locator('img')).toHaveAttribute('src', '/assets/images/side_projects/bulkpixel/usage/saved_time.webp');
        }

        const stories = await page.locator('.app-story').all();
        for (const story of stories) {
            const screenshot = story.locator('img');
            await screenshot.scrollIntoViewIfNeeded();
            await expect.poll(() => screenshot.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
        }

        for (const width of [1440, 1024, 941, 860, 768, 390, 320]) {
            await page.setViewportSize({ width, height: 1000 });
            for (const story of stories) {
                const copy = await story.locator('.app-copy').boundingBox();
                const image = await story.locator('img').boundingBox();
                if (width > 940) expect(image.x).toBeGreaterThan(copy.x + copy.width);
                else expect(image.y).toBeGreaterThan(copy.y + copy.height);
            }
            await expect(nav).toBeInViewport({ ratio: 1 });
            expect(await downloads.evaluateAll(items => items.map(item => getComputedStyle(item).backgroundColor)))
                .toEqual([accent, accent, accent, accent]);
            expect(await page.locator('.app-badge, .app-badge img').evaluateAll(items =>
                items.every(item => item.getBoundingClientRect().height === 44))).toBe(true);
            await expect(guide).toHaveCSS('font-size', '18px');
            await expect(guide).toHaveCSS('line-height', '27px');
            const clipped = await page.locator('.app-brand, .app-nav a, .app-hero h1, .app-window, .app-button, .app-proof, #preferences h2, #preferences li, .app-final h2, .app-text-link, .app-table-scroll, .app-gallery img, .app-media img, .app-panel, .app-command, .app-cta-note, .app-details, .app-terminal, .app-terminal__aside, .app-badge')
                .evaluateAll(items => items.filter(item => {
                    const box = item.getBoundingClientRect();
                    return box.width && (box.left < -1 || box.right > window.innerWidth + 1);
                }).map(item => item.className));
            expect(clipped, `Clipped at ${width}px`).toEqual([]);
        }
        await page.setViewportSize({ width: 320, height: 568 });
        await nav.locator('a[href="#install"]').click();
        expect((await installation.locator('h2').boundingBox()).y).toBeGreaterThanOrEqual((await nav.boundingBox()).height);
        await expect(command).toBeInViewport({ ratio: 1 });
        await expect(download).toBeInViewport({ ratio: 1 });
        await page.emulateMedia({ reducedMotion: 'no-preference' });
        await expect(hero.locator('.app-mascot').first()).toHaveCSS('animation-name', 'app-mascot-float');
    });
}
