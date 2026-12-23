# Design Tokens

## Palette roles & boundaries

| Token | Value | Role & strict boundary |
| --- | --- | --- |
| `COLORS.black` | `#000000` | Pure black canvas for dark slides; primary ink and strong rules on light slides. Never substitute charcoal or dark navy. |
| `COLORS.white` | `#FFFFFF` | Pure white canvas for light slides; primary ink and strong rules on dark slides. Never substitute warm cream or off-white paper. |
| `COLORS.mutedOnLight` | `#6B6B6B` | Secondary explanatory copy and row details on `#FFFFFF` slides. |
| `COLORS.mutedOnDark` | `#A3A3A3` | Quiet secondary metadata or labels on `#000000` slides. |
| `COLORS.footnoteOnLight` / `Dark` | `#8E8E8E` / `#7A7A7A` | Subtle footnote text below `BracketBar`. |
| `COLORS.hairlineOnLight` / `Dark` | `#E5E5E5` / `#262626` | Subtle `1px` structural separators and `MonoBar` tracks. |
| `COLORS.signal` | `#DD4F1E` | **Motion-only accent**: cursor press ripple and translucent focus highlight (`rgba(221, 79, 30, 0.11)` + `rgba(221, 79, 30, 0.34)` border). Never use for static headings, static bars, or decorative badges. |
| `PhotoScrim` | `rgba(0,0,0,0.42–0.56) → 0` | Edge gradient over full-bleed photography only where white display type or `( … )` needs contrast. |

**Safe expansion rule**: Keep the graphic frame strictly monochrome (`#000000`, `#FFFFFF`, neutral greys). Let editorial photography and authentic media carry all color temperature and mood.

## Canvas & aspect proportions

| Preset | Dimensions | Target platform | Vertical adaptation |
| --- | --- | --- | --- |
| `4:5` (default) | `1080 × 1350` | Instagram native carousel | Baseline coordinate reference |
| `3:4` | `1080 × 1440` | Vertical editorial carousel | Adds `+90px` vertical breathing room across top/middle/bottom void while keeping type sizes and photo proportions unchanged |

## Grid, rules, radii & spacing

- **Horizontal safe margin**: `60px` left/right (`960px` active measure) on content slides; `80–88px` side inset on full-bleed `DistributedLine` covers; `44px` inset on edge-hugging full-width `BracketBar` closings.
- **Structural rules & underlines**: `3px` solid (`LAYOUT.ruleThickness`) for primary horizontal/vertical dividers and `Underline` emphasis; `1px` solid (`LAYOUT.subtleRuleThickness`) only for quiet inner rows inside tables, timelines, or elevated panels.
- **Corner radii**:
  - Editorial photography & video plates (`MediaPlate`) and data bars (`MonoBar`): **`0px`** razor-sharp corners. Never round editorial photos.
  - Elevated interactive or structured light surfaces (`ElevatedSurface`): **`24px`** (or `24px 0 0 24px` when bleeding past the right edge) with soft elevation `0 14px 44px rgba(0, 0, 0, 0.08)` and `1px solid rgba(0, 0, 0, 0.06)`.
- **Spaced parentheses footer (`BracketBar`)**: `(` and `)` flank the centered cue with generous tension (`minWidth: 420px` for short swipe cues like `Swipe`; `560–720px` for CTA strings like `Swipe to learn more` or `Comment "GUIDE"`; `fullWidth` on bold photo closings).
