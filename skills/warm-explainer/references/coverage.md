# Coverage & Boundaries

Tracks blind-verified archetypes and supported capabilities alongside explicit scope limits.

## Blind-Verified Archetypes

Backed by isolated blind subagent verification on an unrelated Chinese `4:5` topic (*《为什么散步 15 分钟，比刷手机 1 小时更解乏？》*, 6 slides with a heteromorphic narrative structure, full PNG + 30 fps seamless MP4 export):

- **Cover Hook**: Quiet `StagePill` + large centered Song/serif title + clay `markerInk` underline (`makeMarkerUnderlinePoints`) + dark ink curved arrow pointing to a 2-line `Byline`.
- **Key Number + Two-Column Contrast**: Oversized `EditorialStat` circled with clay `makeMarkerRingPoints` above a `1.5px` hairline-divided `ComparisonColumns` split and `EditorialFooter`.
- **Proportional Watercolor Bars**: `45px` ruled paper + `KickerHeader` + grain-textured `watercolorBars` with focus highlight, clay accent underline, softened peers, and bottom source note.
- **Factor Matrix (Focus) + Margin Bracket**: `45px` ruled paper + `makeMarkerBracketPoints` header annotation + flexible `3×3` `tileGrid` in `focus` mode + 5-swatch `WatercolorLegend`.
- **Quote Breather + Soft Action Cards**: Plain warm paper `QuoteBreather` + clay `markerInk` thread weaving behind staggered white `SoftCard` steps into a calm sage takeaway card (`surface="sage"`).
- **Symbolic Mosaic Closing**: `45px` ruled paper + centered `EditorialTitle` + topic-specific watercolor `tileMosaic` glyph + `ClosingCta` circled by a clay `makeMarkerRingPoints` oval.

## Additional Supported Primitives & Variants

- **Diverging Dashed Fan & Converging Pruned Funnel (`dashedFan`, `prunedFunnel` + `CalloutNote`)**: Built into `<WarmPage>` for topics involving branching possibilities or multi-stage filtering.
- **Cross-Page Matrix Evolution (`tileGrid` `appear` → `classify` → `focus`)**: Supported when a story benefits from stepping through one factor set across 2–3 consecutive slides.
- **Xiaohongshu `3:4` Portrait (`1080×1440`)**: Supported via `CANVAS.ratio3x4` and vertical spacing offsets in [EN-to-ZH typography](typography-zh.md).
- **Static-Only Export**: Set `loop={0}` on any slide (or omit `--video` in `scripts/render-slides.mjs`) to output crisp deterministic PNG stills without animation.

## Known Boundaries

- **Photo-led or UI-screenshot carousels**: Not covered—use a photo/product-UI style rather than placing screenshots or app chrome onto warm paper.
- **Long-form dense essays**: Enforces ≥50% open paper and one judgment per slide; multi-paragraph prose belongs in a long-read template.
- **Audio / voiceover**: Designed for silent visual-first social carousels (stills + muted seamless MP4 loops).
