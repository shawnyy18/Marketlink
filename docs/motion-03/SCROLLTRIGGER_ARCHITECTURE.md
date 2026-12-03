# ScrollTrigger Architecture

## Loading boundary

`src/main.js` checks reduced-motion preference before loading any motion module. The story module is imported only on the home route at a viewport width of at least 861px. Mobile and reduced-motion sessions therefore do not request ScrollTrigger.

```text
home route, motion allowed
├─ motion/index.js → existing hero
└─ width ≥ 861px
   └─ motion/story.js → GSAP + ScrollTrigger

products route, motion allowed
└─ motion/catalog.js → Web Animations API (no GSAP)
```

Source: `src/main.js`, lines 572–594.

## Static-first DOM

The story markup contains five complete articles in product order. Each includes an actual product image, readable product identity, verified availability language, and category link. The animated stage is a decorative duplicate marked `aria-hidden="true"`.

Source: `src/main.js`, lines 148–190.

## Sticky stage, not ScrollTrigger pinning

Desktop enhancement applies `position: sticky` to the stage. The right-hand articles remain ordinary document content and provide the scroll range. ScrollTrigger observes this range but does not pin, add spacing, or alter wheel/touch input.

Source: `src/styles.css`, lines 902–950.

## Trigger boundaries

The timeline uses the story layout as its trigger:

```js
scrollTrigger: {
  trigger: layout,
  start: "top top+=84",
  end: "bottom bottom-=12%",
  scrub: 0.55,
  invalidateOnRefresh: true,
}
```

- `start` begins when the layout top reaches 84px below the viewport top, clearing the sticky header.
- `end` completes when the layout bottom reaches a point 12% above the viewport bottom.
- `scrub: 0.55` gives the playhead 0.55 seconds to settle toward scroll position, reducing jitter without disconnecting it from the user.
- `invalidateOnRefresh` recalculates positions after layout or viewport changes.

Source: `src/motion/story.js`, lines 50–62.

## Timeline model

The timeline contains five named labels: `product-1` through `product-5`. Each transition overlaps four changes:

1. Previous product exits left/up with small negative rotation and scale.
2. Next product enters from right/down with small positive rotation and scale.
3. SVG route dash offset advances by one fifth.
4. Stage background changes to the next product theme.

The stage number, category label, and active text state update from normalized ScrollTrigger progress. All meaningful product text remains static HTML.

Source: `src/motion/story.js`, lines 64–103.

## Cleanup

The match-media callback kills the ScrollTrigger, reverts the timeline, removes active classes, clears inline presentation properties, and removes the enhanced-layout attribute. The outer cleanup reverts the GSAP media context. The page-level `pagehide` handler invokes all registered cleanups once.

Source: `src/motion/story.js`, lines 105–120; `src/main.js`, line 594.

## Catalog architecture

Catalog rendering remains synchronous and authoritative in `main.js`. After each render it dispatches `catalog:updated` with the cause and visible count. The optional catalog module listens for that event and animates at most 12 cards—or 8 during search—using the Web Animations API. Replaced or interrupted batches cancel previous animations. Filtering does not wait for animation and keyboard focus remains on the filter control.

Source: `src/main.js`, lines 528–564; `src/motion/catalog.js`, lines 1–38.
