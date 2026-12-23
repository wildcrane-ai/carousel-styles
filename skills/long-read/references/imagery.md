# Imagery, Halftone Cutouts & Cartography

`long-read` is a **typography-first** print system where visual plates enter selectively as documentary proof, monochrome halftone cutouts, or minimal highlight maps. Never use hand-drawn SVG stand-ins for real photography, architecture, portraits, or geographic maps.

## Style Anchor

![long-read style board](../assets/style-board.webp)

## Visual Asset Routes

- **Pure typography on grained paper (primary)**: Op-ed essays, structured dossiers, breakdowns, comparisons, and dark closing quotes need zero imagery—paper surface shifts and typographic contrast carry the slide.
- **Documentary photography (covers, splits, dark-scrim closings)**: Use real or photorealistic 35mm documentary stills for `PhotoBackdrop` (full-bleed cover or closing manifesto) and `PhotoSplitPanel` (sharp `0px` top/bottom split).
- **Monochrome halftone cutouts (`HalftonePlate`)**: High-contrast black-and-white halftone dot or fine-engraving architectural, object, or subject cutouts isolated on pure `#FFFFFF` white. Rendered with `mix-blend-mode: multiply` so white disappears directly into the grained paper with zero frame or shadow.
- **Minimal monochrome highlight maps (`EditorialMapPlate`)**: Clean editorial geography on pure `#FFFFFF` white showing inactive regions in flat `#D9D9D7` light grey (thin white internal borders) and active regions in solid `#111110` black with tiny crisp white uppercase codes. Rendered via `mix-blend-mode: multiply` directly on grained paper—never crude hand-traced SVG blobs.
- **Optional diagonal paper watermark (`PaperPage watermarkSrc`)**: Simple high-contrast monochrome silhouette isolated on pure white, applied at `0.045–0.06` opacity with `mix-blend-mode: multiply` behind feature/dossier text.

## Treatment & Integration Rules

- **Zero boxes & zero shadows**: Every plate meets the paper cleanly (`0px` corners on photos; seamless multiply blend on halftone cutouts and maps).
- **Photo scrims & credits**: Always place `COLORS.photoScrim` over full-bleed `PhotoBackdrop` slides so white display copy stays legible without drop shadows. Use optional centered `topCredit` (`Photo: ...`) at the top edge.
- **Local relative paths**: Place generated or sourced plates beside your `.tsx` deck (e.g., `./media/cover.jpg`, `./media/halftone-building.png`, `./media/region-map.png`) and reference them with relative `<img src="./media/..." />` paths.

## Avoid List

- **No hand-drawn SVG stand-ins**: Never fake buildings, portraits, documentary scenes, or real-world maps with inline SVG primitives. Generate clean raster plates or use real photography / data-driven cartography.
- **No decorative cartoons or colored UI chrome**: No flat mascots, emojis, glossy 3D renders, colored info-cards, or rounded pills.
- **No baked-in headlines or watermarks**: Keep generated plates strictly text-free (except minimal 2-letter geographic codes on highlight maps when needed); render all headlines, captions, and credits in TSX.

## Reusable Plate Prompts

- **Documentary photograph (cover / split / dark-scrim closing)**:
  > Candid 35mm documentary editorial photograph of [SUBJECT AND ENVIRONMENT], natural overcast or moody late-afternoon light, slightly desaturated realistic tones with deep shadow detail, subtle authentic film grain, eye-level photojournalism framing with calm uncluttered mid-frame negative space for white editorial typography, zero text, zero logos, zero watermarks.

- **Monochrome halftone cutout (`HalftonePlate`)**:
  > High-contrast black-and-white newspaper halftone dot engraving cutout of [ARCHITECTURAL LANDMARK OR OBJECT], crisp newsprint stipple and halftone screen shading in pure black ink isolated completely on a flat pure #FFFFFF white background, clean edges fading softly at the base, zero frame, zero border, zero drop shadow, zero text, zero color.

- **Minimal monochrome highlight map (`EditorialMapPlate`)**:
  > Flat minimal print-newspaper editorial silhouette map of [REGION OR COUNTRY] isolated on a pure #FFFFFF white background, inactive territories in uniform flat light grey (#D9D9D7) separated by crisp thin white borders, selected target territories [LIST REGIONS] filled in solid pure black (#111110), ultra-clean cartographic outline accuracy, zero oceans or gridlines, zero gradients, zero shadows, zero title or legend text.
