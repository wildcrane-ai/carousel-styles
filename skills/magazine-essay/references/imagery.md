# Imagery

Illustrations carry the intellectual atmosphere of a print journal. They are **editorial art plates**—not product screenshots, stock photo mosaics, or flat SaaS icons.

## Compatible Art Mediums

Pick **one consistent art direction per carousel** so every illustrated slide belongs to the same issue:

1. **Vintage Engraving Mixed-Media Collage** *(versatile default)*: 19th-century woodcut, copperplate etching, or natural-history engraving fragments on hand-torn warm off-white paper, accented by **one** flat muted/warm geometric paper cutout (e.g., coral rectangle `#F2625E`, forest dot `#446240`, ochre strip) and **one** loose organic charcoal/oil-pastel line scribble.
2. **Scientific / Botanical Diagram Collage**: Fine hairline botanical, anatomical, or cartographic line engravings combined with stippled/dithered halftone regions, circular loupe magnifications, and soft pastel flat washes (sage, pale rose, muted lavender) floating directly on warm paper.
3. **Grainy Monochrome Surrealist Spot Art**: High-grain matte charcoal (`#0E0E0F`) surrealist conceptual scenes (architectural cells, silhouettes, luminous apertures, minimal metaphors) with high-contrast tonal bloom and at most one tiny chromatic accent on the pivotal slide.

## Surface Integration Rules

- **Text-free plates**: Every generated or sourced plate must contain zero legible words, captions, logos, or watermarks.
- **No container chrome**: Never wrap illustrations in rounded rectangles, thin grey frames, polaroid borders, or drop shadows.
- **Seamless ground matching**:
  - For **warm-paper vignettes and organic bleeds**, generate artwork on a **pure white (`#FFFFFF`) background** (not `#F4EFEB`!) and composite with `mix-blend-mode: multiply`—pure white multiplies transparently (`1.0 × paper = paper`) with zero darkening rectangle. If compositing an off-white archival scan, pass `brightenPaper` on `VignettePlate` or `OrganicPlate` (`brightness(1.06) contrast(1.05)`) to lift its background to pure white before multiplying.
  - **Confident plate framing**: Instruct the subject collage to fill **75–85%** of the image frame (not a tiny floating stamp with huge empty borders) so covers and numbered-card vignettes carry bold magazine presence.
  - For **dark horizontal splits and dark covers**, generate full-bleed matte charcoal-black (`#0E0E0F`) artwork and butt it cleanly against `#000000` or `#F4EFEB` with a sharp `0px` horizontal seam.
  - For **color-block covers**, generate on the exact cover surface color or on pure white with torn-edge paper scraps + bold geometric shapes that bleed across `75–90%` of the upper stage width, leaving the lower 35–38% uncluttered for pure black typography.
- **Panoramic swipe continuity (optional)**: A wide `16:9` or `3:2` editorial plate may span two adjacent slides (left half bleeding off right edge of slide N, right half entering from left edge of slide N+1) using `OrganicPlate` crop alignment.
- **No SVG stand-ins**: Never fake engravings, collages, architecture, figures, or scientific plates with hand-drawn inline SVG paths. Always use real archival public-domain plates or generated raster artwork (AI image generation).

## Reusable Image Prompt Blueprints

When generating matching plates with an AI image generator, reuse a clean plate from `examples/` (when bundled) as a visual reference for series cohesion:

- **Mixed-Media Engraving Collage (Vignette on Warm Paper)**:
  `Editorial magazine mixed-media collage illustration on a flat pure white background (#FFFFFF), featuring a large bold vintage 19th-century copperplate engraving of <SUBJECT> on a hand-torn warm off-white paper scrap filling 80% of the frame, overlaid with one minimal flat geometric coral-red (#E85D54) paper shape and one delicate loose black charcoal pencil line scribble sweeping beyond the torn edge. Crisp archival print grain, museum-grade intellectual magazine art direction, strictly no text, no letters, no numbers, no frame, no drop shadow.`
- **Dark Grainy Conceptual Split Plate (`4:3` or `16:9`)**:
  `Minimalist surrealist editorial magazine illustration on deep matte charcoal-black (#0E0E0F) background with rich fine 35mm film grain, depicting <CONCEPTUAL METAPHOR> in soft glowing warm-white monochrome light and crisp dark silhouettes, quiet atmospheric chiaroscuro, high-contrast literary magazine cover aesthetic, strictly no text, no typography, no border.`
- **Botanical / Diagram Collage Plate**:
  `Fine editorial print collage on a flat pure white background (#FFFFFF) combining delicate black ink 19th-century scientific engraving of <SUBJECT> filling 80% of the frame, subtle stippled halftone dots, one circular magnified detail window, and restrained flat muted sage-green and dusty-rose paper patches. Crisp printmaking texture, no drop shadow, strictly no text, no labels, no numbers.`
