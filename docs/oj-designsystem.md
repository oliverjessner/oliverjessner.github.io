# oj-designsystem in oliverjessner.at

## Distribution and provenance

The website uses the **published npm package `oj-designsystem`**, declared as `"*"` in `package.json`. The package actually installed in `node_modules` determines the website assets, displayed version and Storybook source. No neighboring checkout or manually maintained source pin is required.

`scripts/build/sync-designsystem.js` copies the **entire unchanged `dist/`** into `assets/vendor/oj-designsystem/`, preserving the relative font/icon paths, type declarations and original asset licenses. It adds the package's `LICENSE`, `THIRD-PARTY-NOTICES.md` and a generated `distribution.json` with the installed version, available registry provenance and SHA-256 file hashes. These files are generated from the installed package; do not edit them manually.

A root `package-lock.json` is optional for the integration. Registry artifact and integrity metadata are taken from a matching installed-package lock entry when available, with installed package metadata as a fallback; unavailable values are omitted. The sync accepts `"*"` without requiring the dependency declaration to equal the resolved version. Missing styles, ESM files, licenses or CSS-referenced assets fail the build. It writes only files whose bytes changed, removes stale distribution files and preserves timestamps when the contents are unchanged. This prevents the Eleventy watcher from continuously rebuilding its own generated assets.

## Node and installation

The website declares Node **22.12.0 or newer**. `.nvmrc` and Netlify select **Node 24**. Check the installed releases' Node requirements when updating. `storybook`, `@storybook/html-vite`, `@storybook/addon-a11y` and `vite` are local website `devDependencies`, each declared as `"*"`. The Storybook integration uses these installed tools for normal website builds as well as standalone Storybook builds.

```sh
nvm use
npm install --include=dev
npm run build:vendor
```

A fresh clone needs only the website repository and npm registry access. Install the development dependencies even when preparing a production build, because Storybook is part of that build. The first website build also downloads the matching stories and configuration; it uses the local website toolchain without installing upstream build dependencies in the cache. No local sibling repository or locally packed tarball is required. `npm install` can reuse versions already recorded in a lockfile; use `npm run build:storybook` to refresh the design-system and Storybook packages before integration.

## Storybook at `/designsystem/`

The page embeds the original static Storybook, with a separate full-window view at `/designsystem/storybook/`. The iframe isolates the examples from the website's CSS. The page uses native OJ controls and is linked in the footer.

`scripts/build/build-storybook.js` reads the installed design-system package version, fetches that exact version's npm registry metadata and downloads the GitHub source archive identified by its `gitHead`. It verifies the source package name and version and uses the matching stories and `.storybook` configuration. It copies the actually installed design-system `dist/` into the build staging directory so the examples use the same distribution as the website.

The script invokes the Storybook CLI from the website's `node_modules`, with the website root as its working directory and explicit paths to the staging configuration and output directory. It does not run upstream `npm ci`, `npm run build-storybook` or upstream prebuild hooks. A successful build is cached in `.cache/oj-storybook/current/storybook-static/`. The cache marker records the installed design-system and toolchain versions; changing either requires a new build, which replaces the cache only after success. Missing or invalid source metadata fails the build rather than selecting an unrelated branch. No separate version, revision or checksum configuration is maintained.

Eleventy builds Storybook before rendering and copies only `storybook-static/` into the published output. Normal `npm run build`, `npm run dev` and direct Eleventy calls use the installed version and can reuse a warm Storybook cache without network access. They do not update the dependency on normal builds or watch rebuilds.

The explicit `npm run build:storybook` command first runs `npm update --include=dev --no-save oj-designsystem storybook @storybook/html-vite @storybook/addon-a11y vite`, then synchronizes the vendor assets and builds the matching examples with the resulting local toolchain. Its npm update step includes the development dependencies and may require registry access even when the Storybook cache is warm. Generated source and app output are not committed.

Storybook's two app documents are excluded from Pagefind and search-engine indexing. The wrapper page is included in the sitemap and displays the installed design-system package version. `source.json` inside the static app records its automatically resolved version, repository commit, computed archive SHA-256 and installed toolchain versions. The checksum documents the downloaded archive; it is not a separately maintained expected checksum. Deleting `.cache/oj-storybook/current/` forces a fresh source build. Older caches from the previous pinned-source workflow are left untouched.

## Static loading and watch builds

Each shared website HTML document loads `/assets/vendor/oj-designsystem/styles.css` once using Liquid's `relative_url` filter, followed by the website stylesheet. `styles.css` already contains the local Comfortaa and JetBrains Mono font declarations plus Font Awesome; do not add separate `fonts.css`, `fontawesome.css` or external font/icon requests.

The latest explicit scope permits **seven independent original product designs**: SQLite Hub (`/sqlite-hub/`), BulkPixel (`/bulkpixel/`), PineFetch (`/pinefetch/`), OpenEmperor (`/openemperor/`), NO-BULLSHIT-RSS (`/no-bullshit-rss/`), SkipTheVoice (`/skipthevoice/`) and ItWorksBut (`/itworksbut/`). Only those documents load `legacy-product-fonts.css` and `side-projects-legacy.css` instead of the OJ UI and shared website CSS. **Product Lab and Pitchary are entirely OJ**, including its portfolio content, cards and filters. KnotenWerk, RedactionResearch, LinkHub and every other website page also use OJ.

There are **two assembled Liquid CSS entrypoints**: `main.css` and `side-projects-legacy.css`. The former `product-hub-legacy.css` loading path and legacy Product Lab content wrapper are removed from the current architecture. The local font-definition stylesheet is served directly, not assembled as another Liquid entrypoint. Only shared `main.css` is purged. Original product fonts are self-hosted with licenses and provenance, isolated to the seven permitted original designs.

The product stylesheet no longer includes obsolete styles for the homepage, editorial pages, Product Lab, KnotenWerk, RedactionResearch or Duck Deep. Those pages use the shared OJ entrypoint. Unused selectors from earlier SQLite Hub sections and the retired typewriter hero are removed as well. Keep dynamically generated classes and the shared shell used by the original product layouts when pruning styles.

The website root uses `oj-site` and the documented dark theme. The shared website accent is `--oj-accent: #ff4a4a`, declared after the library stylesheet. Hover, active, border, readable accent text and button foreground colors derive from that token. Shared controls and editorial components use the documented `oj-*` classes and `--oj-*` tokens. Site CSS owns page composition and product-specific illustrations rather than a second generic UI library.

CSS components need no JavaScript initialization. Existing website controllers continue to own navigation, search, copy feedback, checklists, filters and media viewers. If a library behavior is needed, import its named API from the local browser URL `/assets/vendor/oj-designsystem/index.js` with `type="module"`; bare npm imports are not resolvable in this static browser context. Initialize only the required scope and retain the original cleanup function when replacing dynamically mounted components.

### Native website components

The shared website uses the native Hero/Display, Section Intro/Lead, Split/CTA, Steps, Bullet List, Big Numbers and Video Card contracts wherever the existing content fits. Parallel hero, introduction, list-marker, step and metric implementations have been removed. Remaining consumer CSS handles domain layouts, brand/media composition, prices, publication data and controller states.

`/assets/js/oj-website-components.js` imports only the named `initCountUps` and `initVideoPreviews` APIs from the local unchanged distribution. The former `research-metrics.js` controller is removed. Native playback/links remain available for existing media; linked YouTube posters use the native Video Card media slot without invented video sources or additional media requests.

Ordinary Markdown and directly authored HTML text lists receive `oj-bullet-list` centrally. Checklists, navigation lists and literal code examples retain their own semantics and controller contracts. Editorial text, existing links, IDs, metadata and schema are preserved.

The vendor distribution remains unchanged. The current list has seven original product-design exceptions. Pitchary uses the shared OJ website layout with native Hero, Split Section, cards, buttons and accordions; see its [layout](../_layouts/side_projects/pitchary.html). Shared count-up and video-preview initialization lives in [oj-website-components.js](../assets/js/oj-website-components.js).

Asset synchronization runs before Eleventy:

- `npm run build` cleans `_site/`, synchronizes assets, then runs Eleventy, CSS assembly, image processing, PurgeCSS, Pagefind and QA in sequence.
- `npm run dev` synchronizes before starting the server.
- `eleventy.before` also synchronizes before every subsequent build, including watch rebuilds and direct Eleventy invocations.
- The existing development post-processing assembles local CSS and refreshes Pagefind after a watch build.

Asset input exclusion uses `eleventyConfig.ignores.add("assets/**")`, rather than `assets/` in `.eleventyignore`: the latter also blocked the registered CSS/JavaScript watch targets in the reference checkout. The generated vendor directory is explicitly excluded from watch events. Passthrough copying excludes the two Liquid CSS entrypoint sources, so a rebuild cannot temporarily replace the assembled stylesheets with unresolved includes.

PurgeCSS handles only `_site/assets/css/main.css`. The unchanged design-system distribution is kept separate from purging, preserving dynamic component states and Font Awesome selectors.

## Updating

1. Read the new releases' component contracts, theme, JavaScript and Storybook migration notes. Check their Node requirements and actual published exports.
2. Install the newest releases allowed by the `"*"` dependencies and integrate the design-system assets and Storybook:

   ```sh
   npm run build:storybook
   ```

   This runs `npm update --include=dev --no-save oj-designsystem storybook @storybook/html-vite @storybook/addon-a11y vite`, then `npm run build:vendor` and `node scripts/build/build-storybook.js`. `--no-save` preserves the `"*"` declarations and leaves the root lockfile untouched. It refreshes an older installation even when a lockfile exists; a plain `npm install` may reuse the locked versions.

3. Review `assets/vendor/oj-designsystem/` and its provenance manifest. The Storybook source follows the installed design-system version automatically, and the cache follows the installed toolchain versions; no source pin or version-specific documentation edit is needed. `npm run test:designsystem` checks the version resolution and offline cache behavior with isolated fixtures.
4. Capture a production reference outside the repository input and `_site/`. Use the same environment for reference and result:

   ```sh
   ELEVENTY_ENV=production npm run build
   npm run qa:parity -- /absolute/path/to/reference _site
   ```

5. Verify `npm run dev` and a watch rebuild, then review representative article, search and product pages on desktop/tablet/mobile. Exercise keyboard navigation, dialogs, search and copy controls after production purging.

No npm publication or design-system source changes are part of this website workflow.

## Editorial renderer and migration invariants

The reference build exposed two existing Markdown limitations: ordinary Markdown headings had no IDs even though the table of contents generated slug links, and Markdown task markers remained plain text rather than reaching the persisted-checklist controller. `configureEditorialMarkdown()` in `scripts/plugins/eleventy-compat.js` restores these centrally through Eleventy's `amendLibrary()` API. It retains the existing Markdown-it engine and syntax highlighter, uses the same slug function/options as Liquid, reserves explicit HTML IDs, and suffixes duplicate generated IDs. No article sources are rewritten.

Generated task checkboxes retain the established direct-child DOM contract, are enabled, use `oj-checkbox`, and have visible task text as their accessible name. Their original source marker is retained only in a `data-blog-task-marker` attribute. The `article_seo_html` filter reconstructs that source text solely for the existing articleBody, word-count and reading-time metadata calculations. This preserves the reference JSON-LD exactly while the displayed checklist works as intended; no hidden duplicate text is inserted.

Focused renderer checks run with both `npm test` and production QA. They cover manual/duplicate/German heading anchors, plain lists, tight/loose/nested tasks, links, escaping, code fences, tables, highlighting and the real 58-item marketing checklist, including unchanged text-derived SEO input.

In addition to the existing site and parity checks, run:

```sh
npm run qa:migration -- /absolute/path/to/reference _site
```

This additive check compares all HTML paths, metadata including Open Graph/Twitter/robots/ad conditions, complete JSON-LD, dates, language, favicons, Pagefind indexing hooks, analytics/advertising script conditions, existing editorial text/anchors/links, and original media/download asset availability. Shared website documents require one library stylesheet, the `oj-site` root and correct CSS loading order. The owner's closed list of seven original product documents requires their isolated original styles instead. Product Lab, KnotenWerk and RedactionResearch follow the normal OJ requirements and have no legacy-content exception. Every page still requires local fonts/icons and preserved content/SEO; the complete licensed OJ distribution must remain unchanged. Root text files, redirects, verification data, RSS and both sitemaps are compared; the RSS build timestamp is the only volatile value normalized. Existing QA is retained unchanged.

## Code-block parity

[article-code-parity.js](../scripts/qa/article-code-parity.js) compares ordinary code-block text exactly, including whitespace. Its only source-restoration case targets the PR article's `pr_cleanup_request_template` capture when an archived reference contains malformed `data-copy-source` paragraph children. It reconstructs the explicit paragraph separators and requires exact equality with the unchanged source capture; the candidate must contain one literal text node with exactly that source. There is no general whitespace exemption.

[migration-code-parity-test.mjs](../scripts/tests/migration-code-parity-test.mjs) covers the source-exact repair, removed blank lines, altered text or indentation, malformed markup, corrupted references, unrelated articles, ordinary code whitespace changes and missing code blocks.
