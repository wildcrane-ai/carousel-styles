# Imagery & Visual Craft

Photography and quiet graphic curation provide the tactile counterweight to stark white typography. Never substitute hand-drawn SVG drawings for real photography, objects, architecture, or tactile textures.

## Asset Routes & Budget

- **Photographic & Material Plates**: Source authentic high-resolution photography or generate up to **3 text-free plates** per deck using an AI image generator (save them under `./assets/` beside the slide `.tsx` entries and pass plain relative paths like `src="./assets/plate-01.png"`—never ES-import `.png`/`.jpg` binaries in `.tsx`). Reuse clean plates or crop details thoughtfully across slides when helpful while keeping every slide visually distinct.
- **Abstract Graphic Diagrams Only**: Use clean SVG strictly for Swiss geometric diagrams (proportion grids, dot rhythm matrices, simple geometric balance shapes, architectural elevation linework) — never to fake wood grain, ceramics, tea ware, landscapes, or objects.
- **Zero Baked-In Text**: Every generated photographic plate must be strictly text-free (`no text, no typography, no labels, no logos, no watermarks`) so all typography lives cleanly in crisp bundled TSX fonts.

## Treatment & Framing

- **Museum Plate Slides (`0px` radius)**:
  - Clean, quiet, daylight studio or architectural photography on neutral pale gray (`#F3F2F0`), off-white, pale wood, concrete, or natural stone grounds.
  - Sharp `0px` corners with `6–8px` white gutters between multi-panel spreads. No drop shadows, no rounded corners, no heavy dark vignettes, no color tint overlays.
- **Gallery Bento Slides (`16px` radius)**:
  - **Enforce Strong Light/Dark Value Contrast**: A multi-tile Bento collage fails immediately if every tile sits on the same flat light-gray tone. Every 3–5 tile Bento grid must combine:
    1. **At least 1–2 photographic plates** (tactile objects, architectural craft, moody dark shadow or rich natural wood/stone).
    2. **At least 1 deep dark-ground contrast tile** (`#111111` or `#161616` matte charcoal photo or dark typographic/geometric specimen card with crisp white/crimson accents).
    3. **1–2 crisp light-ground typographic or diagram specimen tiles** (`#F3F2F0` or `#FAF8F5` with razor-sharp black/crimson specimen data, Kanji glyph study, or Swiss geometric graphic) so a 3-plate image budget stretches cleanly across rich, museum-worthy collages without feeling repetitive.
- **Color Harmony**: Desaturated natural warmth (raw hinoki cypress, unbleached linen, matte stoneware, slate, weathered stone) punctuated selectively by a single vermilion/crimson motif or deep sumi-ink black shadow.

## Reusable Plate Prompts

Adapt the bracketed subject to your deck's topic while preserving the lighting, surface calm, and text-free framing:

1. **Minimalist Studio Object Plate (Light Gallery Ground)**
   > `Overhead and three-quarter architectural studio photograph of [SUBJECT: e.g., interlocking raw cypress timber joinery / matte ceramic vessel / precision brass tool] resting on a seamless pale warm off-white surface (#F3F2F0), soft diffused Japanese gallery daylight, crisp natural shadows, ultra-minimalist editorial monograph photography, tactile natural grain, generous negative space, no text, no labels, no logos, no watermark.`

2. **High-Contrast Darkroom Material Study (For Bento Contrast & Drama)**
   > `Minimalist studio macro photograph of [SUBJECT: e.g., charred cedar grain / black basalt stone stack / cast-iron architectural hardware] set against a deep matte sumi-black background (#111111), raking side daylight revealing fine surface texture, serene Japanese gallery still life, museum catalog photography, crisp focus, no text, no watermark.`

3. **Architectural Space / Daylight Atmosphere Plate (Museum Spread)**
   > `Calm architectural documentary photograph of [SUBJECT: e.g., minimalist timber pavilion corridor / quiet concrete and cedar gallery room / misty stone courtyard] with strong geometric shadow lines from natural morning sunlight, muted natural palette of pale plaster, raw wood, and soft slate, composed on a strict rectilinear horizon, Kinfolk and Japanese architecture monograph aesthetic, no people, no text, no signage, no watermark.`
