# Design Tokens

All tokens match `primitives/tokens.ts`. Reuse exact palette roles and restraint rules so any subject retains unmistakable `warm-explainer` warmth and editorial calm.

## Color System

| Role | Token | Hex / RGBA | Usage & Guardrail |
| --- | --- | --- | --- |
| **Warm paper** | `COLORS.paper` | `#F6F3EC` | Full-bleed canvas background on every slide (never pure `#FFFFFF` canvas) |
| **Warm tint** | `COLORS.paperWarm` | `#EFEAE0` | Subtle tag pill (`StagePill`) or quiet recessed surface |
| **Ruled grid line** | `COLORS.gridRule` | `rgba(28,27,25,0.045)` | `1.5px` lines at `45px × 45px` pitch on analytical/data/closing slides |
| **Primary ink** | `COLORS.ink` | `#1C1B19` | Headlines, primary body, focused labels, dark cover marker strokes |
| **Muted ink** | `COLORS.muted` | `#77746D` | Captions, footnotes, legends, axis ticks, dimmed labels |
| **Hairline ink** | `COLORS.inkFaint` | `rgba(28,27,25,0.12)` | `1.5px` column dividers, chart axes, subtle rules |
| **Floating card** | `COLORS.surfaceWhite` | `#FFFFFF` | Clean `SoftCard` and `StepNode` surfaces lifted only by wide soft shadow |
| **Callout veil** | `COLORS.calloutBg` | `rgba(232,227,216,0.92)` | Translucent warm beige `CalloutNote` floating over diagrams |
| **Clay accent** | `COLORS.clay` | `#D9775A` | Felt-marker arrows, underlines, rings, key column kicker. **Max 2 appearances per slide** |
| **Takeaway card** | `COLORS.sageCard` | `#6E9E86` | Calm sage-teal `SoftCard` (`surface="sage"`) with white serif text |

### Watercolor Data Wash (1 Meaning per Hue)

All data graphics (bars, tiles, dashed trajectories, mosaics) use these desaturated wash hues rendered with procedural paper grain and darker rims:

- **Stone (`#D3CCBD`)**: Baseline, neutral, unchanged, or background items.
- **Lavender (`#9C93E8`)**: Category A / systemic or background group.
- **Sky (`#78AADB`)**: Category B / sustained, calm, or surviving group.
- **Amber (`#EDB04A`)**: High-attention focus group or key lever.
- **Sage (`#8DAF6E`)**: Organic growth, recovery, positive outcome, or symbolic mosaic.

## Safe Expansion Guardrails

- **No neon, saturated UI badges, dark fills, or gradients**: Keep any extra semantic wash desaturated (~35–55% saturation, ~62–78% lightness) so it sits gently on `#F6F3EC` paper.
- **Single editorial accent**: Clay (`#D9775A`) remains the only warm hand-drawn accent across the entire deck.

## Grid, Spacing, Radii & Shadows

- **Canvas sizes**: `4:5` = `1080 × 1350` (default); `3:4` = `1080 × 1440` (Xiaohongshu).
- **Outer margins**: `72px` horizontal standard (`48px` inset allowed for centered giant cover titles), `80px` top pad, `70px` bottom pad.
- **Ruled grid pitch**: `45px × 45px`, `1.5px` stroke width (`ruled={true}`).
- **Radii**: `SoftCard` `28px`, `StepNode` `26px`, `CalloutNote` `12px`, `StagePill` `999px`.
- **Wide soft shadows (zero heavy borders)**:
  - `SHADOWS.softCard`: `0 20px 50px rgba(28, 27, 25, 0.07)`
  - `SHADOWS.elevatedCard`: `0 18px 44px rgba(28, 27, 25, 0.10)`
  - `SHADOWS.compactNode`: `0 14px 34px rgba(28, 27, 25, 0.09)`
