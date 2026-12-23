# Typography

Typography is the primary architectural material of this style. Every referenced family, weight, and style is bundled offline in `primitives/fonts/` and declared via CSS `@font-face` in `primitives/fonts.css` (imported automatically by `primitives/fonts.tsx` and `primitives/frame.tsx`)—never ES-import `.woff2` files directly in TypeScript and never rely on unbundled web links or silent system-font fallbacks.

## Bundled Offline Font Stack

| Logical Family | Bundled Files (`primitives/fonts/`) | Weights / Styles | Role |
| --- | --- | --- | --- |
| `KansoSans` | `Inter-Regular.woff2`, `Inter-Medium.woff2`, `Inter-SemiBold.woff2`, `Inter-Bold.woff2`, `NotoSans-Italic.woff2` | `400`, `500`, `600`, `700`, `400 italic` | Primary Latin neo-grotesk for display headlines, editorial prose, indices, and metadata |
| `KansoCJK` | `SourceHanSans-Light.woff2`, `SourceHanSans-Regular.woff2`, `SourceHanSans-Bold.woff2` | `300`, `400`, `700` (with `vert`/`vrt2` OpenType tables) | Upright vertical CJK columns, crimson seals, corner concept tags, and full Chinese/Japanese cross-script support |

**Rule**: Only use weights that exist in the table above (`400`/`500`/`600`/`700` for `KansoSans`; `300`/`400`/`700` for `KansoCJK`). Never request `200`, `800`, or `900`, which would trigger synthetic faux weights or silent fallback.

## Optical Scale & Hierarchy (`1080 × 1440`)

| Role | Family | Weight | Size | Line-Height | Tracking | Color |
| --- | --- | --- | --- | --- | --- | --- |
| Cover Hero (Editorial Plate Split) | `KansoSans` | `700` | `112–136px` | `0.94` | `-0.042em` | `#BC2623` |
| Cover Hero (Typographic Ma / Grid) | `KansoSans` | `700` | `124–164px` | `0.94` | `-0.045em` | `#BC2623` |
| Cover Kicker | `KansoSans` | `400` / `500` | `30–38px` | `1.15` | `-0.02em` | `#0E0E0E` |
| Cover Subtitle (Editorial Plate) | `KansoSans` | `400` | `30–36px` | `1.2` | `-0.02em` | `#0E0E0E` |
| Cover Subtitle (Typographic Ma) | `KansoSans` | `400` | `52–64px` | `1.06` | `-0.03em` | `#0E0E0E` |
| Interior Gallery / Principle Heading | `KansoSans` | `400` | `82–94px` | `1.02` | `-0.035em` | `#0E0E0E` |
| Interior Split-Tone Heading | `KansoSans` | `400` / `500` | `70–80px` | `1.02` | `-0.035em` | Line 1 `#0E0E0E`, Line 2 `#BC2623` |
| Interior Museum Plate Heading | `KansoSans` | `700` | `46–54px` | `1.12` | `-0.025em` | `#0E0E0E` |
| Editorial Body | `KansoSans` | `400` | `26–28px` | `1.42` | `-0.01em` | `#0E0E0E` |
| Top-Left Index (`#01`) / Crimson Era Kicker | `KansoSans` | `500` | `22–24px` | `1.0` | `0.01em` | `#0E0E0E` or `#BC2623` |
| Darkroom Closer Kicker | `KansoSans` | `500` | `26px` | `1.2` | `-0.01em` | `#DE3D38` |
| Darkroom Closer Display | `KansoSans` | `700` | `86–96px` | `0.98` | `-0.035em` | `#FFFFFF` |
| Darkroom Closer Subline | `KansoSans` | `500` | `23–25px` | `1.38` | `-0.01em` | `rgba(255,255,255,0.86)` |

### Key Craft Nuance: Regular vs. Bold Display
- On **Gallery Bento** and **Geometric Principle** interior slides, use **Regular (`400`)** at large scale (`76–94px`) with tight negative tracking (`-0.035em`). This creates the unmistakable understated Japanese-Swiss gallery poise—heavy `700` everywhere feels loud and commercial.
- Reserve **Bold (`700`)** for: (1) massive crimson cover hero titles, (2) compact Museum Plate headlines sitting under large photography (`46–54px`), (3) vertical crimson seal stamps, and (4) the white Darkroom Closer headline.

## Cross-Script CJK & Vertical Typography

This style works seamlessly in **English with CJK accents** as well as **Chinese- or Japanese-primary decks**:

- **Vertical Editorial Column (`writing-mode: vertical-rl; text-orientation: upright`)** — always placed in an open margin corner completely clear of Latin headlines:
  - *Delicate Margin Variant (`editorial`)* (Editorial Plate Cover upper-right): `KansoCJK` **Regular (`400`)** or **Light (`300`)**, `26–32px`, `letter-spacing: 0.14em`, `#0E0E0E`. Keep to `4–6` concise ideographs naming the monograph subject.
  - *Crimson Seal Variant (`stamp`)* (Typographic Ma Cover lower-right or Editorial Cover upper-right): `KansoCJK` **Bold (`700`)**, `46–54px`, `letter-spacing: 0.06em`, `#BC2623`. Compact `3–4` ideographs echoing a traditional *hanko*/editorial colophon.
- **Bottom-Right Corner Concept Tag**: `KansoCJK` **Regular (`400`)**, `24–28px`, `letter-spacing: 0.06em`, `#0E0E0E`. Displays a `2–4` character thematic term (e.g. `靜寂`, `結構`, `吸音`) or short Latin tag when purely English.
- **Chinese / Japanese Primary Body Decks**:
  - Switch display and body stacks to `'KansoCJK', 'KansoSans', sans-serif`.
  - Keep Chinese/Japanese display tracking slightly tighter than default (`-0.01em` to `0.02em`, never `-0.045em` which collides CJK glyphs), and increase body `line-height` to `1.58–1.65` with slightly smaller `font-size` (`25–27px`) so line density preserves gallery whitespace.
  - Avoid mixed full-width/half-width spacing jitter; use clean full-width CJK punctuation (`，`, `。`, `「」`) in CJK sentences.
