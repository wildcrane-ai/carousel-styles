# Imagery & Visual Craft

Cards and editorial specimens give the warm alabaster canvas visual gravity, tonal contrast, and real-world specificity without competing against bold typography.

## Tonal-Contrast Collage Strategy

A monochrome row of similar beige photos looks flat and repetitive on `#F9F8F6`. Every 3-card cover fan or 4–5 card Showcase Gallery MUST combine **both tonal registers**:

1. **Dark Dramatic Photographic / Visual Cards (`#161B21` / moody low-key photography)**:
   - Use 1–2 dark, atmospheric text-free photographic plates (twilight interiors, moody studio macro, night architecture, deep-contrast editorial frames) inside `FloatingCard` (`bordered={false}`). These anchor the collage and create instant visual contrast against `#F9F8F6`.
2. **Bright Photographic & Clean Editorial Specimen Cards (`#FFFFFF` / `#F6F0E4` / crisp daylight plates)**:
   - Pair dark plates with crisp daylight photographic plates AND publication-grade editorial specimen cards built in React (e.g., minimalist print spreads, structured route/timetable sheets, clean editorial poster layouts, high-resolution annotated chart cards, or formatted specification sheets).
   - Every editorial specimen card must feature real, readable domain hierarchy (title, crisp meta, structured grid/data, balanced margins) so it reads like a genuine studio artifact—never placeholder gray blocks.

## Visual Asset Routes

- **Local image referencing in TSX**: Always reference local plates via relative string paths (`<img src="./media/plate-01.png" ... />`), never static ES image imports.
- **Cohesive overlapping geometry**: Overlap cards in a cluster by `30–70px` with deliberate z-index layering and rotations between `-9°` and `+9°` so the cluster reads as one unified editorial fan rather than scattered stickers.
- **Editorial Data Charts**: When a Numbered Ledger includes a tilted corner chart card, give it authentic publication craft: warm-cream `#FAF6EC` or crisp `#FFFFFF` surface, bold chart title + summary pill/badge at top, a rich multi-point curve (10–18 realistic vertices with subtle shaded area fill), hairline Y-axis ticks, dashed reference baseline or callout label, and clean X-axis labels.

## Reusable Image Generation Prompts

Generate 2–3 text-free plates with **deliberate tonal contrast** (at least 1 moody dark-toned plate + 1–2 bright daylight/editorial plates) so cover fans and showcase clusters feel genuinely varied:

- **Dark moody plate (`4:3` or `16:10`)**:
  > `Moody low-key editorial photography of <subject>, deep twilight shadow and warm amber accent light, rich dark tones, crisp architectural framing, 35mm documentary lens, contemporary design magazine aesthetic, strictly zero text, zero logos, zero UI, zero watermarks.`
- **Bright daylight plate (`4:3` or `3:2`)**:
  > `Crisp natural daylight editorial photography of <subject>, bright airy composition with clean architectural lines and vibrant natural accents, contemporary magazine photography, sharp focus, strictly zero text, zero logos, zero UI, zero watermarks.`

## Strict Prohibitions

- **No sparse toy SVGs**: Never draw crude 3-point straight-line charts, empty grids of tiny gray squares, or hand-drawn vector cartoons pretending to be photos, objects, or maps.
- **No monotonous photo repetition**: Never reuse the same 3 identical-tone photos across cover, comparison, and closing slides; diversify with dark/light plates and authentic domain specimen cards.
- **No account-specific noise**: Strip author headshots, handle footers, social-app icon grids, browser traffic-light window bars, and promotional emoji stickers. (Keep the signature `<SelectionHighlight>` blue pins—they are core typographic grammar, not source-account noise.)
