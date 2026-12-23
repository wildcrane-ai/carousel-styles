# EN-to-ZH Typography Mapping

Transferring a Swiss Regular-weight neo-grotesque system from English to Chinese requires careful optical adjustment: Chinese glyphs have higher ink density per em-square than Latin letters, so naïve bolding or Latin-level negative tracking makes headlines look heavy, muddy, or collided.

## Font Stack Pairing

```ts
export const FONT_STACK = {
  sans: '"Helvetica Neue", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Source Han Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
  mono: '"JetBrains Mono", "SF Mono", "PingFang SC", monospace',
};
```

- **Latin first, CJK neo-grotesque second**: `"Helvetica Neue"` / `"Inter"` handles numerals (`01`, `02`), English terms, and `vs.` with authentic Swiss geometry; `"PingFang SC"` / `"Noto Sans SC"` / `"Hiragino Sans GB"` renders Chinese with neutral, geometric sans strokes free of calligraphic flair.
- **Avoid**: Song/Ming serif fonts (breaks the Swiss studio mood), rounded/cute display fonts, or Heavy/Black (`700–900`) weights.

## Weight & Optical Scale Mapping (`1080w` Canvas)

| Role | English Reference | Chinese Adapted | Why |
| --- | --- | --- | --- |
| Cover display headline | `84–96px`, `400`, `-0.045em`, `lh 1.04` | `76–86px`, `400`, `-0.025em`, `lh 1.14` | CJK glyphs fill the full em box; slightly smaller size and wider line-height preserve airy Swiss sharpness without looking bulky. |
| Numbered display header (`01 标题`) | `80–88px`, `400`, `-0.04em`, `lh 1.05` | `70–78px`, `400`, `-0.02em`, `lh 1.12` | Keeps `01` and CJK title optically balanced on one baseline; use `font-variant-numeric: tabular-nums`. |
| Step bottom statement (`27%` rail) | `52–58px`, `400`, `-0.035em`, `lh 1.08` | `46–52px`, `400`, `-0.015em`, `lh 1.24` | Prevents stroke crowding across 3–4 lines of Chinese while keeping the monumental editorial voice. |
| Top-split header (`01 标签` + 右侧说明) | `34–38px`, `400`, `-0.03em`, `lh 1.15` | `32–34px`, `400`, `-0.01em`, `lh 1.32` | Clean scannability above dense 2+3 photo grids. |
| Spec section key (`Method` / `参数`) | `34–38px`, `400`, `-0.025em`, `#737373` | `30–32px`, `400`, `0em`, `#737373` | Subtle structural marker; never bold or uppercase-boxed. |
| Spec body paragraph | `34–38px`, `400`, `-0.025em`, `lh 1.24` | `30–32px`, `400`, `-0.005em`, `lh 1.48` | Chinese prose needs `1.45–1.52` leading for comfortable mobile swipe reading. |
| Photo corner caption | `28–34px`, `400`, `-0.025em`, `#FFFFFF` | `26–30px`, `400`, `0em`, `#FFFFFF` | Crisp legibility on photography without heavy drop shadows; `22–24px` inside compact 3-up bottom tiles. |
| Brand wordmark | `26–32px`, Part 1 `600` + Part 2 `400` | `24–30px`, Part 1 `600` + Part 2 `400` | Only place semi-bold (`600`) appears in the entire system. |

## CJK-Specific Polish Rules

- **Never use `700` bold on Chinese headlines**: Weight `400` (`Regular`) is the signature look. If a bright photo background reduces contrast on a cover, add a gentle `rgba(0,0,0,0.28)` localized gradient behind the text region rather than increasing font weight.
- **Mixed CJK / Latin spacing**: Insert a thin space (`0.2em` or normal space) around inline English terms, numerals, and units (e.g., `01 光线控制`, `24mm 与 50mm 对比`, `v2.4 参数`), never cramped directly against CJK strokes.
- **Punctuation balance**:
  - Use full-width Chinese punctuation (`，`, `。`, `：`, `「」`) in Chinese body prose.
  - Omit trailing periods on short cover headlines, numbered headers (`01 结构对比`), and photo corner labels (`俯拍视角`); keep clean periods on multi-sentence editorial statements and bottom step takeaways (`numbered-step`, `closing-cta`) to match the original editorial cadence.
  - Set `textWrap: 'pretty'` or adjust line breaks/phrasing on display headlines, `SplitHeader` descriptions, and `SpecBlock` paragraphs so no orphan 1-character line (`单字成行`) dangles at the end of a block.
- **Numerals**: Always pair zero-padded `01`–`09` with `fontVariantNumeric: 'tabular-nums'` and tight tracking (`-0.04em`), separated from the Chinese title by a generous visual gap (`0.35em` inline in `dual-compare` / `multi-grid-showcase`, or full `27%` column jump in `numbered-step`).

## `4:5` (`1080 × 1350`) to `3:4` (`1080 × 1440`) Adaptation

When porting a deck to Xiaohongshu `3:4` (`+90px` vertical height):
- Keep horizontal margins (`44–52px`), alignment rails (`27%`, `45%`), and font sizes identical so mobile legibility remains razor-sharp.
- Absorb the extra `90px` into **vertical breathing room and photo height**:
  - `numbered-step` / `tile-bleed-statement`: distribute `+50px` above and `+40px` below the center stage.
  - `dual-compare` / `comparison-cover` / `multi-grid-showcase`: let `flex: 1` photo grids grow vertically by `90px` naturally.
  - `spec-breakdown` / `closing-cta`: keep the extra height as clean lower negative space—never add extra paragraphs to fill it.
