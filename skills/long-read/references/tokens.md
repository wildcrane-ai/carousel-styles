# Design Tokens

Strict monochrome print restraint on tactile grained paper. Never substitute flat digital fills, rounded containers, drop shadows, or decorative accent colors.

## Paper Surfaces & Optional Watermark

Every slide renders through `<PaperPage paper="...">`, pairing a calibrated paper base with an organic recycled-paper scan and subtle micro-fleck layer:

| Token | Base Hex | Grain Layer | Typical Role |
| --- | --- | --- | --- |
| `grey` | `#EFEFED` | `SCAN_LIGHT_URI` multiply + fine flecks (`0.92`) | Op-ed essays, structured dossiers, dense briefings, centered covers, pull quotes |
| `white` | `#FAF9F7` | `SCAN_LIGHT_URI` multiply + delicate flecks (`0.58`) | Investigative features, tagged covers, chapter shifts, hairline breakdowns, halftone plates |
| `charcoal` | `#1B1B1A` | `SCAN_DARK_URI` darkened (`brightness 0.84`, `contrast 1.16`) + dark flecks | Dark closing quotes, stark typographic statements |

- **Optional diagonal paper watermark (`watermarkSrc`)**: On light feature/dossier slides, `PaperPage` supports an ultra-faint monochrome silhouette (`opacity: 0.045–0.06`, `mix-blend-mode: multiply`, rotated `-28deg`) sitting behind typography to unify a multi-slide investigation. Keep contrast low enough that body serif never competes with background shapes.

## Monochrome Ink, Rule & Map Palette

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Primary ink | `COLORS.ink` | `#111110` | Headlines, body prose, bullets, `CornerTag` fill, `BrandFooter`, swipe arrow |
| Soft body ink | `COLORS.inkSoft` | `#262624` | Secondary breakdown details, comparison cells, map captions |
| Muted metadata | `COLORS.muted` | `#6B6A65` | Photo captions, datelines, column secondary headings, row indices |
| Footnote ink | `COLORS.footnote` | `#8A8985` | Tiny tracked uppercase source URLs / citations |
| Reversed ink | `COLORS.paperInk` | `#F5F4F0` | Display copy and brand marks on `charcoal` paper or dark photo scrims |
| Reversed muted | `COLORS.paperMuted` | `rgba(245, 244, 240, 0.80)` | Top photo credits, subtitles, and attributions on dark surfaces |
| Hairline rule | `COLORS.hairline` | `rgba(17, 17, 16, 0.14)` | `1px` editorial dividers in breakdowns and comparisons |
| Strong rule | `COLORS.hairlineStrong` | `rgba(17, 17, 16, 0.28)` | Column headers and top structural anchors |
| Solid hairline | `COLORS.hairlineSolid` | `#111110` | Crisp `1px` `0px`-radius border for `HairlineMetaStrip` |
| Map base | `COLORS.mapBase` | `#D9D9D7` | Neutral inactive geography on monochrome highlight maps |
| Map highlight | `COLORS.mapHighlight` | `#111110` | Active highlighted regions on monochrome maps (white `#FFFFFF` micro-labels) |

- **Color expansion rule**: Keep typography, rules, cutouts, and maps strictly monochrome. Color enters a slide **only** through documentary photography or an optional user-supplied small publisher mark.

## Geometry & Elevation

- **Corner radius**: `0px` everywhere (`CornerTag`, `HairlineMetaStrip`, photographs, split seams, dividers).
- **Shadows & borders**: `none`. Never wrap paragraphs in tinted boxes, shadowed cards, or rounded pills. The sole permitted thin outline is the transparent `1px solid #111110` `HairlineMetaStrip` on dossier entry slides.

## Canvas & Grid Metrics

| Metric | `4:5` (`1080×1350`, Instagram / default) | `3:4` (`1080×1440`, Xiaohongshu) |
| --- | --- | --- |
| Horizontal margin (`GRID.padX`) | `106px` (`868px` measure) | `106px` (`868px` measure) |
| Top anchor (`padTop`) | `92px` | `106px` |
| Bottom brand anchor (`padBottom`) | `76px` | `86px` |
| Protected footer floor (`footerReserve`, incl. `source`) | `172px` | `184px` |
| Dark quote horizontal margin (`quotePadX`) | `192px` (`696px` measure) | `192px` (`696px` measure) |
| Wrapped `RunningHeader` max width | `300px` | `320px` |
| Op-ed swipe arrow (`→`) | `42×20px`, `2.4px` stroke | `42×20px`, `2.4px` stroke |
| Header → Headline gap | `48–56px` | `56–64px` |
| Headline → First paragraph gap | `32–40px` (`zh`) / `24–32px` (`en`) | `36–46px` (`zh`) / `28–36px` (`en`) |
| Paragraph / block gap | `24–30px` (`zh`) / `20–26px` (`en`) | `28–34px` (`zh`) / `22–28px` (`en`) |
