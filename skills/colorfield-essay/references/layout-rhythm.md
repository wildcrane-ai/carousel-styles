# Layout & Rhythm

Every slide behaves like a quiet printed page held at arm's length. Variety comes from prose cadence, numeral indexing, and controlled tonal/visual shifts—never from noisy widgets or alternating card templates.

## Compositional Repertoire

1. **Cover — 2:1 Matte Color-Field Split (`CoverSlide` with `mode="colorfield"`)**
   - Upper 66.7% (`900px` at 4:5) holds a full-bleed flat matte geometric composition in 2–4 muted gouache pigments that visually echoes the essay's metaphor.
   - Lower 33.3% (`450px` at 4:5) holds a centered 1–3 line Title Case title on `#F4EADE` warm parchment.
2. **Cover — Inset Archival Monochrome Plate (`CoverSlide` with `mode="inset-plate"`)**
   - Entire canvas shares one muted warm paper tint (e.g., `#E5D0BF` Sand-Blush or `#F4EADE` Warm Parchment).
   - Upper stage holds an inset sharp-cornered (`0px` radius, zero border, zero shadow) monochrome archival photograph with generous equal top and side margins (~112px on `1080px` width); centered title sits calmly below.
3. **Opening Premise Slide (`EssaySlide`)**
   - Unnumbered single centered paragraph (4–6 lines, ~35–55 words) establishing the emotional or intellectual tension that frames the entire essay.
4. **Numbered Point Slide (`EssaySlide` with `index="1."`)**
   - Standalone centered numeral (`1.`, `2.`, `3.`) in the same geometric-humanist font at SemiBold (`600`), separated from the paragraph by one generous vertical beat (~34px), followed by a 5–7 line centered Medium (`500`) explanation (~45–65 words).
5. **Unnumbered Development / Turn Slide (`EssaySlide`)**
   - Continues an argument without numbering—ideal for essays organized by psychological progression rather than enumerated lists, or for a reflective pivot after a numbered set.
6. **Two-Beat Reflection / Hairline Turn (`EssaySlide` with `secondaryBody` and `hairline`)**
   - Pairs a crisp opening observation with a quiet `1px` short centered hairline (`56px` wide, 32% ink) and a second contrasting or deepening paragraph beneath it—useful for nuance, paradox, or "surface vs. reality" turns without adding boxes or columns.
7. **Quiet Visual Accent Slide (`EssaySlide` with `motif`)**
   - Places a compact, understated matte geometric emblem (`~120–160px` tall) or small sharp-cornered archival strip centered above a concise prose reflection. Use at most once per deck so prose remains the undisputed hero.
8. **Aphoristic Closing Slide (`EssaySlide` with `closing`)**
   - Shorter, quieter concluding thought (2–4 lines, ~18–35 words) on a slightly narrower measure (`~68%`), landing emotional or conceptual closure with zero CTA, logo, or link-in-bio prompt.

## Swipe Cadence & Unbound Structure

- **Do not lock slide count**: Short essays work cleanly in 5–6 slides; multi-part arguments naturally span 7–9 slides. Never pad or truncate an argument to fit a template slot.
- **Self-contained arc**:
  - Slide 1: Cover (metaphorical visual + quiet Title Case title).
  - Slide 2: Premise (name the tension directly—skip throat-clearing).
  - Middle slides: Unpack the core insights (numbered points, progressive observations, a hairline turn, or one restrained visual motif slide).
  - Final slide: Quiet aphoristic resolution that completes the thought inside the deck.
- **Surface rhythm**:
  - *Default serene deck*: Keep all interior slides on one unified matte paper surface (`#F4EADE` or `#E5D0BF`).
  - *Gentle tonal movement (optional)*: For essays with a clear two-part emotional shift, move once between two close paper tints (e.g., `#F4EADE` → `#EBE0D2` or `#F4EADE` → `#DDE3D7`) or use at most one deep matte pigment slide (e.g., `#8D3332` or `#4B5E4E` with `#F4EADE` ink) for a pivotal turning-point statement. Never cycle loud colors slide-by-slide.

## Density & Whitespace Balance

- **Target prose measure**: `70%–76%` of canvas width (`756–820px` on `1080px` canvas), centered horizontally and vertically with at least `20%` top and bottom breathing room.
- **Line rhythm**: Aim for 4–7 lines per body slide (~32–52 English words / ~70–120 Chinese characters). Avoid walls of 9+ cramped lines and avoid hollow 1-line slogans except on the quiet closing slide (2–4 lines, ~18–32 words).
- **Natural orphans**: Use balanced wrapping (`text-wrap: balance`) so the final line of a centered paragraph never strands a single tiny word.
