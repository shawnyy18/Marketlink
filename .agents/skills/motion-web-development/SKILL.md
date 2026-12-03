---
name: motion-web-development
description: Audit, design, implement, and validate purposeful motion for production websites, including GSAP/ScrollTrigger or CSS animation, responsive behavior, accessibility, SEO, performance, and deployment readiness. Use for motion-site audits, creative direction, animation implementation, or review; do not use for unrelated static styling changes.
---

# Motion Web Development

Build motion around a business purpose: establish hierarchy, explain a process, orient the visitor, or confirm an interaction. Preserve factual content, brand identity, navigation, forms, URLs, and indexable content unless the user explicitly authorizes broader changes.

## Start with evidence

- Inspect the actual framework, rendering model, dependencies, routes, responsive rules, assets, Git state, deployment configuration, and existing motion before choosing a stack.
- Compare the repository with production when access is available. Label repository observations, lab measurements, field data, and assumptions separately.
- Record a visual and technical baseline before implementation. Do not attribute improvements to motion without testing them.

## Choose the smallest suitable motion stack

- Prefer CSS for hover, focus, menu, opacity, and simple transform transitions.
- Use the Web Animations API when a small imperative sequence does not justify a dependency.
- Use GSAP core for coordinated timelines and ScrollTrigger only for genuine scroll-linked storytelling, pinning, or scrubbed sequences.
- Keep libraries optional until the proposed behavior has been approved. Avoid parallel animation systems for the same elements.

## Architecture invariants

- Scope animation setup by page or component and return cleanup functions. Kill timelines, triggers, observers, and listeners on teardown.
- Animate `transform`, `opacity`, and SVG drawing properties where possible. Avoid layout-dependent properties in continuous motion.
- Establish final layout in HTML/CSS first. Motion must not be required to reveal, read, navigate, or submit content.
- Register animation plugins once, create timelines with named labels, and keep selectors local to the owning component.
- Use responsive contexts or media queries so mobile behavior is deliberately simplified rather than merely scaled down.
- Reserve space for images and pinned scenes. Do not introduce cumulative layout shift or hide the LCP element before it can paint.

## Accessibility and input behavior

- Treat `prefers-reduced-motion: reduce` as a distinct experience: remove scrubbing, parallax, long travel, repeated loops, and nonessential entrances; preserve instant state changes and focus feedback.
- Keep focus order, accessible names, keyboard controls, dialogs, and scroll position predictable.
- Provide touch alternatives for hover-only interactions. Never hijack wheel, touch, or browser history behavior.
- Avoid rapid flashing, autoplay audio, and motion that blocks reading.

## SEO and performance gates

- Keep primary copy, headings, links, product information, metadata, canonicals, structured data, robots directives, and sitemap output independent of animation execution.
- Budget by route. Lazy-load noncritical motion code and media; do not add video or high-resolution imagery without an explicit loading strategy.
- Test clean builds, console output, broken assets, overflow, keyboard navigation, reduced motion, representative mobile/desktop layouts, and failure with animation JavaScript disabled.
- Report Lighthouse lab data separately from CrUX or other real-user field data. If neither is available, say so.

## Review and handoff

For each animation, document its target, business purpose, trigger, properties, timing/easing, desktop and mobile behavior, reduced-motion fallback, performance considerations, and acceptance criteria. Validate the implementation in a real browser, then refine this skill only when testing reveals a reusable lesson—not for one-off aesthetic preferences.

## Validated repository patterns

The following patterns were implemented and browser-tested in Marketlink Phase 02:

- Keep the complete final composition in HTML/CSS, then dynamically import the route-specific GSAP module. A failed or blocked motion chunk must leave headings, CTAs, and imagery visible.
- Check `prefers-reduced-motion` before importing nonessential motion code. This provides an instant final state and avoids downloading the animation dependency for reduced-motion sessions.
- Use one `gsap.matchMedia()` context for responsive timelines and return one component cleanup that reverts timelines and removes any listeners installed after completion.
- For SVG route drawing, calculate `getTotalLength()` and animate `strokeDashoffset`; retain a quiet static path underneath so the graphic is meaningful without motion.
- Give independently staged product cutouts per-asset origins and a bottom-weighted transform origin. Keep mobile travel shorter and composition-specific rather than scaling desktop coordinates.
- Add pointer-depth only after the entrance completes and only for `(hover: hover) and (pointer: fine)`. It must not carry interaction meaning.
- Validate both a reduced-motion session and an intentionally blocked motion-module request in browser automation. In both cases, assert visible content and usable conversion actions.
- For a short scroll story, prefer a CSS-sticky stage plus normal-flow semantic steps when it provides the intended focus. Let one bounded ScrollTrigger timeline observe that range; avoid JavaScript pinning when sticky positioning removes the need for pin spacers.
- Gate desktop-only ScrollTrigger imports by viewport and reduced-motion preference, then repeat the media condition inside `gsap.matchMedia()` so resize cleanup remains correct. Verify that mobile and reduced-motion sessions never request the story chunk.
- Keep animated stage imagery decorative and duplicate the meaningful product presentation in static semantic markup. A failed story import must return to the complete normal-flow sequence, not an incomplete stage.
- Keep catalog state changes synchronous and presentation optional. Dispatch a small post-render event, cap animation to the visible batch, cancel interrupted animations, and preserve focus on controls outside the replaced grid.
- Use the Web Animations API instead of loading GSAP on a route when the interaction is a small discrete batch transition. Confirm the route-level bundle split in the production build.
