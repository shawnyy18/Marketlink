# Performance Comparison

## Method

Measurements were taken from a local Vite production preview on the same machine using the existing Phase 03 measurement script. They are single-run, unthrottled lab observations, not Lighthouse scores, CrUX field data, or real-user Core Web Vitals.

Because local timing varies between runs, size and loading-architecture comparisons are more reliable than small millisecond differences.

## Build output size

| Asset | Phase 03 | Phase 05 | Interpretation |
| --- | ---: | ---: | --- |
| Home HTML raw | 1.20 kB | 41.68 kB | Meaningful home content moved into initial HTML |
| Home HTML gzip | 0.56 kB | 8.25 kB | Small compressed cost for complete semantic content |
| Products HTML raw | 1.19 kB | 36.46 kB | Includes semantic catalog and 24 initial cards |
| Products HTML gzip | 0.54 kB | 5.68 kB | Compressed route content remains modest |
| Main/client JS raw | 52.70 kB | 53.36 kB | Approximately +0.66 kB raw |
| Main/client JS gzip | 12.25 kB | 12.52 kB | Approximately +0.27 kB gzip |
| CSS gzip | 7.99 kB | 7.99 kB | No material change |
| Shared GSAP gzip | 27.55 kB | 27.55 kB | No change |
| Story chunk gzip | 18.54 kB | 18.54 kB | No change |

The HTML increase is intentional: previously, the response contained an empty mount and deferred all content creation to JavaScript. JavaScript growth is negligible and comes from the explicit initialization/render boundary.

## Local timing observations

| Route/profile | Phase 03 LCP | Phase 05 LCP | Phase 03 CLS | Phase 05 CLS | Phase 05 long tasks |
| --- | ---: | ---: | ---: | ---: | ---: |
| Home desktop | 208 ms | 324 ms | 0 | 0 | 1 |
| Home mobile | 68 ms | 88 ms | 0 | 0 | 0 |
| Catalog desktop | 80 ms | 60 ms | 0 | 0 | 0 |

These variations are not large enough or sufficiently repeated to support causal performance claims. The defensible result is that measured CLS remained zero in all three profiles and there was no architectural regression in route-scoped motion loading.

Additional Phase 05 observations:

| Route/profile | DOMContentLoaded | Load | Transfer | Script transfer |
| --- | ---: | ---: | ---: | ---: |
| Home desktop | 264.2 ms | 278.6 ms | 1,490,980 B | 60,601 B |
| Home mobile | 82.6 ms | 83.7 ms | 815,821 B | 41,936 B |
| Catalog desktop | 42.1 ms | 44.0 ms | 1,538,304 B | 13,971 B |

## Loading architecture preserved

- The primary hero composition retains its existing above-the-fold loading behavior.
- Product and noncritical images retain explicit dimensions and established lazy-loading behavior.
- The desktop story chunk is still gated by route and viewport.
- Reduced-motion users still skip optional motion imports.
- No new animation or rendering dependency was added.
- Meaningful text is present before animation and remains visible when motion modules fail.

## Available responsiveness evidence

The project does not have production INP or CrUX data. Browser suites cover representative clicks, keyboard operation, touch navigation, catalog filtering, and history behavior without observed test failures. That supports functional responsiveness, not a field INP claim.

## Lighthouse limitation

No comparable Lighthouse series was available in this phase. No Lighthouse performance, accessibility, best-practice, or SEO score is claimed. A future deployed-environment audit should use repeat runs and preserve device/network settings.

## Conclusion

Phase 05 exchanges roughly 13 kB of additional compressed HTML across the two route documents for immediately meaningful, indexable content. Client JavaScript increases by about 0.27 kB gzip, established motion chunks do not grow, and the observed layout-stability baseline remains zero. The result is a favorable technical SEO tradeoff without evidence of a critical performance regression.
