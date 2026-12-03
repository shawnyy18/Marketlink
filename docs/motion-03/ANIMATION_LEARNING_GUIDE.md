# Phase 03 Animation Learning Guide

## ScrollTrigger in plain language

GSAP builds a timeline describing how values change. ScrollTrigger connects that timeline's playhead to a measured section of the page. In this implementation, normal vertical scrolling supplies progress from 0 to 1; ScrollTrigger converts that progress into product, route, and color states.

## Trigger-based versus scrub-based motion

A trigger-based animation plays when a threshold is crossed—for example, “play once when this heading enters.” A scrub-based animation maps scroll progress continuously to timeline progress. The product story uses scrub because visitors need to control the transition between five related products. The catalog does not use scrub because filters are discrete interactions.

## Start and end positions

The story begins at `"top top+=84"`: the top of `.story-layout` reaches a point 84px below the viewport top. It ends at `"bottom bottom-=12%"`: the layout bottom reaches a point 12% above the viewport bottom. Everything between those two positions maps to the timeline.

If the experience feels too long, reduce the CSS `min-height` of each enhanced `.story-step`. If transitions begin too early or late, adjust `start` and `end`—not the user's scroll speed.

## What `scrub: 0.55` means

A Boolean `scrub: true` follows scrolling directly. A numeric scrub adds a short catch-up duration. Here, 0.55 seconds softens trackpad and wheel jumps while preserving control. Increasing it makes the motion smoother but less immediate; decreasing it makes the sequence more tightly coupled to scrolling.

## Why there is no JavaScript pin

ScrollTrigger can pin an element and insert spacing while a timeline runs. This implementation uses CSS `position: sticky` instead. The text track naturally creates the scroll distance, so no pin spacer or scroll trap is necessary. The result is easier to reason about and has a coherent fallback when JavaScript is absent.

## Labels and overlapping transitions

The timeline starts with `product-1`, then creates `product-2` through `product-5` inside a loop. At each numeric position, the previous product starts leaving slightly before the next enters. The route and background begin at nearly the same moment. This overlap produces a commercial cross-stage transition instead of a sequence of disconnected fades.

```js
timeline
  .addLabel(`product-${position + 1}`, position)
  .to(previous, { xPercent: -22, opacity: 0 }, position - 0.18)
  .fromTo(product, { xPercent: 24, opacity: 0 }, { xPercent: 0, opacity: 1 }, position - 0.1);
```

Actual implementation: `src/motion/story.js`, lines 69–103.

## Route drawing

The SVG path's total length is measured with `getTotalLength()`. `strokeDasharray` and `strokeDashoffset` are set to that length. Each product step reduces the offset by another 20%, progressively revealing the distribution line.

Actual implementation: `src/motion/story.js`, lines 30–38 and 97–101.

## Responsive behavior

There are two safeguards:

1. `main.js` does not import the story module below 861px.
2. `story.js` also wraps setup in `gsap.matchMedia()`.

The second safeguard ensures cleanup if the viewport changes after initial load. On smaller screens, CSS renders each product as a complete normal-flow article with no scrub or sticky stage.

## Catalog transitions

The catalog keeps data rendering separate from presentation. `renderCatalog()` first computes the accurate result set and updates the DOM. It then dispatches `catalog:updated`. The optional module animates only the first 12 new cards, or 8 for rapid search input. The Web Animations API is used because loading GSAP for a small discrete transition would add unnecessary route weight.

Focus is unaffected because filter buttons are outside the replaced grid. The result count uses `aria-live="polite"`, and animations never delay the DOM update.

Actual implementation: `src/main.js`, lines 528–564; `src/motion/catalog.js`, lines 7–37.

## Accessibility and failure tradeoffs

- Product copy and links exist before animation.
- Decorative stage duplicates are hidden from assistive technology.
- Reduced-motion sessions request no motion modules.
- Mobile requests no ScrollTrigger story chunk.
- A failed story import leaves five complete editorial product cards.
- Hover elevation has a `:focus-within` equivalent.
- No interaction requires animation completion.

## Cleanup and duplicate-trigger prevention

When the page lifecycle ends, the timeline and ScrollTrigger are killed, the GSAP media context is reverted, custom catalog listeners are removed, and active Web Animations are canceled. This matters if client-side navigation is added later: without cleanup, duplicate triggers and event handlers would accumulate.

## Interview explanation

“I used one dynamically imported ScrollTrigger timeline on desktop. CSS sticky positioning provides the staged layout, while semantic product articles provide native scroll length. The timeline scrubs product transforms, an SVG route, and background color across that bounded range. Mobile, reduced-motion, and failure states render the same five products in normal document flow. Catalog filtering stays synchronous and uses a tiny Web Animations enhancement capped to visible cards.”
