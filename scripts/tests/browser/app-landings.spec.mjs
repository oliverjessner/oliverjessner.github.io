import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';
import { test, expect } from '@playwright/test';

for (const slug of ['pinefetch', 'no-bullshit-rss', 'pitchary', 'bulkpixel']) {
    test(`${slug} shares the app layout and keeps its own logos, media and links`, async ({ page }) => {
        await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
            ? route.continue() : route.fulfill({ status: 204, body: '' }));
        await page.emulateMedia({ reducedMotion: 'reduce' });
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
        } else if (slug === 'pinefetch') {
            await page.locator('.app-gallery [data-app-screenshot]').first().click();
            await expect(page.locator('[data-app-lightbox]')).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(page.locator('[data-app-lightbox]')).toBeHidden();
        }

        for (const width of [1440, 1024, 941, 860, 768, 390, 320]) {
            await page.setViewportSize({ width, height: 1000 });
            await expect(nav).toBeInViewport({ ratio: 1 });
            expect(await downloads.evaluateAll(items => items.map(item => getComputedStyle(item).backgroundColor)))
                .toEqual([accent, accent, accent, accent]);
            expect(await page.locator('.app-badge, .app-badge img').evaluateAll(items =>
                items.every(item => item.getBoundingClientRect().height === 44))).toBe(true);
            await expect(guide).toHaveCSS('font-size', '18px');
            await expect(guide).toHaveCSS('line-height', '27px');
            const clipped = await page.locator('.app-brand, .app-nav a, .app-hero h1, .app-window, .app-button, .app-proof, .app-final h2, .app-text-link, .app-table-scroll, .app-gallery img, .app-media img, .app-panel, .app-command, .app-cta-note, .app-details, .app-terminal, .app-terminal__aside, .app-badge')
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
