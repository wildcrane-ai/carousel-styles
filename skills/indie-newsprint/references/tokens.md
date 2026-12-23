# Design Tokens

All values mirror `primitives/tokens.ts` and `primitives/textures.ts`.

## Canvas & Print Grid

- **Default (`3:4`)**: `1080 × 1440 px` (Instagram vertical & Xiaohongshu portrait).
- **Compact (`4:5`)**: `1080 × 1350 px` (reduce vertical gaps and photo heights by ~60–90px while preserving `104px` horizontal margins).
- **Horizontal margins**: `104px` left and right (`872px` inner print column).
- **Vertical frame**: Masthead starts at `y = 96px`; bottom rule / credits sit ~`84–92px` above the bottom edge.
- **Line & border weight**: `2px solid #181715` on rules, framed boxes, bordered photos, and circular medallions; `1px solid rgba(24,23,21,0.22)` for internal list dividers.
- **Corner radius**: Strictly `0px` on all cards, boxes, and rectangular photos. Only `CircularMedallion` uses `50%`. Zero drop shadows on paper surfaces.

## Paper Surfaces & Ink Roles

| Role | Token | Hex / Value | Usage |
| --- | --- | --- | --- |
| Primary newsprint | `COLORS.newsprint` | `#EBEAE7` | Text essays, story+photo pages, medallions (paired with subtle SVG paper grain + broadsheet wash) |
| Warm framed stock | `COLORS.warmStock` | `#F3F1EC` | Framed modular covers and boxed broadsheet closings |
| Print inset white | `COLORS.cardWhite` | `#FFFFFF` | Inside `2px` ink-bordered headline/callout boxes |
| Primary ink | `COLORS.ink` | `#181715` | Headlines, mastheads, rules, box borders |
| Reading prose ink | `COLORS.inkBody` | `#201F1C` | Multi-paragraph editorial body text |
| Credit metadata | `COLORS.inkMuted` | `#5B5954` | Tiny dual bottom credits and colophon notes |
| Photo overlay ink | `COLORS.white` | `#FFFFFF` | Mastheads, display headlines, and summaries over full-bleed photos |

## Thematic Retro-Warm Accents (Pick One Per Deck)

Choose **one** swatch from `ACCENTS` per carousel to color the cover deck box, optional brush highlight, or closing callout banner:

| Key | Swatch (`bg`) | Text (`ink`) | Brush (`brush`) | Editorial Mood |
| --- | --- | --- | --- | --- |
| `marigold` | `#EFC24B` | `#181715` | `#DF9E1D` | Retro print, culture, design, history |
| `tangerine` | `#EA7D24` | `#FFFFFF` | `#EA7D24` | Energetic editorial highlight, civic action |
| `forest` | `#2F5D4E` | `#F5F3EE` | `#2F5D4E` | Architecture, nature, craft, heritage |
| `sky` | `#84CFE9` | `#181715` | `#2C8EB3` | Science, environment, urbanism, clear reporting |
| `terracotta` | `#D6694A` | `#FFFFFF` | `#D6694A` | Warm humanities, essays, food & craft |
| `sage` | `#A5C2A2` | `#181715` | `#5D855A` | Quiet research, wellness, slow living |

## Surface Restraint

- **No flat ungrained fills on reading pages**: Always render through `<NewsprintPage>` so subtle broadsheet fiber texture stays visible without muddying text contrast.
- **No gradients on paper boxes**: Solid ink-bordered swatches only; gradients are reserved exclusively for photographic legibility scrims (`COLORS.scrimTop`, `COLORS.scrimBottom`).
