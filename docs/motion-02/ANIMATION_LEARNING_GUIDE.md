# Animation Learning Guide

This guide explains the code that powers the signature hero so it can be modified without treating GSAP as a black box.

## 1. Progressive enhancement

`src/main.js` dynamically imports motion only on the home route and only when reduced motion is not requested. This keeps the base page readable before JavaScript, after a loading failure, and for reduced-motion users. The rejected-import handler reports a warning but does not hide the static composition.

## 2. Shared motion language

`src/motion/tokens.js` centralizes four durations, three easing curves, and three stagger intervals. Change these values first when adjusting the overall pace:

- `power4.out` gives product entrances a confident fast-start/soft-finish curve.
- `power3.out` creates the quieter pointer reset.
- `power2.inOut` gives the route draw a controlled middle acceleration.

## 3. Timeline and labels

`src/motion/hero.js` creates one GSAP timeline and one named `frame` label. Each tween is positioned relative to that label, so events overlap intentionally instead of waiting one after another.

For example, the panel begins at `frame`, the title at `frame+=0.06`, copy at `frame+=0.18`, and the route at `frame+=0.22`. This overlap is what makes the hero feel like one composition assembling rather than a list of elements appearing.

## 4. Tweens and `fromTo`

Every entrance uses `fromTo(start, end)` because the resting state must remain the CSS default. The start values are temporary:

- Panel: collapsed polygon to the final clipped panel.
- Title: `yPercent: 112` to `0` inside an overflow mask.
- Copy: small vertical offset to zero.
- Products: custom offset/rotation/scale to their CSS positions.
- Nodes and seal: scale and opacity into their resting state.

This arrangement also makes the static version accurate: CSS never depends on a class being added to reveal content.

## 5. Stagger

Stagger offsets prevent simultaneous movement. Title lines use a 0.075-second stagger; supporting copy uses the shared copy stagger; products are inserted in a loop with `index × product stagger`; category nodes use the node stagger. Small offsets preserve a single beat while still making layers legible.

## 6. SVG route drawing

The live route path calls `getTotalLength()`. That length is assigned to `strokeDasharray` and `strokeDashoffset`; animating the offset from the full length to zero reveals the path. A low-contrast ghost path remains behind it, so the graphic still has structure before and after the animation.

## 7. Product origins and transform origins

Desktop and mobile origins are separate objects near the top of `hero.js`. Each product has a specific x/y offset, angle, and scale. The shared `transformOrigin: "50% 92%"` makes packages rotate from near their base rather than spinning around the center, giving them physical weight.

To revise one entrance, edit only that product's object. Keep travel shorter on mobile.

## 8. Responsive animation

`gsap.matchMedia()` selects the desktop or mobile origins and reports whether a fine pointer is present. The same narrative runs at both sizes, but composition-specific distances keep the mobile experience deliberate. When a media query changes, GSAP reverts the old context before building the new one.

## 9. Pointer depth

After the entrance completes, desktop fine-pointer devices receive subtle parallax. Each product has a small signed depth value. Pointer position is normalized from `-0.5` to `0.5`, multiplied by that depth, and animated with overwrite enabled. It is enhancement only: touch and keyboard interactions do not depend on it.

## 10. Reduced motion and failure behavior

Reduced-motion users never download or initialize the GSAP chunk. CSS shows the complete hero immediately. The automated motion test also blocks the entire motion module path and confirms the heading, CTA, and product composition remain visible.

## 11. Cleanup

The timeline context returns a teardown that reverts the timeline and removes pointer listeners. The route-level initializer aggregates cleanup functions. `pagehide` invokes the final cleanup once. This prevents stale listeners if the page is restored or the architecture later gains client-side navigation.

## 12. Safe modification checklist

1. Keep the final layout and visibility in CSS.
2. Prefer transforms and opacity for moving layers.
3. Keep the first meaningful copy readable immediately.
4. Test 320, 768, 1024, and 1440-pixel widths.
5. Test `prefers-reduced-motion: reduce` and a blocked motion chunk.
6. Run `npm run build`, `npm run qa`, and `npm run qa:motion`.
7. Inspect the final frame; passing code checks do not guarantee a strong composition.

## Key source references

- Hero HTML: `src/main.js`, lines 184–235.
- Dynamic motion boot: `src/main.js`, lines 515–522.
- Responsive origins and pointer depth: `src/motion/hero.js`, lines 4–51.
- Timeline construction and product loop: `src/motion/hero.js`, lines 53–173.
- Timing system: `src/motion/tokens.js`, lines 1–18.
- Cleanup aggregation: `src/motion/index.js`, lines 1–9.
