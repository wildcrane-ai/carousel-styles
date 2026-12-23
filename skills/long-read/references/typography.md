# Bilingual Typography (EN & EN-to-ZH, Dual-Font Editorial Mode)

Print authority comes from tight, confident neo-grotesque headlines (`Inter Tight`) paired either with matching crisp sans prose (briefings & op-eds) or classic editorial serif prose (`Source Serif 4` / Songti) for investigative features and structured dossiers.

## Font Stacks

- **Sans display & default prose**:
  - **English (`FONTS.en`)**: `"Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif` — bundled SIL OFL 1.1 `Inter Tight` variable woff2 (`primitives/fonts/`) provides condensed headlines, tight op-ed body, true italics, and tabular numerals offline.
  - **Chinese (`FONTS.zh`)**: `"Inter Tight", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", sans-serif` — renders Latin words, dates, and ratios in `Inter Tight` while falling back to clean humanist CJK sans.
- **Optional editorial serif prose (Investigative Feature & Dossier mode)**:
  - **English (`FONTS.serifEn`)**: `"Source Serif 4", Georgia, "Times New Roman", serif` — bundled SIL OFL 1.1 `Source Serif 4` variable woff2 (400–700 regular + italic) for authoritative narrative prose, bold case lead-ins, and italic legal/title citations.
  - **Chinese (`FONTS.serifZh`)**: `"Source Serif 4", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "STSong", serif` — pairs modern Chinese book Songti prose against bold Heiti (`FONTS.zh`) headlines and section labels.

## Type Scale Comparison (at 1080px width)

| Role | English (`lang="en"`) | Chinese (`lang="zh"`) | Notes |
| --- | --- | --- | --- |
| Centered cover display | `60px` / `700` / LH `1.06` / LS `-0.032em` | `60px` / `700` / LH `1.24` / LS `-0.02em` | 2–3 balanced lines |
| Photo cover display | `58px` / `700` / LH `1.04` / LS `-0.03em` | `60px` / `700` / LH `1.22` / LS `-0.02em` | Crisp white over dark scrim |
| Photo cover subtitle | `28px` / `700` / LH `1.22` / LS `-0.015em` | `28px` / `700` / LH `1.36` / LS `0em` | `36–46px` below photo display |
| Article / entry headline | `50px` / `700` / LH `1.08` / LS `-0.03em` | `48px` / `700` / LH `1.24` / LS `-0.018em` | Tight left-aligned thesis |
| Statement / stat callout | `44px` / `700` / LH `1.10` / LS `-0.028em` | `42px` / `700` / LH `1.26` / LS `-0.018em` | Mid-essay turn or stat headline |
| Dossier section label | `31px` / `700` / LH `1.16` / LS `-0.022em` | `31px` / `700` / LH `1.32` / LS `-0.01em` | Sans label over serif prose |
| Sans body prose | `30px` / `400` / LH `1.26` / LS `-0.014em` | `30px` / `400` / LH `1.54` / LS `0.005em` | Briefings & op-eds |
| Serif body prose | `29px` / `400` / LH `1.28` / LS `-0.005em` | `30px` / `400` / LH `1.56` / LS `0.01em` | Investigative features & dossiers |
| Inline op-ed pull quote | `66px` / `700` / LH `1.06` / LS `-0.032em` | `54px` / `700` / LH `1.24` / LS `-0.02em` | Embedded mid-essay quote |
| Dark closing quote | `60px` / `700` / LH `1.08` / LS `-0.032em` | `52px` / `700` / LH `1.28` / LS `-0.02em` | Deep `192px` horizontal margins |
| Hairline meta strip | `24px` / `700` italic serif / LH `1.20` | `24px` / `700` upright serif / LH `1.34` | `1px solid #111110` box |
| Wrapped running header | `18px` / `700` / LH `1.08` / LS `-0.02em` | `19px` / `700` / LH `1.30` / LS `0em` | Max `300px` wide, top-left |
| Inline `//` running header | `20px` / `700` / LH `1.16` / LS `-0.02em` | `20px` / `700` / LH `1.30` / LS `0em` | Single line ending in ` //` |
| Corner tag | `26px` / `700` / LS `-0.01em` | `24px` / `700` / LS `0.06em` | 1–2 short words, `0px` box |
| Masthead / source | `15px` (`0.45em`) / `14px` (`0.07em`) | `17px` (`0.32em`) / `15px` (`0.04em`) | Wide-tracked signature & citation |

## Dual-Font & EN-to-ZH Optical Rules

- **Strict role separation in dual-font mode**: Headlines, running headers, statistical callouts, and `DossierSection` labels always stay tight bold sans (`Inter Tight` / Heiti). Only reading prose, `HairlineMetaStrip`, `DossierEntryList`, and map captions switch to editorial serif (`Source Serif 4` / Songti).
- **Looser vertical leading for CJK**: Open Chinese headlines to `1.22–1.26` and body paragraphs (both sans and Songti) to `1.54–1.60` so square CJK glyphs breathe cleanly.
- **No synthetic CJK italics**: Never apply `font-style: italic` to Chinese subheads, reflective paragraphs, or metadata strips. `Prose italicEn`, `Subhead italicEn`, `BulletList`, and `HairlineMetaStrip` automatically stay upright in `lang="zh"` and rely on crisp bold weight (`600–700`) for emphasis.
- **Mixed-script spacing & tabular numerals**: Keep `font-variant-numeric: tabular-nums` active; keep Chinese numeral-unit phrases tight (`200米`, `70%`, `12年`) and add natural spaces around embedded multi-letter Latin names.

## 4:5 → 3:4 Vertical Breathing Adaptation

`3:4` (`1080×1440`) adds `+90px` over `4:5` (`1080×1350`). Spend that vertical air on generous margins and spacing rather than extra paragraphs:

- Increase top margin (`92px → 106px`) and protected footer floor (`172px → 184px`).
- Open header-to-headline gaps (`+8px`) and paragraph gaps (`+4px` to `+6px`).
- On photo splits, halftone plates, and highlight maps, scale plate max-height proportionally (`+40–60px`) so visual balance holds across both ratios.
