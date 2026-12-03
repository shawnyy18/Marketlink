# SEO Validation Report

## Scope

Validation covers the two intended indexable routes:

- `/`
- `/products/`

Evidence comes from source inspection, built files, a local production preview, JavaScript-disabled browser sessions, JavaScript-enabled browser sessions, and direct live-production HTTP requests. These evidence classes are kept separate.

## Automated SEO suite

Run:

```sh
npm run build
SITE_URL=http://127.0.0.1:4173 npm run qa:seo
```

Result: 62 of 62 checks passed.

The suite validates:

- Meaningful raw built HTML on both routes.
- Exactly one H1 and semantic `main` content.
- Crawlable navigation and product references.
- Unique titles and descriptions.
- Absolute, self-referencing `www` canonicals.
- Open Graph and Twitter metadata.
- Parseable JSON-LD and expected schema types.
- Organization data limited to verified fields.
- 24 initial product cards and a 114-item structured catalog list.
- Canonical-only sitemap entries and robots sitemap declaration.
- No-JavaScript headings, navigation, and product cards.
- No duplicated header, main, or footer after JavaScript initialization.
- Static-render marker retention after enhancement.
- Browser navigation and history behavior.
- Deployment trailing-slash policy and absence of a catch-all rewrite.

## Route matrix

| Check | Home | Products |
| --- | --- | --- |
| Build output | `dist/index.html` | `dist/products/index.html` |
| Meaningful initial HTML | Pass | Pass |
| H1 count | 1 | 1 |
| Unique title | Pass | Pass |
| Unique description | Pass | Pass |
| Canonical | `/` | `/products/` |
| Crawlable primary navigation | Pass | Pass |
| JavaScript-disabled content | Pass | Pass; 24 initial cards |
| JSON-LD | Organization, WebSite | Organization, WebSite, BreadcrumbList, ItemList |
| Sitemap inclusion | Pass | Pass |
| No duplicate page landmarks after JS | Pass | Pass |

## Raw HTML versus rendered DOM

Before Phase 05, raw build output contained an empty `#app`, while the rendered browser DOM contained the page only after the main module executed. After Phase 05, raw build output and the initial browser document both contain the semantic page. JavaScript enhances that DOM in place.

The regression test intentionally inspects both layers. A DOM-only test would not detect a return to an empty application shell.

## Canonical host and HTTP evidence

Direct live requests on 2026-12-03 showed:

- `http://marketlinkdistributioninc.com/` redirects through HTTPS to the `www` host.
- `https://marketlinkdistributioninc.com/` redirects to `https://www.marketlinkdistributioninc.com/`.
- `https://www.marketlinkdistributioninc.com/` returns `200`.
- Current live `/products` and `/products/` both return `200`.
- A random invalid route on the current live `www` host returns `404`.

This makes `www` the evidence-based canonical host. The repository now requests one trailing-slash form through `vercel.json`; its redirect behavior cannot be claimed as live until deployment.

## Invalid route limitation

Vite preview returns the application HTML for unknown routes as a development fallback. That is not accepted as evidence of production status behavior. The suite instead ensures the repository does not introduce a catch-all rewrite, while direct live HTTP evidence confirms the current Vercel deployment returns a real `404` for invalid paths.

## Structured data checks

The final built JSON was parsed as JSON, not only searched as text. Tests confirm:

- One JSON-LD block per route.
- Expected `@context` and graph members.
- A 114-item ItemList on the products route.
- No `Offer`, price, availability, rating, or review claims.
- Canonical identifiers and links use the preferred host.

Schema suitability was reviewed against visible, verified content. Passing syntax checks does not guarantee a search engine will display a rich result.

## Regression gate

The Phase 05 acceptance run also executes the established suites:

```sh
SITE_URL=http://127.0.0.1:4173 npm run qa
SITE_URL=http://127.0.0.1:4173 npm run qa:motion
SITE_URL=http://127.0.0.1:4173 npm run qa:story
```

These suites cover navigation, dialogs, forms, product images, layout/overflow, console behavior, keyboard interaction, touch behavior, reduced motion, motion-module failure fallbacks, ScrollTrigger, and catalog history.

Final acceptance result: 150 of 150 checks passed — 34 general browser checks, 15 hero-motion checks, 39 product-story/catalog checks, and 62 technical SEO checks.

## What this validation does not prove

- Google or another engine has crawled or indexed the pages.
- Search Console has processed the sitemap.
- Rankings or organic traffic will improve.
- Rich results will be displayed.
- Local lab timing represents production field performance.
- The inquiry form delivers a message; it does not.
