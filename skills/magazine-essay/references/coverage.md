# Coverage

This file maps verified slide archetypes and motifs to real slide files in `examples/`.

## Verified Archetypes

- **Cover — Muted Color-Block Collage**: `examples/01-cover.tsx`
- **Full-Bleed Black Pull Quote (Geometric Quote Glyph + White Underline + Condensed Punch + Attribution)**: `examples/02-epigraph-quote.tsx`
- **Prose + Display Shift (Typographic Breather with Underline Premise & 1.6× Display Turn)**: `examples/03-premise-shift.tsx`
- **Hard Horizontal Split (Warm-Paper Prose Top with Inline Bold Sans + Full-Bleed Dark Grainy Plate Bottom)**: `examples/04-dark-split.tsx`
- **Numbered Point Card (`#FE592B` Ordinal + Condensed Title + Multiply Engraving Vignette)**: `examples/05-numbered-point.tsx`
- **Editorial Closing Synthesis (Warm-Paper Two-Beat Prose + Display Serif & Condensed Punch Resolution)**: `examples/06-closing-synthesis.tsx`

## Unverified Variants & Safe Extensions

- **Cover — Dark Atmospheric Split & Cover — Light Paper Centered**: Specified in `references/layout-rhythm.md` and supported by `primitives/Frame.tsx` + `primitives/Typography.tsx`; verify visually when chosen as a deck's cover.
- **Prose + Organic Bleed / Panoramic Two-Slide Seam**: Supported by `OrganicPlate` crop alignment (`objectPosition: 'left center'` / `'right center'`); inspect adjacent slide edges when used.
- **3:4 (`1080×1440`) & Chinese (`ZH`) Cross-Script**: Token helpers and font stacks are built into `primitives/tokens.ts` and `references/typography.md`; visually verify CJK line breaks and `1.48` line-height when producing a ZH deck.

## Out-of-Scope Boundaries

- **Motion / MP4 loops**: Static print-editorial style only; do not add kinetic animation or looping transitions.
- **UI / Product screenshots & dense data tables**: Incompatible with literary serif + engraving collage grammar.
- **Multi-column grids, rounded SaaS cards, or slide counters**: Explicitly excluded to preserve print-magazine calm.
