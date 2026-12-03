# Product Experience Specification

## Selected concept

**The Connected Catalog** extends Choreographed Distribution from the hero into a five-product editorial sequence. The product itself remains the visual event; the route line, category label, and background shift provide continuity without inventing an operational process.

## Placement and business purpose

The sequence sits after Featured Products and before Categories. This order moves visitors from a quick commercial overview into a closer product inspection, then returns them to the practical catalog structure.

The section helps visitors understand that Marketlink carries products across multiple verified catalog categories. It makes no claim about delivery, inventory scale, exclusivity, authorization, or supplier operations.

## Products

| Step | Product | Category | Role in the composition |
|---:|---|---|---|
| 01 | Snapea Original Flavor | Snacks | Tall opening anchor with strong green/blue packaging |
| 02 | Koolers Apple | Beverages | Bright pouch transition and warm background state |
| 03 | Goody Root Beer | Beverages | Narrow vertical silhouette that changes the stage rhythm |
| 04 | Wookie Chocolate Chip 108g | Cookies & Wafers | Horizontal package that shifts the visual axis |
| 05 | Harry Dark Chocolate Bar | Chocolates | Dark horizontal final frame and clear visual finish |

All names and categories are read from `src/data/products.js`. The motion derivatives created in Phase 02 are reused; no product packaging was altered.

## Desktop composition

- A CSS-sticky product stage stays in view while five semantic text steps move in normal document flow.
- One ScrollTrigger timeline maps the bounded section scroll range to product transitions.
- Products exit left/up with restrained rotation and scale while the next product enters from the opposite direction.
- The route line advances, stage number/category update, and the background transitions to a packaging-compatible color.
- The scroll is native. No wheel interception, scroll snapping, or JavaScript pin spacer is used.

## Tablet and mobile composition

At 860px and below, the desktop story module is not requested. Each product is presented as a normal-flow editorial card containing its own image, category, brand, name, verified availability language, and catalog link. No sticky stage, scrub, or hover dependency is present.

## Reduced motion and failure state

When `prefers-reduced-motion: reduce` is active, no motion module is imported. If the story module fails to load, the same five static editorial cards remain visible. Meaningful product text and links are never owned by GSAP.

## Interaction acceptance criteria

- Five products remain present in semantic DOM order.
- Desktop scroll reaches all five visual states without trapping the visitor.
- Mobile displays all five product images in normal flow.
- Each step links to its verified catalog category.
- No horizontal overflow at 320, 390, 768, 1024, or 1440px.
- Reduced-motion and failed-module states show every product.
