# Design Tokens

## Palette Roles

Every carousel operates in **one tonal family** (either a single flat pop hue, a light/saturated duo-tone pair of one hue, or the black/charcoal monochrome pair). Highlight strips always step within the same hue family so emphasis feels editorial rather than gaudy.

| Palette Key | Canvas `bg` | Primary `ink` | Highlight `highlightBg` | Highlight `highlightInk` | Card `cardBg` | Shadow `shadowColor` | Primary Data `accent` |
|---|---|---|---|---|---|---|---|
| `coral` | `#FF99A4` | `#0A0A0A` | `#FC6C7C` | `#0A0A0A` | `#FFFFFF` | `#000000` | `#F25C6E` |
| `lavender` | `#B781FF` | `#0A0A0A` | `#DCC8F8` | `#0A0A0A` | `#FFFFFF` | `#000000` | `#9F5BFF` |
| `lilac` *(pair w/ lavender)* | `#D6B9FE` | `#0A0A0A` | `#B480FC` | `#0A0A0A` | `#FFFFFF` | `#000000` | `#B781FF` |
| `noir` | `#000000` | `#FFFFFF` | `#747070` | `#FFFFFF` | `#FFFFFF` | `#747273` | `#F27121` |
| `charcoal` *(pair w/ noir)* | `#404040` | `#FFFFFF` | `#6E6E6E` | `#FFFFFF` | `#FFFFFF` | `#000000` | `#F27121` |

### Safe Tonal Expansion (Custom Hues)

To adapt the style to a new brand or topic without losing kinship, pick one high-clarity editorial hue and derive a 2-step tonal pair:

| Custom Family | Saturated Surface | Light Tint Surface | Highlight Pairing | Primary Ink | Shadow |
|---|---|---|---|---|---|
| `cobalt` / `ice` | `#6FA8FF` | `#C7DFFF` | Swap saturated ↔ light tint | `#0A0A0A` | `#000000` |
| `mint` / `sage` | `#6BE3A4` | `#B9F3D4` | Swap saturated ↔ light tint | `#0A0A0A` | `#000000` |
| `amber` / `butter` | `#FFB84D` | `#FFE0A3` | Swap saturated ↔ light tint | `#0A0A0A` | `#000000` |

**Expansion rules**:
- Maintain WCAG AA+ contrast (`>= 7:1` preferred) between `ink` and both `bg` and `highlightBg`.
- Never mix two unrelated pop hues (e.g., coral + lavender) across interior slides of the same carousel.
- On multi-series line charts inside white cards, use high-separation editorial data inks: `#4FA8E8` (sky), `#9B6CF6` (violet), `#F25C6E` (coral), `#F2B705` (ochre), `#22A06B` (emerald), `#F27121` (signal orange).

## Grid, Spacing & Geometry (`1080×1350`)

- **Canvas**: `1080px × 1350px`
- **Page horizontal margin**: `72px` standard (`64px` minimum for wide chart cards; offset right margin by `+8px` visually when needed so the `+16px` hard shadow feels centered).
- **Eyebrow anchor**: `top: 56px`, `left: 72px`.
- **Headline-to-card gap**: `56px–72px` (`64px` default).
- **Card internal padding**:
  - Chart / Quote cards: `36px 44px 28px`
  - Big-stat pie cards: `36px 40px 36px`
  - Checklist cards: `44px 48px`

## Radii, Borders & Shadows

- **Outer card radius**: `0px` (strictly sharp corners).
- **Outer card border**: `none` (`0px` — never add a black stroke around white cards).
- **Outer card shadow**:
  - Light / pop / charcoal canvases: `16px 16px 0px #000000` (chart cards may use `18px 22px 0px #000000` for extra heft).
  - Pure black (`#000000`) canvas: `20px 20px 0px #747273` so the card retains crisp neo-brutalist elevation against darkness.
- **Inner pie plot frame**: `border: 1.5px solid #B3B3B3`, `border-radius: 22px` — creates the signature "sharp brutalist outer shell / soft geometric inner window" contrast.
- **Plot box (line charts)**: `border: 1px solid #4A4A4A`, `border-radius: 0px`, internal gridlines `1px solid #E5E7EB`, baseline `2px dashed #6B7280`.
- **End-of-line value badge**: `border: 1.5px solid <seriesColor>`, `border-radius: 4px`, `background: #FFFFFF`, padding `4px 8px`.
- **Checklist row divider**: `border-bottom: 1.5px dotted #444444`, starting flush with the text column left edge (not beneath the checkbox).
- **Surface texture**: Strictly flat solid hex fills on interior slides. Subtle analog film grain is allowed only inside photographic cover plates; crisp 1-bit stipple dots are used inside solid-pie remainder sectors and closing spot illustrations.
