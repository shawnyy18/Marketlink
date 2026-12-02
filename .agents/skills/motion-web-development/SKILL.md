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
