# Design Tokens

## Canvas & Neutral Surfaces

- **Canvas background**: `#F7F8FA` (crisp off-white engineering board) or `#FFFFFF` for thick-outlined multi-panel sequence layouts.
- **Subtle dot/grid texture**: Optional `24px` dot matrix (`rgba(24, 30, 39, 0.055)`, `1.2px` radius) or hairline blueprint grid (`rgba(24, 30, 39, 0.035)`)—never visually compete with dashed connectors.
- **Elevated tray / secondary surface**: `#EEF1F6` (backing tray behind numbered card matrices).
- **Card white surface**: `#FFFFFF` (inner sub-boxes, sequence panels, matrix cards).
- **Primary ink**: `#181E27` (titles, primary node labels, bold panel outlines).
- **Secondary ink**: `#475569` (micro-explanations, annotations, footer metadata).
- **Muted connector / hairline**: `#64748B` (neutral dashed arrows), `#CBD5E1` (dividers), `#E2E8F0` (header bottom hairline).

## Signature Brand-Neutral Accents

- **Header bar accent**: `#2CC08B` (`10px × 48px` rounded-full vertical bar left of every headline).
- **Title highlight pill**: `#3BB885` solid fill with `#FFFFFF` bold text (or soft pastel pill `#D9E8FF` / `#D6F3E4` with `#181E27` bold text for "A vs B" comparison headlines).

## Six Semantic Hue Families

Assign one family per module, tier, or flow lane. Never mix unrelated hues inside a single mini-diagram unless contrasting forward vs. return flow.

| Role | Header / Solid | Soft Panel Tint | Border / Stroke | Deep Label Ink |
| --- | --- | --- | --- | --- |
| `orange` | `#FF742E` | `#FFF1E6` | `#F98C4E` | `#9A3412` |
| `cobalt` | `#2F7CF6` | `#EAF2FF` | `#609EF8` | `#1D4ED8` |
| `violet` | `#7C3AED` | `#F3EEFF` | `#A78BFA` | `#5B21B6` |
| `emerald` | `#00AD50` | `#E7FBF0` | `#34C77B` | `#065F46` |
| `amber` | `#F59E0B` | `#FEF6DC` | `#FBBF24` | `#92400E` |
| `rose` | `#E11D64` | `#FCE8F1` | `#F472A5` | `#9D174D` |

## Safe Expansion & Semantic Flow Colors

- **Forward / success flow arrow**: `#12A150` (emerald dashed line).
- **Return / warning / friction flow arrow**: `#EB5757` (coral-red dashed line).
- **Neutral structural connector**: `#64748B` (slate dashed line with solid triangular arrowhead).
- **Sequence lifeline accent**: `#F97316` or `#2F7CF6` (`3px` vertical dashed actor line).

## Spacing, Radii & Stroke Geometry

- **Outer safe margin**: `44px` horizontal, `40px` top, `36px` bottom on `1080×1350`.
- **Panel grid gutter**: `18px–22px` between major cards; `12px–16px` inside nested sub-containers.
- **Corner radii**: Major panels `18px–20px`; nested sub-boxes `12px`; concept pills/tabs `10px`; highlight chips & step badges `999px`.
- **Border weights**: Colored panel frame `1.5px solid`; dashed subsystem frame `2px dashed`; ink-outlined header tab `2px solid #181E27`; thick sequence panel `2.5px solid #181E27`; matrix card outline `2.5px solid #4F8DF5`.
- **Shadows**: Avoid heavy blur shadows; use at most a crisp subtle lift (`0 4px 14px rgba(15, 23, 42, 0.06)`) on central radial hubs or overlapping number badges.
