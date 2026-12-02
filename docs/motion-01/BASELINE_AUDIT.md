# Marketlink Motion Website — Baseline Audit

**Phase:** 01 — audit and creative direction  
**Audit date:** 2026-12-03 (Asia/Manila)  
**Repository:** `/Volumes/FSK STORAGE/Marketlink`  
**Production:** `https://www.marketlinkdistributioninc.com/`  
**Audit branch:** `audit/motion-phase-01`

## Executive summary

Marketlink already has a credible visual foundation: a restrained forest-green/cream palette, clear product photography, strong typographic scale, responsive layouts, and a functional 114-item catalog. The production site matches the checked-in `dist` output exactly for both HTML pages and the hashed CSS/JavaScript bundles. No production console errors, broken rendered images, or horizontal overflow were observed at the audited desktop and mobile sizes.

The current experience is visually static. Motion is limited to short CSS hover, navigation, header, and menu transitions. That makes the project a good candidate for a focused motion layer, but motion should not be used to conceal four more important production gaps:

1. The initial HTML contains only an empty `#app`; all headings, copy, links, products, and form markup are injected by client JavaScript.
2. Canonical URLs, structured data, a sitemap, absolute Open Graph URLs, and product-specific URLs are absent.
3. The inquiry form saves a draft in `localStorage` but does not transmit an inquiry.
4. Several business statements are still draft content pending client approval; motion must not amplify unverified claims.

The recommended direction is **“The Distribution Line”**: controlled, industrial motion based on routing, flow, inventory movement, and shelf readiness. It should feel precise and operational—not playful, cinematic for its own sake, or like a generic agency template.

## Repository and architecture

| Area | Finding | Confidence |
|---|---|---|
| Framework | Vite 8.2.1, framework-free ES modules and HTML entry points | Verified |
| Rendering | Client-side string templates injected into `#app` by `src/main.js` | Verified |
| Routes | `/` and `/products/` are separate HTML inputs | Verified |
| Styling | Single `src/styles.css` file with CSS custom properties and responsive breakpoints | Verified |
| Product data | 114 products centralized in `src/data/products.js` | Verified |
| Categories | Snacks 57; Beverages 13; Instant Beverages 5; Cookies & Wafers 20; Chocolates 13; Bread 6 | Verified |
| Animation dependencies | None | Verified |
| Existing motion | CSS transitions for buttons, links, cards, sticky header, mobile menu, images; smooth anchor scrolling | Verified |
| Reduced motion | Global media query disables smooth scrolling and reduces transition duration | Verified |
| Test tooling | Playwright smoke test covers pages, images, filters, dialog, navigation, form draft, overflow, and console errors | Verified |
| Build tooling | Vite build, Playwright, Sharp; no application runtime dependencies | Verified |
| Git | Clean `main` at `50ddde3` before audit; remote `origin` is GitHub | Verified |
| Deployment | Production responses identify Vercel; no deployment config file is committed | Server verified; linkage details unverified |

### Relevant project files

- `index.html` — home metadata and empty application mount.
- `products/index.html` — catalog metadata and empty application mount.
- `src/main.js` — all templates and interaction logic.
- `src/styles.css` — brand system, layouts, responsive behavior, and micro-transitions.
- `src/data/products.js` — centralized catalog data.
- `tests/site-smoke.mjs` — existing browser QA.
- `public/assets/brand/` — supplied logo assets.
- `public/assets/products/` — local product imagery; no production hotlinks observed.

## Production comparison

Production was inspected directly on 2026-12-03.

- `marketlinkdistributioninc.com` redirects with HTTP 308 to `www.marketlinkdistributioninc.com`.
- Home and product pages return HTTP 200 over HTTPS from Vercel.
- Production `index.html`, `products/index.html`, `main-Bc0FVkf-.js`, and `main-CWFnrcFQ.css` are byte-for-byte identical to local `dist` files.
- `robots.txt` returns HTTP 200 and allows crawling.
- `/sitemap.xml` returns HTTP 404.
- Production rendered with one H1 per page, no console errors, no broken rendered images, and no horizontal overflow at 1440×1000 or 390×844.
- The production inquiry form has no delivery endpoint; it stores the submission draft only on the visitor's device.

The repository therefore represents the current production experience, but the deployment project settings and release workflow are not committed and remain unverified.

## Brand and visual system

### Preserve

- Forest-green, cream, pale-green, white, and restrained gold palette.
- Supplied Marketlink emblem and wordmark.
- Editorial typographic scale and high-contrast green headlines.
- Product cutouts on quiet, pale backgrounds.
- Square-edged, practical cards and minimal border radius.
- Clear distinction between Marketlink and supplier product brands.

### Current weaknesses

- The hero composition is strong but appears fully formed; it does not communicate distribution, movement, or network reach.
- Long pages have little pacing beyond background-color changes.
- Product grids become repetitive, especially on mobile where one-card rows create a very long scroll.
- Category and wholesale sections explain the offering but do not visualize how Marketlink moves products from supplier to shelf.
- The About section relies on a logo panel rather than real operational imagery.
- The current system font stack depends on local availability; exact typography can vary by device.
- Some product aspect ratios and transparent cutouts produce visually empty cards even when the image is present.

## Section-by-section visual and motion audit

| Section | Current state | Decision | Reason |
|---|---|---|---|
| Sticky header | Clear and functional; subtle scrolled state | Enhance lightly | Add a restrained entrance and active-section cue; keep navigation immediate |
| Home hero | Strong hierarchy and product collage | Redesign motion, preserve content structure | Best place for a cinematic but brief brand statement |
| Fact strip | Useful verified catalog counts and inquiry type | Enhance | Count/reveal once; never fabricate metrics |
| Featured products | Consistent grid; repetitive at length | Enhance | Stagger visible cards and image masks without delaying interaction |
| Categories | Strong information architecture | Enhance | Use directional line/route motif and grouped reveals |
| Wholesale | Credible split layout | Redesign presentation, preserve claims | Ideal for an animated distribution/process narrative using verified steps only |
| About | Clear attribution but generic visual | Preserve copy pending client approval; enhance visual | Real warehouse/team imagery would add more value than heavy animation |
| Why Marketlink | Scannable four-item grid | Enhance lightly | Sequential reveal supports reading order |
| Contact form | Clear fields and validation state | Keep mostly static | Conversion area should prioritize trust, focus, and completion |
| Footer | Complete basic navigation | Keep static | Motion adds little business value here |
| Catalog hero | Strong, compact introduction | Enhance lightly | Short title/line reveal only |
| Catalog filters | Functional and accessible buttons/search | Keep static except micro-feedback | Filtering speed matters more than spectacle |
| Product catalog | Clear reusable cards | Enhance only newly rendered cards | Avoid scroll-linked animation across hundreds of items |
| Product dialog | Functional native dialog | Enhance lightly | Short opacity/scale transition if it does not interfere with native focus behavior |

## Responsive and accessibility baseline

### Strengths

- Responsive breakpoints at 1080px, 860px, 680px, and 390px.
- No horizontal overflow at audited desktop and mobile widths.
- Mobile navigation exposes `aria-expanded` and locks background scrolling.
- Skip link, visible focus outline, native labels, semantic headings after JavaScript runs, and native `dialog` are present.
- Product images include dimensions and descriptive alt text.
- `prefers-reduced-motion: reduce` removes smooth scrolling and effectively disables current transitions.

### Risks and gaps

- Without JavaScript, users receive metadata and an empty page body.
- Mobile menu does not explicitly close on Escape or restore/move focus as a designed flow.
- Color contrast was not formally measured with an automated accessibility engine during this phase.
- Motion implementation will need a dedicated reduced-motion path; merely setting duration to `0.01ms` is insufficient for future parallax, pinned scenes, or scrubbing.
- Hover affordances need touch and keyboard equivalents.
- The long single-column mobile product experience should not receive repeated entrance animations; that would increase fatigue and delay scanning.

## Baseline browser evidence

The following values came from unthrottled, headless Chrome navigation runs against production. They are **diagnostic lab observations**, not Lighthouse scores and not Core Web Vitals field data.

| Route / viewport | TTFB | Load event | Observed LCP | CLS | Initial transferred resources |
|---|---:|---:|---:|---:|---:|
| Home, 1440×1000 | 218 ms | 940 ms | 1,984 ms | 0.00006 | 1.17 MB |
| Products, 1440×1000 | 204 ms | 404 ms | 368 ms | 0 | 1.53 MB |
| Home, 390×844 | 183 ms | 392 ms | 348 ms | 0 | 0.64 MB |
| Products, 390×844 | 122 ms | 344 ms | 220 ms | 0 | 0.46 MB |

Interpretation limits:

- Runs were not CPU- or network-throttled and may benefit from CDN/browser caching.
- The LCP observer was measured in a synthetic session and is not representative of field experience.
- INP was not measured; a reliable value requires real user interaction/field data or a controlled interaction benchmark.
- No CrUX field dataset was available during this audit.
- The PageSpeed Insights API was unavailable because the public quota was exhausted.

### Build and asset observations

- Clean production build succeeds without installing new dependencies.
- Generated shared JavaScript: 44.45 kB raw / 9.96 kB gzip.
- Generated shared CSS: 25.18 kB raw / 6.24 kB gzip.
- Product assets occupy approximately 32 MB in the repository.
- Individual optimized product files are generally below 185 kB, but their encoded intrinsic dimensions can be very large; the catalog includes source metadata above 30 megapixels.
- Home and initial catalog views already transfer substantial image weight. Any new animation media needs an explicit budget.

## Existing functionality baseline

- Desktop/mobile navigation works.
- Catalog search and category filtering work.
- Catalog initially renders 24 products and loads more in batches.
- Product detail dialog opens and links into inquiry selection.
- Inquiry form validates required fields and saves a local draft.
- Inquiry form does **not** send data to Marketlink.
- Existing Playwright coverage is useful but should be extended for reduced motion, animation cleanup, keyboard navigation, and no-animation fallbacks during implementation.

## Baseline screenshots

- [Production home — desktop](baseline-screenshots/production-home-desktop.png)
- [Production products — desktop](baseline-screenshots/production-products-desktop.png)
- [Production home — mobile](baseline-screenshots/production-home-mobile.png)
- [Production products — mobile](baseline-screenshots/production-products-mobile.png)

## Blockers and unverified findings

1. Final About, credibility, service, exclusivity, address, and supplier wording still require client approval.
2. Real warehouse, team, delivery, and merchandising images have not been supplied to this repository.
3. The actual inquiry destination and privacy/consent requirements are unknown.
4. Deployment linkage, preview workflow, analytics, Search Console, and rollback process are not represented in the repository.
5. No real-user Core Web Vitals data was available.
6. The team has not approved GSAP licensing/dependency policy or the creative direction.
7. Product information has no stable detail-page URL or SKU/pack metadata model beyond current names.

No application source, dependency, environment variable, production deployment, or remote branch was modified in Phase 01.
