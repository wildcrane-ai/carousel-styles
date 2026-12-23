# Design Tokens

Every token below is mirrored in `primitives/tokens.ts`. Keep visual restraint absolute: flat archival inks, hairline geometry, zero drop shadows or gradients, and zero strokes intersecting typography.

## Color Palette

| Role | Token | Hex / Value | Usage |
| --- | --- | --- | --- |
| Primary Gallery Canvas | `canvasPure` | `#FFFFFF` | Default slide ground for Covers, Bento Galleries, and Museum Plates |
| Warm Archival Paper | `canvasWarm` | `#FAF8F5` | Quiet paper warmth on Geometric Principle & Swiss Split slides |
| Darkroom Monolith | `canvasDark` | `#000000` | Closing statement slide and high-contrast dark Bento contrast tiles |
| Primary Ink | `inkPrimary` | `#0E0E0E` | Headlines, body prose, vertical CJK columns, index markers, geometric blocks |
| Secondary Ink | `inkSecondary` | `#4A4A4A` | Subtle captions, small technical labels, secondary denominators |
| Inverse Ink | `inkInverse` | `#FFFFFF` | Display headline and supporting text on Darkroom Closer or dark tiles |
| Signature Crimson | `accentCrimson` | `#BC2623` | Cover headlines, split-tone accents, vertical CJK seals, geometric diagram accents |
| Dark-Surface Crimson | `accentCrimsonOnDark` | `#DE3D38` | Kickers and small specimen eyebrows on `#000000` / `#161616` dark surfaces |
| Muted Plate Surface | `surfaceMuted` | `#F3F2F0` | Backing for typographic specimen cards, diagram tiles, and light framing |
| Charcoal Contrast Tile | `surfaceCharcoal` | `#161616` | Deep matte contrast surface inside Bento specimen/diagram tiles |
| Structural Grid Rule | `gridRule` | `rgba(14, 14, 14, 0.08)` | Whisper-faint full-bleed background grid on Swiss Grid slides |
| Crimson Grid Rule | `gridRuleCrimson` | `rgba(188, 38, 35, 0.11)` | Optional ultra-subtle editorial grid tint on Swiss Grid covers |
| Diagram Accent Rule | `gridAccent` | `rgba(188, 38, 35, 0.42)` | Highlighted grid lines inside lower-half architectural or proportion diagrams |
| Subtle Divider | `hairlineMuted` | `rgba(14, 14, 14, 0.14)` | Quiet hairline borders for light specimen cards and diagram captions |

### Safe Palette Expansion
- Photography and archival plates naturally introduce organic neutrals (cedar wood, stone, warm kraft paper, ceramic clay, ink wash). Keep UI typography and graphic accents locked to the three-ink core (`#FFFFFF`/`#FAF8F5`, `#0E0E0E`, `#BC2623`).
- Avoid neon hues, saturated blues/greens in typography, gradient fills, glassmorphism, or decorative colored badges.

## Grid, Margins & Spacing (`1080 × 1440`)

- **Canvas**: `1080 × 1440` (`3:4`) or `1080 × 1350` (`4:5`).
- **Outer Safe Margins**:
  - `marginX`: `64px` (left/right gallery frame — ~5.9% of width)
  - `marginTop`: `56px`
  - `marginBottom`: `56px`
  - `contentWidth`: `952px`
- **Vertical Rhythm**:
  - Top index to heading: `44–64px`
  - Heading to body paragraph: `22–28px`
  - Paragraph to paragraph: `20px`
  - Copy block to lower visual stage: `44–64px`
  - Cover Editorial Plate lower image height: `680–760px` (`~49–53%` of `1440px`)
  - Museum Split Plate top media height: `760–820px` (`~54–57%` of `1440px`)
  - Bottom metadata row height: `36px` (bottom-left strictly blank; bottom-right optional corner tag)

## Radii, Strokes & Surface Rules

- **Strict Corner-Radius Grammar** (never mix randomly on the same slide):
  - **Gallery Bento tiles**: `16px` radius with `12px` white gutters.
  - **Editorial Plate Covers & Museum Split Plates**: `0px` sharp razor corners with `6px–8px` white seams.
  - **Geometric Dots / Circles**: `9999px` (true circle).
- **Hairline Strokes & Diagram Bars**:
  - Background Swiss grid: `1px` at `84–96px` cell intervals (`<= 11%` opacity; never heavy black lines over text)
  - Geometric diagram datum rule (lower visual stage only): `6–8px` crisp `#BC2623` vertical/horizontal bar contrasting solid `#0E0E0E` structural blocks
- **Elevation**: `box-shadow: none` everywhere. Depth comes strictly from figure-ground whitespace, tonal value contrast, and photographic light.
