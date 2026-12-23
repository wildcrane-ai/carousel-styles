# Imagery & Procedural Craft

`warm-explainer` is a pure typographic, vector, and procedural Canvas 2D style—relying on tactile archival paper, felt-marker strokes, soft borderless cards, and grain-textured watercolor or fine dashed geometry rather than photography or decorative clip art.

## Visual Style Anchor

Inspect [style-board.webp](../assets/style-board.webp) before composing a new deck. It anchors:
- Exact `#F6F3EC` warm paper tone and `45px` faint ruled grid contrast.
- Regular Song-serif vs geometric-sans hierarchy in both Chinese and English.
- Tapered variable-width clay felt-marker strokes (arrows, underlines, ovals, connecting loops) and zero-border soft shadow cards.
- Procedural grain-textured watercolor wash with darker rims (`watercolorBars` and `tileGrid` focus/ghost states).
- Layered `1.5px` semi-transparent drifting dashed paths.

## Procedural Craft Rules

- **Felt-marker ink**: Draw all hand-drawn strokes through `markerInk` (tapered variable-width Catmull-Rom ribbon)—never uniform-width SVG lines. Limit to 1–2 marker strokes per slide.
- **Minimal functional icons**: When a `StepNode` or diagram needs an icon, draw a clean monoline SVG (`stroke="#1C1B19"`, `strokeWidth={4.5}`, `strokeLinecap="round"`, `strokeLinejoin="round"`, 3–5 simple primitives max) that directly represents the topic—never reuse unrelated software/chat icons.
- **Watercolor wash graphics**: Render all bars, tiles, and mosaics via `watercolorBars`, `tileGrid`, or `tileMosaic` so every shape carries jittered hand-painted edges, procedural paper speck grain, and darker watercolor rims. Never replace them with flat CSS colored boxes.
- **Quiet hairlines & axes**: Use `1.5px` `COLORS.inkFaint` (`rgba(28,27,25,0.12)`) for column dividers and chart baselines, paired with muted `20–21px` labels.

## Strict Avoid List

- **No domain-locked UI chrome**: Never add chat prompt boxes, send buttons, multiplayer cursors, fake browser bars, timestamps, or page counters like `01/06`.
- **No photography or busy illustrations**: Photos break the quiet warm-paper editorial unity.
- **No gradients, glows, or neon**: Keep every surface flat warm paper, clean white card, translucent warm beige, or desaturated watercolor wash.
- **No heavy borders or stacked card grids**: Use wide soft shadows and ≥50% open whitespace instead of boxed outlines.
- **No competing accents**: Keep clay (`#D9775A`) to at most 2 elements per slide and avoid saturated red/green badges.
