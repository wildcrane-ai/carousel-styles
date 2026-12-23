# Typography

The visual signature of this style is its **three-track typographic system** paired with **two-tier inline emphasis**. Every role is strictly separated—never collapse them into one font or mix cover bold-serif into interior prose.

## Font Stacks (Bundled Offline `.woff2`)

All three Latin font families are bundled locally under `primitives/fonts/` and loaded via `primitives/fonts.css` (imported automatically by `SlideFrame`). Never rely on remote CDN `@import` URLs or fall back to old-style system serifs like Baskerville or Times:

- **Editorial Serif (Display, Cover & Interior Prose)**: `'IBM Plex Serif', Georgia, serif` (SIL OFL, bundled `300`, `400`, `700`, `400 italic`) — modern high-x-height editorial serif with crisp flat unbracketed serifs and clean ball terminals. Use Light (`300`) for display lead-outs, pull quotes, and airy cover headlines; Regular (`400`) for sustained interior prose; Bold (`700`) strictly for cover H1 emphasis; and Italic (`400 italic`) for cover decks and cited book titles.
- **Prose Inline Sans**: `'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif` (SIL OFL, bundled `400`, `700`) — metric-matched grotesque companion used strictly at Bold (`700`) for inline emphasis inside interior serif prose (and `400` for non-italic role sub-lines).
- **Condensed Display Sans**: `'Barlow Condensed', 'Arial Narrow', sans-serif` (SIL OFL, bundled `700`, `800`) — tall, high-impact condensed sans (`800`) used for display lead-out punches, pull-quote emphasis, numbered list headings, and uppercase bylines.

## Optical Scale (1080×1350 & 1080×1440)

| Role | Family & Weight | Size | Line Height | Tracking & Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Cover H1 (Left)** | IBM Plex Serif `300` (+ Serif `700` accent word) | `72–76px` | `1.14–1.17` | `-0.02em`; 2–3 lines max, sentence case preferred. Bold accent stays **serif**, never sans. |
| **Cover H1 (Centered Light)** | IBM Plex Serif `300–400` (+ Serif `700` accent phrase) | `58–62px` | `1.16–1.20` | `-0.015em`; 2 lines above centered diagram. |
| **Cover Deck** | IBM Plex Serif `400 italic` | `30–34px` | `1.28–1.32` | `34–40px` below H1; 1–2 lines. |
| **Cover Byline** | Italic `By ` + Barlow Condensed `800` uppercase | `26–28px` | `1.15` | `+0.08em` tracking; `28–34px` below deck. |
| **Interior Prose** | IBM Plex Serif `400` | `41–45px` | `1.36–1.40` | `-0.008em`; ragged right, ~38–44 chars/line (`44px` standard, `41px` compact 5–7 line blocks). |
| **Prose Inline Bold** | IBM Plex Sans `700` | `0.92–0.94×` surrounding prose (`38–42px`) | Inherit | Optical x-height match prevents vertical line-height jitter. |
| **Display Lead-out** | IBM Plex Serif `300` | `68–72px` | `1.20–1.24` | `-0.018em`; follows prose after `60–66px` gap (~1.6× prose scale). |
| **Black Pull Quote** | IBM Plex Serif `300` (`#FFFFFF`) | `66–70px` | `1.22–1.25` | `-0.015em`; 5–8 lines, `36–42px` below oversized quote glyph. |
| **Display / Quote Punch** | Barlow Condensed `800` | `1.03–1.05×` surrounding display (`70–74px`) | Inherit | `-0.005em`; include trailing punctuation (`?`, `!`, `.`) inside the punch span (`why not?`). |
| **Numbered List Title** | Barlow Condensed `800` | `62–66px` | `1.10` | Ordinal digit `#FE592B` + space + `#000000` title; `38–44px` above prose. |
| **Quote Attribution** | Barlow Condensed `800` uppercase + sub-line | `34–38px` / `28–30px` | `1.18` | Name `+0.08em`; source book in IBM Plex Serif `italic` or role in IBM Plex Sans `400`. |

## Underline & Quote Glyph Micro-Craft

- **Continuous solid underline**: `text-decoration: underline`, `text-decoration-thickness: 2.25px` (prose) or `3.2px` (display/quote), `text-underline-offset: 6px` (prose) or `7.5px` (display/quote), `text-decoration-skip-ink: none`, same color as ink (`#000000` or `#FFFFFF`).
- **Semantic separation**: Underline marks the setup or factual premise; bold sans or condensed sans delivers the conclusion or turn. Never combine underline + bold on the same span.
- **Opening quote glyph (`“`)**: Solid geometric twin-block opening mark (`~76px` wide × `70px` tall) rendered as crisp vector geometry at `x=80px` on black pull quotes—never a thin system curly quote.

## Cross-Script Mapping (EN → ZH)

When producing Chinese or mixed EN/ZH carousels:

- **Serif prose & display**: `'Noto Serif SC', 'Songti SC', 'STSong', serif` (`400` for prose, `300–400` for display lead-outs and pull quotes; bold Songti `700` for cover H1 accent words).
- **Inline bold sans**: `'Source Han Sans CN', 'Noto Sans SC', 'PingFang SC', sans-serif` (`700`) at `0.94×` surrounding Songti size (CJK square boxes need less downscaling than Latin x-height).
- **Display punch & numbered titles**: `'Source Han Sans CN', 'Noto Sans SC', 'PingFang SC', sans-serif` (`900` Heavy) at `1.00–1.02×` display size with slight tightening (`-0.02em`) to preserve the dense, sculptural contrast of Latin condensed black.
- **Optical rhythm**: Reduce body font size by `~8–10%` (`40–44px` for prose, `62–68px` for display/quotes), increase line-height slightly (`1.45–1.50` prose, `1.32–1.38` display), keep `18–22` Chinese characters per line, and add `0.15em` hair spacing around inline Latin numerals/words. Use full-width CJK punctuation (`，。？！`) and omit oblique faux-italics on Chinese decks (use light Songti at `30–32px` instead).
