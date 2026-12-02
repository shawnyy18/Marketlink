# Section Motion Roadmap

This roadmap is a proposal, not Phase 02 implementation. It extends the selected visual language only where motion supports comprehension or conversion.

| Section | Existing assets | Composition | Motion / trigger / sequence | Desktop and mobile | Reduced-motion fallback | Business purpose | Performance |
|---|---|---|---|---|---|---|---|
| Featured products | Local product cutouts | Editorial row with one featured package per beat | On viewport entry, image-mask reveal followed by name and action; one sequence only | Desktop may use alternating lateral masks; mobile uses short vertical reveal | Final cards shown | Direct attention to priority selections | Use CSS/GSAP core; lazy images |
| Categories | Existing category-card products | Route nodes expand into category panels | User hover/focus changes line segment and product scale; no autoplay loop | Mobile uses tap/focus state without parallax | Static active/focus state | Clarify catalog organization | CSS transforms only |
| Wholesale | Product collage and existing copy | Distribution line connects buyer types to inquiry CTA | Draw connector once when heading and CTA enter viewport | Shorter line and no lateral travel on mobile | Connector fully drawn | Lead the eye to wholesale conversion | Consider ScrollTrigger only if this sequence is approved |
| About | Marketlink logo; approved photography is currently absent | Large editorial wordmark with future authentic warehouse/team image | Logo mask, then restrained image crop reveal | Mobile stacks logo above future photo | Static logo and photo | Build company credibility | Do not implement photography motion until approved assets exist |
| Why choose us | Existing typographic content | Four proof points aligned to one rule | Rule grows once; proof points reveal in reading order | Mobile uses a vertical rule | All proof points visible | Improve scan order without overstating claims | CSS or small GSAP sequence |
| Product catalog | Existing 114 cutouts | Stable grid, image remains primary | Filter result transition: short opacity/translate, focus retained; card hover/focus scales image slightly | Touch receives pressed/focus state | Immediate result replacement | Make a large catalog easier to navigate | CSS; avoid animating dozens of cards simultaneously |
| Product dialog | Existing selected product cutout | Product moves visually from card context to detail panel | Dialog content enters after native dialog opens; no shared-element dependency | Same simple scale on mobile | Instant dialog | Preserve orientation during inquiry flow | Transform/opacity only |
| Contact | Existing form and Marketlink mark | Route terminates at inquiry form | CTA click may highlight first required field; form status change uses subtle color/position cue | Identical and short | Instant focus/status | Connect story to conversion | No scroll hijack; no endpoint change |
| Footer | Marketlink wordmark | Quiet final route terminal | No entrance unless future page transitions justify it | Static on all sizes | Static | End with brand ownership clarity | Zero additional JS preferred |

## Recommended sequence

1. Validate the signature hero with stakeholders.
2. Add category and product-card interaction using CSS.
3. Prototype one wholesale connector using ScrollTrigger only if it adds clarity.
4. Request approved Marketlink team/warehouse photography before pursuing the editorial About concept.
5. Measure performance before adding any additional route-level motion dependency.
