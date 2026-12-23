# Typography

The signature calm of this style relies on a **bundled offline geometric-humanist sans-serif (`Plus Jakarta Sans`) set at confident Medium (`500`) prose weight and SemiBold (`600`) cover/index weight**, paired with deep warm charcoal-espresso ink (`#2F2C2D`) so every slide reads crisply at mobile scale without thin, washed-out strokes or loud display shouting.

## Font Stack (100% Offline-Safe)

Never load remote web fonts (`@import url(...)` or `<link>`); `primitives/Canvas.tsx` imports `primitives/fonts.css`, which loads the bundled SIL Open Font License variable `.woff2` files from `primitives/fonts/` offline.

```css
--font-latin: 'Plus Jakarta Sans', 'Avenir Next', sans-serif;
--font-cjk: 'PingFang SC', 'Source Han Sans SC', 'Noto Sans SC', 'Hiragino Sans GB', sans-serif;
--font-essay: 'Plus Jakarta Sans', 'Avenir Next', 'PingFang SC', 'Source Han Sans SC', 'Noto Sans SC', 'Hiragino Sans GB', sans-serif;
```

- Why this stack: `Plus Jakarta Sans` delivers circular geometric bowls, single-story `a`/`g`, generous x-height, and sturdy Medium (`500`) / SemiBold (`600`) optical stroke mass that stays crisp on warm matte paper across both retina and mobile feeds.

## Optical Scale (at `1080px` Canvas Width)

| Role | Size | Weight | Line-Height | Tracking | Alignment & Case |
| --- | --- | --- | --- | --- | --- |
| Cover title | `64px` | `600` | `1.38` (~88px) | `-0.02em` | Centered, Title Case, 1–3 lines |
| Body essay prose | `47px` | `500` | `1.72` (~81px) | `-0.012em` | Centered, sentence case, 4–7 lines |
| Numbered index (`1.`, `2.`) | `48px` | `600` | `1.20` | `-0.01em` | Centered, `34px` gap above paragraph |
| Secondary reflection (below hairline) | `43px` | `500` | `1.72` | `-0.01em` | Centered, 2–4 lines |
| Closing aphorism | `48px` | `500` | `1.70` | `-0.012em` | Centered, narrower measure (`730px`) |

## Typographic Discipline

- **Firm Medium–SemiBold discipline (`500`–`600`)**: Keep body prose at sturdy `500` (Medium) and cover titles / numeral indices at `600` (SemiBold) for effortless mobile legibility. Never drop down to wispy `300`/`400` weights, and never escalate into heavy `700`/`800` shouting, inline keyword bolding, ALL-CAPS banners, or highlighter boxes.
- **Proper punctuation**: Always use typographic apostrophes (`’`), curly quotes (`“”`), and clean en/em dashes when needed.
- **Balanced centered lines**: Apply `textWrap: 'balance'` so centered paragraphs avoid awkward single-word bottom lines.
- **No decorative badges or kickers**: Never prepend uppercase category pills, hashtags, or slide-count headers above the essay text.

## Cross-Script Mapping (English to Simplified Chinese)

When authoring Chinese or bilingual decks in this style:

- **Optical weight & size**: Set Chinese body prose at **`44px`** (`weight: 500` Medium, `line-height: 1.82`, `letter-spacing: 0.025em`) and Chinese cover titles at **`58px`** (`weight: 600` SemiBold, `line-height: 1.42`, `letter-spacing: 0.02em`) using `PingFang SC` / `Source Han Sans SC` / `Noto Sans SC`.
- **Measure & punctuation**: Keep Chinese body measure around `740px` (`~16–18` characters per line, 4–6 lines per slide) with full-width Chinese punctuation (`，。、；：“”`) and thin spacing around inline Latin terms or numerals.
- **Aspect ratio breathing**: On `3:4` (`1080×1440`) Chinese decks, keep vertical padding generous (`>= 260px`) rather than enlarging font size or stacking extra paragraphs.
