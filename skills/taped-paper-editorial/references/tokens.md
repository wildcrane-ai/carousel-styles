# Design Tokens

## Canvas & Safe Grid (`4:5` Primary)

- **Dimensions**: `1080 × 1350` (`4:5`). Secondary `3:4`: `1080 × 1440`.
- **Outer horizontal margins**: `98px` left and right (`contentWidth: 884px`).
- **Top progress bar**: `top: 98px`, `left: 98px`, `width: 884px`, `height: 9px`, `borderRadius: 999px`.
- **Header vertical rhythm**: Kicker at `y: 196px` (`marginTop: 91px` below progress bar); headline `18px` below kicker; lead paragraph `36–42px` below headline; bullet/collage zone `42–52px` below lead.

## Color Presets

Every deck selects **one** cohesive colorway built from:
1. Two or three **muted matte tinted paper** shades (paired with pure white `#FFFFFF` ink).
2. One shared **warm speckled cream paper** (`#F5F1E8` or `#F7F5EC`) paired with a deep, saturated **editorial accent ink** from the same hue family.

### Preset A: Coastal Mineral (`coastalMineral`)
- `tintedPrimary`: `#7397B1` (Dusty Slate Blue)
- `tintedSecondary`: `#699798` (Muted Sage Teal)
- `tintedDeep`: `#597096` (Muted Slate Indigo)
- `creamPaper`: `#F5F1E8` (Warm Archival Cream)
- `creamPaperAlt`: `#F7F5EC` (Soft Ivory)
- `creamInk`: `#1D5A70` (Deep Ocean Teal)
- `creamInkMuted`: `#2A657A`
- `tintedInk`: `#FFFFFF`
- `tornBacking`: `#DDDAD1`

### Preset B: Botanical Plum (`botanicalPlum`)
- `tintedPrimary`: `#3F2F48` (Deep Aubergine)
- `tintedSecondary`: `#B17277` (Dusty Mauve Rose)
- `tintedDeep`: `#3F2F48` (Deep Aubergine)
- `creamPaper`: `#F5F1E8` (Warm Archival Cream)
- `creamPaperAlt`: `#F7F5EC` (Soft Ivory)
- `creamInk`: `#4B3553` (Deep Plum Ink)
- `creamInkMuted`: `#5B4463`
- `tintedInk`: `#FFFFFF`
- `tornBacking`: `#DCD9D0`

### Safe Palette Expansion
When a topic calls for another emotional register (e.g., architecture, craft, culinary, ecology), derive a new preset following the exact same tonal math:
- **Forest Sage**: tinted `#3B5249`, `#7B8F7E`, `#2E423B`; cream `#F5F1E8`; cream ink `#29463B`.
- **Warm Terracotta**: tinted `#9E6352`, `#6C5249`, `#7D5144`; cream `#F6F1E7`; cream ink `#5C3429`.
- **Avoid**: Pure neon accents, pure `#000000` black grounds, stark `#FFFFFF` digital backgrounds on interior slides, or high-saturation primary colors.

## Surface & Craft Tokens

- **Speckled paper flecks**:
  - Cream surfaces: warm taupe/ochre organic flecks (`#8A7D68` at `0.14–0.38` opacity, `#625645` at `0.14–0.38` opacity, `#C4B79F` at `0.18–0.34` opacity) sized `1.0px–6.6px` (irregular ellipses), ~`175` deterministic flecks per slide plus a delicate low-frequency paper tooth overlay (`opacity: 0.06`).
  - Tinted surfaces: tone-on-tone dark flecks (`#0E1318` at `0.14–0.34` opacity) + occasional soft fiber specks (`#FFFFFF` at `0.08–0.19` opacity) plus subtle paper tooth (`opacity: 0.08`).
- **Progress bar**:
  - On tinted paper: track `rgba(255, 255, 255, 0.24)`, fill `#FFFFFF`.
  - On cream paper: track `accentInk` at `0.18` opacity, fill `accentInk` at `0.48` opacity.
- **Halo-ring bullet marker**:
  - Outer halo: `28px × 28px` circle (`rgba(255,255,255,0.24)` on tinted; `accentInk` at `0.18` on cream).
  - Inner core dot: `11px × 11px` circle (`#FFFFFF` on tinted; `accentInk` at `0.55` on cream).
  - Connected timeline stem: `1.5px` width, `rgba(255,255,255,0.34)` on tinted (`accentInk` at `0.26` on cream), connecting dot center to dot center only.
- **Polaroid print frame**:
  - Border: `16px` crisp warm-white frame (`#FAFAF7` or `#FFFFFF`), `borderRadius: 0px` (sharp physical print corners).
  - Shadow: subtle contact shadow `0 10px 26px rgba(18, 22, 26, 0.18)` on tinted paper, `0 8px 22px rgba(32, 28, 24, 0.12)` on cream paper.
- **Frosted scotch tape**:
  - Size: `~210–270px` wide × `54–66px` tall, tilted `-2°` to `+4°` across the print's upper edge.
  - Material: translucent frosted acetate (`rgba(248, 247, 244, 0.28)` base with soft diagonal highlight gradient `rgba(255,255,255,0.34)` → `rgba(255,255,255,0.08)`), subtle serrated torn short ends, hairline outer highlight `1px solid rgba(255,255,255,0.26)`.
- **Torn deckle bottom edge**:
  - Height: `~46–64px` from bottom canvas edge, backing color `#DDDAD1`, jagged organic tear contour with crisp `1.5px` white fiber ridge and `0 3px 6px rgba(24, 22, 18, 0.16)` drop shadow cast downwards onto the backing strip.
