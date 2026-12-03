# Phase 06 Performance Report

## Method

Lighthouse 13.7.0 ran against the Node 24 production build served by local Vite preview. Three complete runs were recorded for desktop and three for Lighthouse's default mobile profile. The median is reported for each metric.

This is controlled local lab evidence. It is not a hosted-preview measurement, CrUX, Search Console field data, or real-user Core Web Vitals. TBT is not INP.

## Final median results

| Profile | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop | 100 | 100 | 100 | 100 | 486 ms | 0 | 0 ms |
| Mobile | 100 | 100 | 100 | 100 | 821 ms | 0 | 57.5 ms |

## Transfer profile

| Profile | JavaScript transfer | Image transfer | Total transfer |
| --- | ---: | ---: | ---: |
| Desktop | 61,094 B | 1,421,397 B | 1,499,523 B |
| Mobile | 42,316 B | 1,421,397 B | 1,480,745 B |

Desktop loads the optional ScrollTrigger story chunk; mobile does not. Image transfer dominates both profiles and remains the primary future performance opportunity.

## Individual performance runs

### Desktop

| Run | Performance | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: |
| 1 | 100 | 486 ms | 0 | 0 ms |
| 2 | 100 | 478 ms | 0 | 0 ms |
| 3 | 100 | 492 ms | 0.00007 | 0 ms |

### Mobile

| Run | Performance | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: |
| 1 | 100 | 821 ms | 0 | 88.5 ms |
| 2 | 100 | 814 ms | 0 | 57.5 ms |
| 3 | 100 | 822 ms | 0 | 35 ms |

## Findings and corrections

The initial Lighthouse pass found:

1. Inactive desktop story copy fell below contrast requirements because the entire story step used `opacity: 0.42`.
2. Brand/product controls had visible labels that were not consistently contained in their computed accessible names.
3. The About logo displayed at an incorrect aspect ratio because width changed without an explicit automatic height.

Corrections:

- Inactive story opacity increased to `0.72` and supporting copy uses a higher-contrast color in the enhanced desktop state.
- The brand link now derives its accessible name from visible text; product image controls include their visible category in the explicit name.
- `.about-mark img` now uses `height: auto`.

Targeted confirmation runs and the final six-run series scored 100 for Accessibility and Best Practices on both profiles.

## Interpretation

- No measured layout-stability regression exists in these runs.
- Motion remains route-, viewport-, and preference-scoped.
- Meaningful content paints before optional animation and survives module failure.
- Mobile avoids the desktop ScrollTrigger story chunk.
- The desktop image payload is significantly larger than JavaScript and deserves attention before adding any new media.

## Limitations

- Localhost avoids real DNS, TLS, CDN, geographic latency, deployment protection, and production cache effects.
- No hosted release-candidate Lighthouse run was possible because the Marketlink Vercel project is not visible to the authorized account.
- No field INP, LCP, or CLS dataset was available.
- Scores may vary across machines and Lighthouse versions; the recorded version and run count should be retained for comparison.
