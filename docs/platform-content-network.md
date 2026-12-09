# Platform Intelligence content network

The `/platform-intelligence/` hero uses the homepage keyboard's lavender material palette, native buttons, layered depth and short press feedback. The scene has no idle animation, external images, API calls or runtime dependencies. The rest of the landing page and its social preview image remain intact.

## Files

| File | Purpose |
| --- | --- |
| `_layouts/platform-intelligence.html` | Scene above the existing headline, description and contact action |
| `_includes/framework/blocks/components/platform-content-network.html` | Semantic cards, SVG layer and reserved explanation area |
| `_data/platform-intelligence/hero_network.json` | Case-study excerpts, responsive groups, positions and explicit relationships |
| `assets/js/content-network.js` | Input, selection, text-anchor geometry and cleanup |
| `assets/css/site/content-network.css` | Materials, motion, responsive layout and reduced motion |
| `assets/css/main.css` | Includes the scene stylesheet in the existing CSS build |
| `_includes/designsystem/styles.html` | Preloads the two existing local fonts on this page |
| `assets/css/_native/framework/selfmade/platform-intelligence.css` | Constrains existing media logos to their narrow-screen columns |
| `assets/images/platform_intelligence/network/local-ai.svg`, `ai-label.svg` | Local example illustrations |
| `scripts/tests/browser/content-network.spec.mjs` | Interaction, responsive, geometry, loading and accessibility checks |

## Content and relationships

Edit `_data/platform-intelligence/hero_network.json`. `cards` defines the content, format, local illustration and reproducible desktop position (`x`/`y` in percent, `width` in pixels, `rotation` in degrees). Content is drawn from the seven case studies in `data_analysis.json`: Steam, TikTok, political rhetoric and markets, PDF redaction, WhatsApp, AI labels and working for AI agents. `case_id` refers to the source case's publication ID; the WhatsApp case has no publication ID and uses `case_slug` instead.

Titles and research questions are shortened for the cards; sample sizes and methodology come from the case studies. Card formats are visual summaries of research, not quotations from actual social posts or comments. No invented people, handles, publication times or video runtimes are displayed. Video badges show the analyzed sample size instead.

`relations` explicitly connects two card IDs. Its `anchor` must be `topic`, `source` or `method`, matching a rendered text span. Its `label` is the visible and live-announced explanation. A selection shows only its direct relationships; it never infers relationships or coordination. Both endpoints must display the same topic, source or method used by the relationship. Method links compare documented research methods across studies; they do not claim a relationship between the investigated actors.

`visibility` selects complete responsive groups: `all` includes Steam, TikTok, political rhetoric and PDF redaction, connected by topic and method; `medium` adds AI labels and the agent self-experiment at 704–991px; `wide` adds four supporting cards at 992px and up. Mobile uses a readable grid instead of shrinking the desktop canvas. Hidden cards and their edges are excluded from selection.

Local SVG illustrations live under `assets/images/platform_intelligence/network/`. Their dimensions and CSS aspect ratios reserve media space before loading. Minimum responsive row heights also reserve space during local font loading, while allowing content to grow under text zoom. The scene, caption and two-column hero introduction are rendered by the component include and page layout. CSS is included in `assets/css/main.css` through `site/content-network.css`.

## Interaction and lifecycle

`assets/js/content-network.js` exports `initContentNetwork(root)`, returning an idempotent cleanup function. Repeated initialization of an existing root returns that function. Cleanup removes listeners, observers, timers, animation frames, highlights and selection; the root can then be initialized again.

Hover or focus previews direct connections. Native click, Enter and Space toggle a pinned selection; previews cannot override a pin. Another card replaces it. Clicking empty scene space, selecting the pinned card again or Escape resets the scene. The native `aria-pressed` state represents the pin. Text explanations are available through a reserved live region. Underlining, outlines and line endpoints supplement color.

SVG endpoints are recomputed from the highlighted text's transformed client bounds, using the facing rectangle edges. ResizeObserver, viewport changes and font readiness update geometry. Animation frames run only for the short transform/press transition. Reduced motion removes transforms and transitions while retaining immediate selection and lines.

## Verification

Build with `npm run build`. Run focused browser checks with:

```sh
npm run test:browser -- scripts/tests/browser/content-network.spec.mjs
```

The browser suite uses the production build and local-only requests, checks real input, SVG endpoints, responsive visibility, stable scene dimensions, scrolling, reduced motion and accessibility, and saves desktop/mobile screenshots.
