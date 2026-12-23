# Coverage & Boundaries

## Verified Slide Types

Each archetype below has been blind-tested on an unrelated topic and maps to real slide files inside `examples/`:

| Slide Type | Primitive / Pattern | Example File |
| --- | --- | --- |
| Cover — 2:1 Matte Color-Field Geometry Split | `CoverSlide` (`mode="colorfield"`) + `NestedArches` | `examples/01-cover.tsx` |
| Opening Premise Prose | `EssaySlide` (unnumbered centered essay block) | `examples/02-premise.tsx` |
| Numbered Essay Point | `EssaySlide` (`index="1."`, `"2."`) | `examples/03-point-one.tsx`, `examples/04-point-two.tsx` |
| Two-Beat Reflection / Hairline Turn + Quiet Motif | `EssaySlide` (`motif` + `secondaryBody` + `hairline` on `paper.warmOat`) | `examples/05-turn.tsx` |
| Aphoristic Closing Resolution | `EssaySlide` (`closing`, zero CTA) | `examples/06-closing.tsx` |

## Supported but Unverified in Primary Example Set

- **Cover — Inset Archival Monochrome Plate (`CoverSlide` with `mode="inset-plate"`)**: Implemented in `primitives/CoverSlide.tsx` and documented in `references/imagery.md`; supply an original or generated monochrome photo plate via `imageSrc`.
- **3:4 Portrait Aspect Ratio (`1080×1440`)**: Supported via `ratio="3:4"` in `Canvas`, `CoverSlide`, and `EssaySlide`.
- **Simplified Chinese (CJK) Edition**: Optical size and leading adjustments are specified in `references/typography.md`.

## Out of Scope / Boundaries

- **Charts, data tables, and technical diagrams**: Use a data-infographic or architecture-diagram Style Skill instead; adding axes, legends, or dense multi-column grids breaks this style's quiet book-page voice.
- **Bold marketing hooks, bullet-icon checklists, and CTA/link-in-bio end cards**: Explicitly forbidden by this style's grammar.
- **Motion / animated video loops**: This Skill is designed strictly for serene static PNG/TSX slides.
