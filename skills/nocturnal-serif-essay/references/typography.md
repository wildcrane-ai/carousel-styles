# Typography

## Bundled Font Stack

Bundle and load authentic **EB Garamond** (SIL OFL 1.1) from `primitives/fonts/` via `primitives/fonts.css` (imported automatically by `NocturnalCanvas`):

```ts
fontSerif: "'EB Garamond', 'Garamond', 'Hoefler Text', 'Georgia', 'Songti SC', 'Noto Serif CJK SC', serif"
```

- **Why bundled EB Garamond**: System fallbacks like Baskerville introduce harsh hairline contrast, blobby bold strokes, and stiff italics that break the quiet Renaissance book voice. Bundling local `.woff2` (`400`, `400 italic`, `600`, `600 italic`, `700`) guarantees identical old-style humanist letterforms offline across every renderer.
- **Numerals & smoothing**: Set `fontVariantNumeric: 'lining-nums proportional-nums'`, `WebkitFontSmoothing: 'antialiased'`, and `MozOsxFontSmoothing: 'grayscale'` so crisp white serif strokes stay razor-sharp on `#000000`.

## Calibrated Optical Scale (`1080×1350`)

| Role | Size | Weight | Line Height | Tracking | Ink | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Cover display | `96px` (`88–104`) | `400` | `1.06` | `-0.015em` | `#F5F4F0` | Commanding 2-line sentence-case title |
| Cover subtitle | `42px` (`40–44`) | `400` | `1.32` | `-0.004em` | `#F5F4F0` | Bright primary ink, never dim gray |
| Specimen title | `80px` (`72–94`) | `400` | `1.06` | `-0.015em` | `#F5F4F0` | Bottom-aligned beside portrait plate |
| Pull-quote | `64px` (`60–68`) | `400 italic` | `1.28` | `-0.006em` | `#F5F4F0` | True calligraphic EB Garamond italic |
| Aphorism / thesis | `62px` (`58–66`) | `400` | `1.30` | `-0.008em` | `#F5F4F0` | Vertically centered single passage |
| Slide lead heading | `58px` (`54–62`) | `400` | `1.16` | `-0.010em` | `#F5F4F0` | 1–2 lines opening essay/framework slides |
| Closing reflection | `45px` (`42–48`) | `400` | `1.32` | `-0.005em` | `#F5F4F0` | Final synthesis below recap rows |
| Body prose | `41px` (`39–43`) | `400` | `1.38` | `-0.002em` | `#F5F4F0` | Authoritative phone-scale reading voice |
| Compact list prose | `37px` (`36–38`) | `400` | `1.34` | `0em` | `#F5F4F0` | Used when 6–8 lead-in rows share one slide |
| SemiBold lead-in / bridge | `37–41px` | `600` | inherit | inherit | `#FFFFFF` | Refined SemiBold (`600`), never heavy `800` |
| Italic metadata | `39px` | `400 italic` | `1.30` | `0em` | `#F5F4F0` | Creator, origin, or place line |
| Attribution / subtitle | `30px` | `400` | `1.36` | `0em` | `#E4E2DC` | Clean, high-legibility secondary note |

## Typographic Discipline

- **Sentence case always**: Avoid ALL CAPS headings; old-style serifs breathe best in natural sentence case (often ending lead headings with a period when framed as complete thoughts).
- **Smart punctuation**: Use real typographic apostrophes (`’`), curly quotes (`“ ”`), and en/em dashes (`–`, `—`).
- **Tight editorial leading**: Keep body leading at `1.36–1.40` (not loose `1.5+`) so 3–4 paragraphs read as cohesive blocks while paragraph gaps (`34–38px`) create unmistakable rhythm.
- **Hanging numbers**: Numbered steps (`1. 2. 3.`) use a fixed `52px` marker column so wrapped lines align strictly under the first letter of the sentence.

## Cross-Script Mapping (EN → ZH)

When adapting decks to Chinese or bilingual copy:

- **Font stack**: Lead with `'Songti SC', 'Noto Serif SC', 'Source Han Serif SC', 'STSong'` paired with bundled `'EB Garamond'` for Latin terms and numerals.
- **Optical scaling**: Reduce Chinese sizes ~10–12% (`82px` cover, `50px` lead, `36px` body) and open `line-height` to `1.58–1.64` with `0.02em` tracking so dense Hanzi glyphs breathe on `#000000`.
- **Emphasis**: Replace CJK italics with upright quote marks (`「…」`) or slightly larger optical size on breathers, and keep SemiBold (`600`) for inline lead-ins.
