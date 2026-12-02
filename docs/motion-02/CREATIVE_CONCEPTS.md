# Creative Concepts Evaluation

The concepts were evaluated after visually reviewing all 114 product cutouts and all available brand assets. The repository contains no company photography, video, vector illustration, or bundled font assets.

## Evaluation criteria

- Strength of available source assets.
- Distinctiveness without generic effects.
- Commercial credibility for a distributor.
- Ability to preserve verified wording and supplier attribution.
- Responsive and reduced-motion quality.
- Performance and maintainability in framework-free Vite.
- Reusability beyond the hero.

## Concept A — Product Choreography

### Idea

Build a premium product stage from individually animated packaging cutouts. Different silhouettes enter from controlled staging positions and settle into a final shelf-like composition around the headline.

### Asset support

**Very strong.** Every product file has transparency. Portrait pouches/bottles, horizontal cookie/chocolate packs, and balanced snack bags provide natural depth roles.

Best assets:

- Koolers Apple: vivid central anchor.
- Snapea Original: wide organic pouch and complementary green/blue color.
- Goody Root Beer: narrow vertical counterweight.
- Wookie Chocolate Chip: horizontal foreground shelf layer.
- Harry Dark Chocolate: low horizontal base accent.

### Motion language

- Individual translate, scale, and restrained rotation.
- Bottom-centered transform origins so products feel placed rather than floating.
- Stagger based on visual weight, not DOM order alone.
- Headline phrase masks and quick CTA resolution.
- Optional fine-pointer depth response after the entrance settles.

### Strengths

- Makes the best existing assets the subject.
- Immediately communicates catalog variety.
- Supports a distinctive signature sequence without invented operations.
- Static final composition remains valuable in reduced-motion/failure modes.

### Risks

- Too many products can look like a promotional flyer.
- Poor overlap can obscure packaging.
- High-resolution layers can increase LCP/transfer size.

### Score

**9/10.** Strongest foundation for Phase 02.

## Concept B — The Distribution Line

### Idea

Use a directional route as a graphic system connecting products, categories, and inquiry touchpoints across the website.

### Asset support

**Strong as a supporting system.** The Marketlink emblem already contains circular movement and an arrow, and transparent products can sit at route nodes. There is no existing SVG route artwork, so the route must be authored as simple inline SVG/CSS geometry.

### Motion language

- SVG path drawing.
- Labeled category nodes using verified catalog groupings.
- Product entrances timed to route progress.
- Future scroll-linked section connectors only where they clarify navigation/story.

### Strengths

- Extends the Phase 01 identity.
- Creates continuity across sections.
- Feels operational without requiring literal warehouse footage.
- Simple SVG is performant and accessible as decorative content.

### Risks

- A literal supplier→warehouse→store route could imply unverified processes.
- Abstract line work alone is weaker than the available product imagery.
- Excessive connectors could become decorative clutter.

### Score

**8/10 as a system; 6.5/10 as the only hero idea.** Best combined with Concept A.

## Concept C — Editorial Brand Experience

### Idea

Use large photography, sophisticated typographic layouts, mask reveals, and subtle parallax to communicate an established corporate distributor.

### Asset support

**Weak.** No real warehouse, team, delivery, retail, or merchandising photographs exist in the repository. The logo and product cutouts alone cannot credibly sustain a photography-led editorial concept.

### Motion language if assets become available

- Full-bleed photographic masks.
- Slow image scale and controlled parallax.
- Editorial copy transitions.
- Logo/photography alternation.

### Strengths

- Could add substantial trust with authentic company photography.
- Appropriate for About and operations sections later.

### Risks

- Forcing this direction now would require synthetic or external imagery.
- Reusing the raster logo as the main editorial image would feel repetitive.
- Generic stock imagery would weaken credibility.

### Score

**4/10 with current assets; potentially 8/10 after approved real photography is supplied.** Not selected for the Phase 02 hero.

## Decision matrix

| Criterion | Product Choreography | Distribution Line | Editorial Brand |
|---|---:|---:|---:|
| Existing asset strength | 5/5 | 4/5 | 2/5 |
| Distinctive hero potential | 5/5 | 4/5 | 3/5 |
| Business credibility | 4/5 | 5/5 | 3/5 currently |
| Responsive adaptability | 4/5 | 4/5 | 4/5 |
| Reduced-motion fallback | 5/5 | 5/5 | 5/5 |
| Performance control | 4/5 | 5/5 | 3/5 |
| Site-wide extensibility | 4/5 | 5/5 | 4/5 |

## Selected combination

Use **Product Choreography as the hero composition** and **The Distribution Line as the connective graphic system**. Hold the Editorial Brand Experience for later sections only after Marketlink provides authentic, approved photography.
