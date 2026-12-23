# Design Tokens

Normalized to a `1080×1350` (`4:5`) primary canvas, with proportional vertical expansion for `1080×1440` (`3:4`).

## Surface & Ink Palette

| Token | Hex | Role |
| :--- | :--- | :--- |
| `paper` | `#F4EFEB` | Primary warm archival paper surface for interior slides and light covers (acceptable range `#F4EFEB`–`#F5F0ED`). |
| `obsidian` | `#000000` | Pure ink-black canvas for full-bleed pull quotes and dark-cover text bands. |
| `darkPlate` | `#0E0E0F` | Matte charcoal-black illustration ground for dark split art and film-grain plates. |
| `inkOnLight` | `#000000` | All text, bold emphasis, and underlines on warm paper and muted color covers. Never use grey body copy. |
| `inkOnDark` | `#FFFFFF` | All text, quote glyphs, underlines, and attributions on pure black surfaces. Hierarchy comes from scale and weight, never low opacity. |
| `numeralAccent` | `#FE592B` | Vermilion-orange reserved **exclusively** for numbered list ordinals (`1.`, `2.`, `3.`). Never apply to body text or titles. |

## Safe Muted Cover Tones (Color-Block Variant)

Keep saturation low-to-medium and lightness high enough for `>= 7:1` contrast with pure `#000000` ink:

| Token | Hex | Mood |
| :--- | :--- | :--- |
| `coverSage` | `#9BA87C` | Literary, botanical, philosophical essays |
| `coverSlate` | `#8F9FA8` | Science, history, systems essays |
| `coverOchre` | `#C7AE7E` | Architecture, archaeology, craft essays |
| `coverClay` | `#BE8F7E` | Culture, psychology, biography essays |

## Grid, Margins & Geometry

- **Left reading rail**: Locked at `80px` (`7.4%` of `1080px`) across all left-aligned covers, interior prose, numbered cards, and black pull quotes.
- **Right margin**: `80px` minimum safety margin; ragged-right prose measure targets `860–920px` (leaving `80–160px` natural breathing on the right).
- **Top margin**: `128–140px` on warm-paper reading slides and black pull quotes; `44–56px` inside bottom text halves of horizontal splits.
- **Bottom margin**: `72–88px` minimum safe margin for attributions and cover bylines; `3:4` (`1080×1440`) allocates the extra `+90px` to illustration height or bottom breathing room rather than enlarging text.
- **Radii, borders & shadows**: Strictly `0px` corners, `0` strokes, `0` box shadows on all layout containers and split media bands.

## Surface Texture

- **Warm paper**: Clean matte flat `#F4EFEB` with optional ultra-subtle grain (`opacity <= 0.03`); never heavy distressed parchment or vignette edges.
- **Color-block covers & dark plates**: Subtle fine print/film grain (`opacity 0.04–0.07` via lightweight SVG noise overlay) helps collage plates settle naturally into the page.
