# Motion Architecture

## Scope

Phase 02 adds one route-scoped enhancement for the home-page hero. It preserves the framework-free Vite structure and does not change catalog, dialog, or inquiry behavior.

## Loading model

The static hero is complete in HTML and CSS. On the home route, `src/main.js` dynamically imports `src/motion/index.js` only when the operating system does not request reduced motion. A failed import is caught; the final composition remains visible and usable.

```text
main.js
  └─ import("./motion/index.js")
       └─ initMotion()
            └─ initHeroMotion()
                 ├─ GSAP matchMedia context
                 ├─ entrance timeline
                 └─ optional fine-pointer depth
```

## Modules

- `src/motion/tokens.js`: shared durations, easings, and staggers.
- `src/motion/hero.js`: hero element discovery, timeline, responsive origins, pointer-depth enhancement, and cleanup.
- `src/motion/index.js`: route-level initializer and cleanup aggregation.

## Timeline sequence

All events are positioned from the named `frame` label:

1. The art panel wipes open with `clip-path`.
2. Headline phrases rise through overflow masks.
3. Supporting copy and CTAs settle into place.
4. The distribution route draws with SVG dash offset.
5. Five product cutouts enter independently from product-specific origins.
6. Category nodes, Marketlink seal, and range label complete the composition.
7. After the entrance finishes, fine-pointer desktop devices receive subtle pointer depth.

The timeline clears temporary inline presentation properties after completion. `gsap.matchMedia()` owns responsive lifecycle, and the returned cleanup reverts the media context and removes pointer listeners.

## Responsive model

- Desktop (`min-width: 861px`): large diagonal staging, longer transform distances, optional pointer depth.
- Mobile/tablet (`max-width: 860px`): same narrative with shorter travel and a deliberately stacked poster composition.
- Reduced motion: motion modules are not imported; CSS shows the final state immediately.

## Performance boundaries

- GSAP is isolated in a home-only async chunk.
- No ScrollTrigger is loaded because the signature sequence is not scroll-driven.
- Motion uses transforms, opacity, SVG stroke dash properties, and a one-time clip reveal.
- Five hero derivatives total 264,772 bytes, 39% below their selected source files.
- The motion chunk is 28.72 kB gzip in the validated build, within the 35 kB route budget used for this phase.

## Failure and cleanup behavior

- CSS is the source of truth for final visibility.
- A blocked or failed motion chunk leaves heading, CTAs, navigation, and all products visible.
- `pagehide` invokes the route cleanup.
- Fine-pointer listeners are installed only after the entrance and removed during cleanup.
