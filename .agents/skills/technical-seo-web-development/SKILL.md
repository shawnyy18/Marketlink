---
name: technical-seo-web-development
description: Audit and improve technical SEO for websites when work requires raw HTML inspection, rendering architecture, metadata, canonicals, structured data, sitemap and robots controls, routing behavior, performance evidence, or SEO regression testing. Do not use for keyword strategy or unsupported marketing claims.
---

# Technical SEO Web Development

Treat rendered browser DOM and raw HTTP HTML as separate evidence. A page is not meaningfully static merely because JavaScript eventually creates accessible content.

## Establish the baseline

- Inventory intended indexable routes, canonical host behavior, trailing-slash policy, deployment configuration, and invalid-route status codes.
- Inspect source templates, built HTML, raw HTTP responses, and JavaScript-rendered DOM separately.
- Record titles, descriptions, canonical tags, robots directives, structured data, headings, internal links, image descriptions, sitemap coverage, response sizes, and status codes.
- Label repository evidence, local production-preview measurements, live-production observations, and search-engine indexing results separately.

## Choose a rendering strategy

Prefer the smallest approach that produces meaningful route-specific HTML from shared application data:

- Build-time static generation when shared render functions can produce each known route.
- Build-time prerendering when the application cannot expose deterministic render functions and the renderer is reliable in the deployment environment.
- Static semantic templates with progressive enhancement when content is simple enough to maintain without duplication.

Avoid bot-specific rendering, crawler/user content differences, unnecessary framework migration, and parallel sources of truth for the same page content.

For Vite sites with reusable synchronous render functions, a `transformIndexHtml` plugin can inject route content and JSON-LD during build. Client initialization should detect existing content and enhance it in place; it must not reconstruct or duplicate the static page.

## Metadata and crawl controls

- Verify the preferred production host and URL behavior before writing absolute canonicals.
- Give every indexable route one unique title, description, self-referencing canonical, Open Graph URL, and appropriate social metadata.
- Generate a sitemap only from the canonical route inventory. Do not invent last-modified dates.
- Keep production robots rules crawlable and declare the absolute sitemap URL.
- Prevent duplicate URL variants with deployment redirects where supported; do not create redirect chains.
- Keep preview-indexing controls separate from production robots rules when the hosting platform manages them outside the repository.

## Structured data

Generate JSON-LD from the same verified data used by visible content. Use only schema types whose required facts are available.

- Organization and WebSite may use verified legal name, canonical URL, and existing logo.
- BreadcrumbList should reflect real navigable hierarchy.
- ItemList may describe a genuine catalog without implying Product offers.
- Do not fabricate addresses, contacts, social profiles, prices, availability, reviews, ratings, offers, or operational claims.
- Parse the final built JSON and verify that schema content remains consistent with the visible page.

## Routing and status behavior

- Test direct navigation, refresh, internal links, browser history, canonical query states, and invalid routes.
- Distinguish development/preview-server fallbacks from actual hosting behavior. Vite preview may return the application shell for unknown paths even when the production static host returns 404.
- Do not add catch-all rewrites that create soft 404s.

## Performance and accessibility

- Compare equivalent before/after HTML, CSS, JavaScript, media transfer, LCP, CLS, and available responsiveness evidence.
- Report local lab measurements separately from Lighthouse and field data such as CrUX.
- Preserve explicit image dimensions, above-the-fold loading priority, lazy loading for noncritical assets, and route-scoped JavaScript.
- Verify one H1, semantic landmarks, crawlable anchors, descriptive alternatives, keyboard access, reduced motion, and meaningful no-JavaScript content.

## Validation gates

Automate checks against built output and a production preview:

- Meaningful raw HTML and exactly one H1 per route.
- Unique title/description and correct absolute canonical.
- Valid JSON-LD with expected types and counts.
- Sitemap/robots consistency and canonical-only URLs.
- No-JavaScript headings, navigation, and representative content.
- No duplicated header, main, or footer after client initialization.
- Direct route access, navigation/history, and deployment routing policy.
- Existing functionality, motion, reduced-motion, failure, console, overflow, and image regressions.

Document limitations explicitly. Successful implementation validation does not prove indexing, ranking, rich-result eligibility, field performance, or Search Console processing.
