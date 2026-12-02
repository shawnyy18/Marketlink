# Motion Specification

**Status:** Proposed for review; not implemented  
**Creative direction:** The Distribution Line  
**Default principle:** Final content and layout exist before motion; animation enhances rather than reveals essential functionality.

## Shared motion tokens

These are proposed starting values, not final values. Validate them on representative hardware.

| Token | Proposed value | Use |
|---|---:|---|
| `fast` | 160–220 ms | Hover, focus, menu feedback |
| `base` | 420–600 ms | Section and card entrance |
| `hero` | 700–1,050 ms | Coordinated hero elements |
| `stagger-tight` | 45–70 ms | Small related groups |
| `stagger-loose` | 90–130 ms | Process or narrative steps |
| `ease-out` | `power3.out` or CSS cubic-bezier equivalent | Entrances |
| `ease-standard` | `power2.inOut` or CSS cubic-bezier equivalent | State changes |
| `route-ease` | `none` for genuinely scroll-linked path progress | Route drawing only |

Continuous animation should normally be avoided. Entrance effects play once unless a functional state changes.

## M01 — Header settle and navigation state

- **Target:** `.site-header`, brand, primary navigation, active underline.
- **Business purpose:** Establish a polished first impression and keep orientation clear.
- **Trigger:** Initial page ready; scroll state continues to use the existing threshold.
- **Properties:** Header opacity/`translateY` from a maximum of `-12px`; navigation items opacity; underline `scaleX`.
- **Timing/easing:** 350–500 ms, `power2.out`; item stagger no more than 45 ms.
- **Desktop:** Short settle; optional active-section indicator on home anchors.
- **Mobile:** No item stagger until menu is opened; menu transition remains under 220 ms.
- **Reduced motion:** No entrance travel; immediate final state.
- **Performance:** CSS is sufficient; do not create a ScrollTrigger for the existing `scrollY > 12` state.
- **Acceptance criteria:** Header is interactive immediately; no content shift; Escape closes mobile navigation and focus returns to the toggle; no duplicate scroll listeners.

## M02 — Hero typography entrance

- **Target:** Home eyebrow, H1 phrase groups, lead, CTAs, buyer list.
- **Business purpose:** Clarify the value proposition in a deliberate reading order.
- **Trigger:** First meaningful render after fonts/layout are stable; no loading screen.
- **Properties:** Opacity and `translateY` of 12–24px; optional phrase mask using an overflow wrapper that does not alter accessible text.
- **Timing/easing:** H1 650–850 ms `power3.out`; supporting elements 420–550 ms; total sequence ≤ 1.25 seconds.
- **Desktop:** Reveal two meaningful headline phrases, then supporting copy/actions.
- **Mobile:** Shorter travel (8–14px) and total sequence ≤ 850 ms.
- **Reduced motion:** All text visible immediately; optional ≤ 120 ms opacity only.
- **Performance:** Do not split into per-character DOM nodes. Keep H1 in initial HTML after rendering architecture is addressed.
- **Acceptance criteria:** H1 is readable without animation JavaScript; CTA can be activated before sequence completion; no flash of invisible text; no CLS.

## M03 — Hero product staging

- **Target:** Three existing hero product figures and route/background geometry.
- **Business purpose:** Make product variety feel curated and shelf-ready.
- **Trigger:** Same timeline as M02, after headline begins.
- **Properties:** `translate3d`, rotation within ±5°, scale 0.96–1, opacity; SVG route `stroke-dashoffset` if introduced.
- **Timing/easing:** Products 700–1,000 ms `power3.out`; 90–120 ms stagger; route 800–1,100 ms.
- **Desktop:** Products enter from nearby staging positions and settle into the existing composition; optional pointer parallax limited to 3–6px and only on fine pointers.
- **Mobile:** No pointer parallax; travel ≤ 20px; preserve current overlap and caption.
- **Reduced motion:** Static final composition; route visible without drawing.
- **Performance:** Animate compositor-friendly properties only. Do not promote every product image indefinitely. Preserve explicit image dimensions and current priority hints.
- **Acceptance criteria:** Hero LCP does not regress beyond the agreed Phase 02 budget; products do not overlap copy or CTAs at 320–1440px; layout remains usable if GSAP fails.

## M04 — Fact strip route reveal

- **Target:** Three `.fact-strip` cells.
- **Business purpose:** Reinforce catalog breadth and supported buyer types using verified data.
- **Trigger:** First entry into viewport, once.
- **Properties:** Route line `scaleX` or SVG draw; cell opacity/`translateY`; optional count tween for 114 and 6 only.
- **Timing/easing:** 400–600 ms; 80 ms stagger; counters ≤ 700 ms.
- **Desktop:** Left-to-right order.
- **Mobile:** Top-to-bottom order; no count rolling if it slows comprehension.
- **Reduced motion:** Static final values; no counting.
- **Performance:** Values must be sourced from `products.length` and `categories.length`; never hard-code or invent new statistics.
- **Acceptance criteria:** Screen readers receive final values, not intermediate numbers; animation runs once; strip remains legible if scripting is unavailable.

## M05 — Featured product shelf reveal

- **Target:** Featured section heading and first visible product-card rows.
- **Business purpose:** Direct attention to representative products without making the grid feel chaotic.
- **Trigger:** Section enters approximately 75–85% of viewport; once per card instance.
- **Properties:** Card opacity/`translateY` 12–20px; image clip/mask from bottom; very small image scale settle.
- **Timing/easing:** 450–650 ms `power3.out`; stagger 55–75 ms, capped by row.
- **Desktop:** Animate by row, not all eight cards in one long sequence.
- **Mobile:** Animate first two visible cards only; subsequent cards render statically or with a short shared fade.
- **Reduced motion:** Static cards.
- **Performance:** One observer/trigger for the group. Avoid one long-lived ScrollTrigger per product card.
- **Acceptance criteria:** Cards are clickable before/through animation; no repeated entrance when scrolling back; product images remain sharp and correctly contained.

## M06 — Category route

- **Target:** Category heading, six category cards, optional SVG route linking the groups.
- **Business purpose:** Communicate that Marketlink organizes a broad catalog into a navigable system.
- **Trigger:** Category section enters viewport; route progress may track the section within a short range.
- **Properties:** SVG path draw, node opacity/scale, card opacity/`translateY`.
- **Timing/easing:** Card reveals 500–650 ms; route may use a bounded scrub of approximately 0.3–0.6 seconds.
- **Desktop:** Two-column route with nodes aligned to category groups.
- **Mobile:** Static vertical line or no route; cards reveal in small groups without scrubbing.
- **Reduced motion:** Route and nodes shown in final state; no travel.
- **Performance:** SVG path must be simple. Recalculate geometry only on responsive refresh, not each scroll frame.
- **Acceptance criteria:** Every category link remains independently focusable and clickable; route never obscures product imagery or text; layout is unchanged when route is removed.

## M07 — Distribution process story

- **Target:** Wholesale section, replacing or extending the current buyer panel only after content approval.
- **Business purpose:** Explain Marketlink's role between established suppliers and business buyers.
- **Trigger:** Section viewport entry; optional bounded sticky scene on large screens.
- **Properties:** SVG route progress, node state, short label transitions, product crate/shelf transforms.
- **Timing/easing:** Step transitions 450–700 ms `power2.inOut`; if scrubbed, each step receives a clear dwell region.
- **Desktop:** Maximum one pinned viewport-height scene, with a clear normal-flow entry and exit. Pinning is optional and must survive usability testing.
- **Mobile:** No pinning by default. Use a vertical static sequence with one-time node reveals.
- **Reduced motion:** Static ordered process with all labels visible.
- **Performance:** Use one timeline/ScrollTrigger and one SVG. Avoid canvas/WebGL. Pin spacing must not create jumps.
- **Acceptance criteria:** Only client-approved stages/claims appear; keyboard users can read the process in DOM order; refresh at any scroll position produces the correct state; removing animation leaves a coherent process section.

## M08 — About image mask

- **Target:** About visual and short heading group.
- **Business purpose:** Build trust through real operational evidence and brand attribution.
- **Trigger:** First viewport entry.
- **Properties:** Rectangular `clip-path`/overflow mask, image scale 1.03→1, route-line continuation.
- **Timing/easing:** 650–850 ms `power3.out`; text 400–550 ms.
- **Desktop:** Horizontal mask reveal.
- **Mobile:** Vertical or simple opacity reveal; no parallax.
- **Reduced motion:** Final image and copy shown immediately.
- **Performance:** Prefer approved responsive image formats/sizes. Do not add synthetic or unapproved photography.
- **Acceptance criteria:** Image rights and subject permissions are documented; alt text reflects actual content; text is never covered; section works with current logo panel until photography is approved.

## M09 — Credibility sequence

- **Target:** Four “Why Marketlink” articles.
- **Business purpose:** Guide scanning through realistic buying reasons.
- **Trigger:** Grid enters viewport, once.
- **Properties:** Shared line `scaleX`; article opacity/`translateY` up to 12px; numeric label color state.
- **Timing/easing:** 420–560 ms; 70–100 ms stagger.
- **Desktop:** Left-to-right order.
- **Mobile:** Top-to-bottom with reduced stagger.
- **Reduced motion:** Static.
- **Performance:** CSS/IntersectionObserver is sufficient; GSAP is optional.
- **Acceptance criteria:** Sequence follows DOM reading order; no unapproved trust claims; items remain visible after completion.

## M10 — Inquiry route completion and form feedback

- **Target:** Contact heading, guidance, CTA/button, status and validation states.
- **Business purpose:** Signal a clear destination and confirm user actions without distracting from completion.
- **Trigger:** Section entry for decorative route; focus, validation, and successful submission for functional feedback.
- **Properties:** Route draw; focus border/color; status opacity; submit arrow movement.
- **Timing/easing:** Decorative reveal 400–600 ms; functional feedback 120–220 ms.
- **Desktop:** Route may terminate near the form boundary.
- **Mobile:** Minimal route; no field entrance animation.
- **Reduced motion:** No decorative draw; instant validation and status visibility.
- **Performance:** Keep form logic independent from animation. Do not block submit on a timeline.
- **Acceptance criteria:** A real endpoint, error state, success state, consent language, and privacy handling are defined before production activation; status uses an appropriate live region; focus moves only when helpful.

## M11 — Catalog batch entrance

- **Target:** Cards added by initial render, filter/search changes, or “Load more.”
- **Business purpose:** Make content changes understandable without animating the entire catalog.
- **Trigger:** After a new batch is inserted.
- **Properties:** Opacity and `translateY` 8–12px for only newly created cards.
- **Timing/easing:** 280–420 ms; 25–40 ms stagger capped at the first visible row.
- **Desktop:** Animate the first newly visible row.
- **Mobile:** Shared fade or no animation for search-as-you-type; do not animate every keystroke result.
- **Reduced motion:** Immediate render.
- **Performance:** No persistent trigger per card. Cancel/replace pending animations during rapid search input.
- **Acceptance criteria:** Filter results update immediately; focus stays in search/filter controls; live result count remains accurate; no duplicate animations or stale cards.

## M12 — Product dialog entrance

- **Target:** Native product `dialog` and content panel.
- **Business purpose:** Make the product-to-inquiry transition feel intentional while retaining native accessibility.
- **Trigger:** `showModal()` and close action.
- **Properties:** Backdrop opacity; panel opacity/scale 0.98→1.
- **Timing/easing:** Open 180–240 ms; close ≤ 160 ms.
- **Desktop/mobile:** Same behavior, with mobile content kept within viewport and scrollable.
- **Reduced motion:** Instant open/close.
- **Performance:** Prefer CSS transitions; do not replace native dialog semantics or focus management.
- **Acceptance criteria:** Escape and close button work; focus is trapped/restored by the native dialog; backdrop click remains functional; inquiry selection still populates the form.

## Global implementation acceptance criteria

1. Primary content, links, headings, and form controls are present and usable without animation execution.
2. No animation causes horizontal overflow, layout shift, inaccessible focus, or scroll trapping.
3. Reduced-motion mode removes scroll-linked and spatially large motion.
4. Desktop, tablet, and mobile behaviors are explicitly tested—not inferred from desktop.
5. Animation setup is idempotent and cleanup removes timelines, triggers, observers, and listeners.
6. No console warnings/errors, orphaned markers, or hydration/render timing errors are introduced.
7. The JavaScript and media budgets agreed in Phase 02 are met.
8. Existing catalog, filters, dialog, navigation, and inquiry behavior continue to pass browser tests.
9. SEO content remains in initial HTML or a documented rendering strategy is implemented before launch.
10. Every business statement and process step has an identified approval source.
