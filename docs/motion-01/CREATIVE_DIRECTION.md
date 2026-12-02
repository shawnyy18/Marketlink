# Creative Direction — The Distribution Line

## Direction in one sentence

Present Marketlink as the precise link between supplier, warehouse, retailer, and shelf through measured directional motion, structured typography, and real product imagery.

## Business objective

The motion system should make Marketlink feel established, operational, and easy to work with. It should help retail and wholesale buyers understand three things quickly:

1. Marketlink offers a broad, organized product selection.
2. Marketlink supports business buyers and reseller inquiries.
3. Marketlink is an independent distributor—not the manufacturer or owner of supplier brands.

Motion is supporting evidence, not the message itself. It must not imply unverified scale, delivery speed, exclusivity, geographic coverage, or supplier authorization.

## Creative concept

### The Distribution Line

A thin route line becomes the visual thread of the site. It can connect the hero, category groupings, business-buyer journey, and inquiry destination. The line behaves like a logistics route or warehouse path: direct, geometric, and purposeful.

Visual vocabulary:

- Horizontal and vertical routing lines.
- Small nodes, ticks, and directional markers.
- Product cutouts entering controlled staging zones.
- Rectangular masks that feel like loading bays or shelf bays.
- Numeric labels and catalog counts already verified by the product data.
- Calm depth from overlapping planes—not decorative floating blobs.
- Movement that starts, travels, settles, and stops.

## Tone

**Premium corporate and industrial** rather than luxury, playful snack advertising, or futuristic technology.

| Attribute | Expression |
|---|---|
| Precise | Grid alignment, clean routes, deliberate timing |
| Dependable | Stable final states, no jitter or endless loops |
| Product-led | Product packaging remains the strongest color and image content |
| Approachable | Clear copy, generous spacing, simple interactions |
| Operational | Process diagrams and routing cues grounded in real workflow |

## Visual system

### Color

Preserve the existing palette as the default:

- Deep green: operational anchors, major sections, navigation states.
- Mid green: active routes, progress lines, interaction feedback.
- Cream and white: editorial space and product presentation.
- Pale green: staging zones and secondary panels.
- Gold: rare focus or route-node accent; do not turn it into a gradient motif.

Supplier packaging supplies the brighter colors. Motion should reveal those colors rather than compete with them.

### Typography

Preserve the current large, editorial headline approach. For production consistency, Phase 02 should decide whether to license/serve an approved brand typeface or retain the system stack. Do not introduce a fashionable display font merely to make the site look “motion-designed.”

Motion behavior:

- Reveal headlines by meaningful phrase or line, not every letter.
- Keep body copy immediately readable or use a very short opacity transition.
- Never animate long paragraphs word by word.
- Do not split text in a way that damages accessibility, selection, or search indexing.

### Imagery

Use existing local product cutouts. Prioritize future real photography in this order:

1. Warehouse exterior/interior with approved signage.
2. Organized inventory or pallet/shelf scenes.
3. Team handling or checking stock.
4. Retail merchandising/product displays.
5. Delivery or handoff scenes, only if representative and approved.

Do not generate synthetic warehouse/team imagery and present it as Marketlink operations.

## Motion hierarchy

### Tier 1 — signature moments

Use only two or three on the home page:

- Hero entrance: route line draws; product group enters and settles; headline reveals.
- Distribution process: supplier → Marketlink → business buyer → shelf, using approved language.
- Wholesale CTA transition: route terminates at the inquiry action.

### Tier 2 — section storytelling

- Section-heading line reveals.
- Category tiles enter in grouped sequence.
- About imagery reveals through a rectangular mask.
- Credibility points follow the reader's scan order.

### Tier 3 — micro-interactions

- Button arrow travel.
- Navigation underline/progress state.
- Card image scale of approximately 1.02–1.04 on hover-capable devices.
- Filter state changes and dialog entrance.

Tier 3 should remain CSS-based where possible.

## Section direction

### Header

Keep the sticky navigation. Add only a short initial settle and a subtle route/progress indicator after scrolling. Avoid a constantly animating logo.

### Home hero

Preserve the headline, supporting text, CTAs, buyer list, and product collage structure. On load:

1. Eyebrow and route marker appear.
2. Headline reveals in two phrase groups.
3. Product packages enter from three nearby staging positions with restrained rotation.
4. CTAs and buyer list resolve.

The full sequence should complete quickly enough that the user can act immediately. The first paint must already contain the final layout and readable text.

### Fact strip

Reveal the three cells in route order. Counts may animate only from their actual values in `products.js`; “Retail + wholesale” should fade/slide without numerical treatment.

### Featured products

Use a viewport-enter stagger for the first visible row only. Product images reveal from a shelf-like mask. Do not repeatedly animate cards as the user scrolls back.

### Categories

Connect category cards with a simple line that advances as groups enter the viewport. The cards remain individually clickable throughout.

### Wholesale / process story

This becomes the main explanatory motion scene. The concept may depict:

`Established suppliers → Marketlink selection and inquiry → retail/reseller buyer → shelf`

The wording must be approved before implementation. Do not claim fulfillment stages, delivery guarantees, exclusive territories, inventory volume, or turnaround times that are not documented.

Use a short sticky scene on large screens only if testing shows it improves comprehension. On mobile, render the same information as a static vertical sequence with small one-time reveals.

### About

Prioritize approved real imagery. Use one mask reveal and a short route-line continuation. Keep the attribution paragraph static and legible.

### Why Marketlink

Reveal the four items in reading order with a shared baseline/route. Do not animate icons or counters unless they represent verified information.

### Contact

Keep fields static. Motion is limited to focus feedback, validation messages, and a brief route completion near the CTA. The form must be connected to a real endpoint before it is presented as an operational inquiry channel.

### Catalog

Use a short hero entrance. Filters and search stay immediate. Animate only the newly rendered batch of cards, with no scrubbed grid behavior and no per-card scroll triggers across the full catalog.

## Mobile direction

- Reduce hero travel distances and remove decorative parallax.
- Replace horizontal process travel with a vertical route.
- Avoid pinned sections on short or touch-first viewports unless independently validated.
- Keep the mobile menu transition below 220 ms and preserve immediate keyboard/touch control.
- Avoid entrance animation on every card in long one-column lists.
- Treat `390px` and below as a deliberate single-column experience, not a compressed desktop composition.

## Reduced-motion direction

When reduced motion is requested:

- Show all content in its final state on first paint.
- Replace draws, scrubs, parallax, mask travel, counters, and staggered entrances with either no transition or a brief opacity change.
- Disable pinned storytelling and preserve normal document flow.
- Keep focus, menu, filter, dialog, and validation state changes clear.

## What to avoid

- Smooth-scroll hijacking or altered wheel behavior.
- Full-page scroll snapping.
- Infinite product floating or spinning.
- Every-section pinning.
- Generic glowing gradients, glass cards, and animated noise backgrounds.
- Text that is invisible until JavaScript runs.
- Loading screens for a two-page catalog.
- Autoplay video without approved footage and a performance budget.
- Motion that implies claims the business has not confirmed.

## Creative acceptance criteria

The direction is ready for Phase 02 only when the client/team approves:

- “The Distribution Line” concept and tone.
- Which business process steps may be shown publicly.
- Final hero, About, wholesale, and credibility wording.
- Available real operational imagery and publication rights.
- Whether GSAP is an acceptable dependency.
- Motion intensity on desktop and mobile.
- A reduced-motion experience that preserves all content and actions.
