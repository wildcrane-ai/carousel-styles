# Typography

All measurements target `1080×1350`. The voice pairs **cool, restrained Regular-weight neo-grotesk statements** with **technical wide-tracked monospace eyebrows** and **heavy uppercase cover headlines**.

## Font Stacks

Use **100% offline-safe local font stacks** (never inject remote `@import url(...)` CDN fonts, which break offline headless rendering):

- **Display & Body (Neo-Grotesk)**: `"Inter", "Neue Haas Grotesk Display Pro", "Helvetica Neue", Arial, sans-serif`
- **Eyebrow (Wide-Tracked Neo-Grotesk)**: `"Inter", "Helvetica Neue", Arial, sans-serif` at weight `500`, uppercase, `+0.11em` tracking (avoid slab-serif Courier fallbacks)
- **Technical Metadata (Monospace)**: `"Menlo", "Monaco", "Consolas", ui-monospace, monospace`
- **Cover Title (Heavy Neo-Grotesk)**: `"Inter", "Helvetica Neue", Arial, sans-serif` at weight `800–900`

## Type Scale & Hierarchy (`1080×1350`)

| Role | Font Family | Size | Weight | Line Height | Tracking | Case & Align |
|---|---|---|---|---|---|---|
| **Cover Title** | Neo-Grotesk | `74px` | `900` | `1.04` | `-0.025em` | `UPPERCASE`, center |
| **Cover Eyebrow / Brand** | Neo-Grotesk | `22px` | `500` | `1.2` | `+0.16em` | `UPPERCASE`, center |
| **Cover Subtitle** | Neo-Grotesk | `20px` | `500` | `1.2` | `+0.16em` | `UPPERCASE`, center |
| **Interior Eyebrow** | Wide-tracked Sans | `24px` | `500` | `1.1` | `+0.11em` | `UPPERCASE`, left |
| **Interior Headline (Chart / Quote / Checklist)** | Neo-Grotesk | `66px` | **`400`** | `1.26` | `-0.025em` | Sentence case, left |
| **Big-Stat Headline (Standard / Flipped)** | Neo-Grotesk | `62px` | **`400`** | `1.26` | `-0.025em` | Sentence case, left |
| **Bottom-Anchored Statement** | Neo-Grotesk | `64px` | **`400`** | `1.26` | `-0.02em` | Sentence case, left |
| **Closing CTA Prompt** | Neo-Grotesk | `64px` | **`400`** | `1.24` | `-0.02em` | Sentence case, center (`text-wrap: balance`) |
| **Card Chart Title** | Neo-Grotesk | `31px` | `700` | `1.20` | `-0.015em` | Sentence case, left |
| **Card Chart Subtitle / Source** | Neo-Grotesk | `20px` / `14px` | `400` | `1.35` | `0em` | Sentence case, `#666666` |
| **Big-Stat Pie Numeral** | Neo-Grotesk | `176px` | `600` | `1.0` | `-0.035em` | Tabular numerals, center |
| **Checklist Item** | Neo-Grotesk | `37px` | `400` | `1.24` | `-0.02em` | Sentence case, left (4–6 words max per row) |

## Per-Line Rectangular Highlight Grammar

1. **Weight stays `400`**: Highlighted words do not switch to bold—contrast comes purely from the rectangular tonal backdrop.
2. **Sharp corners (`border-radius: 0px`)**: Never use pill or rounded highlight chips.
3. **Descender-safe per-line strip**: Never flood an inline span with opaque `backgroundColor` + vertical padding, which collides with and occludes descenders (`g`, `y`, `p`, `j`, `q`) from the line above. Keep `line-height >= 1.24` (`1.26` default) and paint the strip via a trimmed vertical gradient (`background-image: linear-gradient(to bottom, transparent 11%, <highlightBg> 11%, <highlightBg> 96%, transparent 96%)`, `padding: 0 10px`, `box-decoration-break: clone`) so every descender stays 100% unobstructed and consecutive wrapped highlight lines preserve a crisp `~8–10px` canvas gap.
4. **Restraint**: Highlight `1` decisive phrase (`2–6` words) per headline or statement slide. Over-highlighting destroys the calm editorial cadence.
5. **Tabular numerals**: Enable `font-variant-numeric: tabular-nums` on all chart axes, value badges, and big-stat percentages.
