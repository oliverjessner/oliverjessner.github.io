# AI Slop topic page

Route: `/journalismus/ai-slop/`, defined in `pages/ai-slop.md`. The page uses `_layouts/journalism-topic.html`, shared OJ components and tokens, and `assets/css/site/journalism-topic.css` via the existing CSS entrypoint. The stylesheet also scopes theme-aware footer link colors to this page instead of inheriting the older fixed-white links. There is no page-specific client JavaScript.

The editorial annotations and shared teaser are in `_data/blog/ai_slop.json`. The stable references `golem:55`, `golem:54` and `golem:51` resolve through `scripts/plugins/journalism-topic.js`, registered in `_data/eleventyComputed.js`. Titles, publication dates, URLs, publisher names and images remain in the existing publication registry. The resolver sorts by publication date and omits optional materials with missing labels or invalid links. Missing required publications fail the build.

The labeling study's scope is deliberately local to this topic: 180 uploads reported by the article, 156 individually released results, observed on 15 September 2026. Do not copy the conflicting 360-test claim from Platform Intelligence. The Steam percentage measures disclosures, not content quality; TikTok results describe the selected sample, not electoral effects.

The labeling and Steam investigations each link to a companion article and a dataset under “Methodik & Quellen”. The “Daten & Methodik” list collects the available materials in publication order and uses each material’s `resource_note` for context. The labeling dataset uses version 1.0.1, DOI `10.5281/zenodo.25017267`. The [Steam release](https://zenodo.org/records/25493602) uses version 1.0.0, DOI `10.5281/zenodo.25493602`. It contains seven aggregate tables in CSV and JSON covering the sample of 2,803 games. Individual game records are excluded. The Steam companion article cites the dataset via `companion_article.dataset`. ORCID is read from the existing author profile.

The editorial layout leads with the full, uncropped cat collage and a larger headline. The labeling study leads with 13 platforms; a short `method_note` connects the 180 reported uploads and 156 released records. Its collection date and historical scope remain visible. Steam and TikTok share one reading order: research question, one labeled sample metric, at most two short result sentences, an essential limitation, publication metadata, article link and “Methodik & Quellen”. The cards share a 16:9 image surface with `object-fit: contain`, type sizes and token-based padding/gaps. They stack below 62rem to keep text readable.

Essential limits are always visible. The native `details`/`summary` component `_includes/framework/blocks/components/journalism-topic-method.html` contains the complete research question, original article title, full findings and summary, data basis, longer limitations and every source/material link. Additional Steam figures and the TikTok account count are inside this disclosure. It works without JavaScript. The introduction defines AI Slop and Slopaganda before the three investigations and links directly to the TikTok study. The hero uses the original collage. Resources use a compact list.

Integration: `_data/menu.json` and `_data/menu_en.json` feed both navigation variants and the footer. The shared `journalism-topic-teaser.html` include is used by the publications and journalism layouts. The page uses the standard sitemap and `data-pagefind-body` indexing. Collection and breadcrumb JSON-LD reference the existing `/authors/oliverjessner/#person` ID without creating a second Person entity.

Checks:

```sh
node scripts/tests/journalism-topic-test.mjs
npm run build
npm run test:browser -- scripts/tests/browser/ai-slop.spec.mjs scripts/tests/browser/platform-intelligence.spec.mjs scripts/tests/browser/publications.spec.mjs
```

The browser suite checks source metadata and preserved expanded content, the cards’ shared alignment and image heights, scoped counts, required links, navigation/teasers, keyboard and touch access, no-JavaScript content, responsive widths and both OJ themes. No deployment or publication is part of these commands.
