# Imagery & Archival Plates

## Role of Visuals

Visuals are **museum-grade archival plates** — rich antique copperplate engravings, Renaissance woodcuts, and tonal documentary or editorial prints that anchor the cover, mark a chapter turn, or balance a structured breakdown without competing with the EB Garamond prose.

- Use plates on **30–45% of slides** at most; keep the remaining slides pure typography.
- Never place text overlays on top of a plate (titles and captions sit cleanly in the black space outside the frame).
- **Strict craft rule — NO hand-coded SVG wireframes**: Never draw architectural, botanical, figurative, or technical illustrations as procedural SVG vector wireframes. Flat uniform vector strokes read like cheap CAD schematics and immediately destroy the antique print aesthetic. Always use genuine raster plates (`.png`, `.jpg`, `.webp`) with authentic cross-hatching, stippling, paper grain, or tonal chiaroscuro.
- Never use glossy 3D renders, neon gradients, UI screenshots, chat bubbles, or corporate flat icons.

## Three Plate Archetypes & Polarities

1. **Wide Light-Paper Copperplate Engraving (`HeroPlateFrame`, `polarity="light"`)**
   - **Used on**: Hero Plate Covers (`~896×616px`) and Chapter Plate Openers (`~896×460px`).
   - **Look**: Dense 16th–17th century Renaissance copperplate etching or woodcut in rich black ink on bright antique paper (`#F4F2EC`), filled with intricate hand-engraved cross-hatching, atmospheric depth, dramatic architectural or natural detail, and authentic print texture. Edge-to-edge full bleed inside the `14px` black matte + `1px` outer hairline.
2. **Dark-Ground Corner Engraving / Inverted Woodcut (`CornerSpecimenHeader`, `polarity="dark"`)**
   - **Used on**: Top-right `230×230px` square vignettes beside framework or synthesis headings.
   - **Look**: Either (a) a moody dark-ground copperplate etching with fine grey-to-white tonal chiaroscuro hatching against near-black skies/shadows, OR (b) an inverted Renaissance white-ink-on-pure-black (`#000000`) woodcut emblem / cosmological wheel / anatomical or mechanical diagram. Full-bleed inside the `230×230px` square with an ultra-subtle `1px solid rgba(255, 255, 255, 0.12)` edge.
3. **Full-Bleed Portrait Specimen Plate (`PortraitSpecimenRow`)**
   - **Used on**: Top-left `330×496px` vertical plate beside a large specimen title and commentary.
   - **Look**: Full-bleed vertical archival photograph, museum architectural etching, botanical folio print, or editorial artifact cover (`objectFit: 'cover'`, zero white outer matte). Rich monochrome or restrained archival tones contained strictly within the crisp `0px`-radius rectangle.

## Production Routes

- **Route A — Generated Raster Archival Plates (Primary Default)**: Produce high-resolution, text-free `.png`/`.jpg` raster plates matched to each frame's aspect ratio (`4:3` or `3:2` for wide covers/chapters, `1:1` for corner vignettes, `2:3` for portrait specimens).
  - *Wide hero copperplate etching (`4:3`)*: `"17th-century Renaissance copperplate engraving of [subject], Pieter Bruegel and Athanasius Kircher museum etching style, ultra-intricate black ink cross-hatching and stipple shading on bright warm off-white antique rag paper, dramatic architectural scale and atmospheric clouds, crisp high-contrast monochrome print scan, edge-to-edge composition, strictly no text, no letters, no labels, no watermark"`
  - *Dark-ground tonal corner etching (`1:1`)*: `"Antique 17th-century dark-ground copperplate engraving of [subject], deep charcoal and matte black sky with fine silver-white engraved cross-hatching and dramatic chiaroscuro light, museum mezzotint print aesthetic, dense intricate detail, square full-bleed composition, strictly no text, no letters, no numbers, no border"`
  - *Inverted white-on-black woodcut schematic (`1:1`)*: `"17th-century Renaissance scientific woodcut diagram of [subject] inverted in crisp white ink on pure matte black #000000 background, Robert Fludd antique treatise engraving style, intricate fine engraved lines and stippled geometry, centered square composition, strictly no text, no Latin words, no letters, no numbers"`
  - *Portrait archival specimen plate (`2:3`)*: `"Fine-art monochrome archival architectural photograph (or 18th-century museum aquatint etching) of [subject], rich deep tonal contrast, dramatic natural light and shadow, crisp film or copperplate grain, vertical 2:3 full-bleed composition, strictly no white border, no frame, no text, no watermark"`
- **Route B — Verified Public-Domain (CC0) Museum Prints / Photography**: Use clean, redistributable museum scans (e.g., high-contrast etchings or archival photographs), apply `objectFit: 'cover'` to eliminate scanner borders, and verify zero embedded watermarks or distracting captions.
