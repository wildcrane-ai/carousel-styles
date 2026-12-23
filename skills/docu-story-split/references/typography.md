# Typography & Scale (English-First)

Isolated previews render completely offline without external web-font CDNs. Every font stack prioritizes crisp locally available condensed poster sans and neutral grotesque faces, with graceful fallbacks across macOS, Windows, and Linux.

## Offline Font Stacks

| Role | Visual Mood | Offline Cross-Platform Font Stack |
| --- | --- | --- |
| **Cover Display** | Ultra-condensed Extra-Black uppercase poster sans | `'Barlow Condensed', 'DIN Condensed', 'Impact', 'Avenir Next Condensed', 'Helvetica Neue', sans-serif` |
| **Caption Narrative** | Clean neutral grotesque medium (cinema subtitle clarity) | `'Inter', 'Helvetica Neue', 'SF Pro Text', Arial, sans-serif` |
| **Editorial Callout & Data Display** | Tight geometric bold / extra-bold sans | `'Inter', 'Helvetica Neue', 'SF Pro Display', Arial, sans-serif` |
| **Archival / Editorial Serif** | Documentary print serif (optional for archival records or quote stages) | `'Georgia', 'Times New Roman', serif` |

## Optical Scale & Weight Calibration (`1080px` Base)

| Slot | Specs (`locale="en"`, default) | Rationale |
| --- | --- | --- |
| **Cover Headline** | `86px`, uppercase, `weight: 900`, `line-height: 1.02`, `letter-spacing: -0.01em`, max-width `936px` | Delivers unmistakable poster punch in 3–4 stacked lines without crowding the portrait's upper half |
| **Cover Metric Highlight** | Same scale (`86px`, `white-space: nowrap`) in `#3ECF8E` | Locks the emerald outcome metric as the single visual climax of the cover |
| **Cover Swipe Cue** | `28px`, `weight: 500`, `letter-spacing: 0` | Clean quiet prompt (`Swipe for the full story →`) anchored `30px` above the bottom edge |
| **Inner Caption Beats** | `33px`, `weight: 500`, `line-height: 1.35`, `letter-spacing: -0.005em` | Medium weight (`500`) avoids white-on-black halation swell (`700` blooms; `400` thins out) |
| **Hand-Drawn Callout Label** | `42–48px`, `weight: 800`, `line-height: 1.12`, `letter-spacing: -0.025em` | Keeps 2-line editorial annotations punchy and balanced beside curved ink arrows |
| **Editorial Card Headings** | `28–34px`, `weight: 800`, `line-height: 1.18` | Preserves scannable hierarchy inside charts, comparisons, and timelines |

## English Line-Break & Copy Craft

- **Spoken documentary cadence**: Write captions in short, declarative spoken sentences — think documentary voiceover, not press-release prose. Avoid nested clauses, semicolons, or marketing buzzwords.
- **Widow & orphan prevention**: At `33px` across the `996px` caption measure, one line comfortably fits ~52–58 Latin characters. **Never leave a single short word (widow, e.g., `night.` or `too.`) dangling alone on a second line** — tighten phrasing slightly to sit cleanly on 1 line, or balance naturally across 2 lines.
- **Protect key metrics**: Wrap compact highlighted figures or short key phrases with `<Highlight nowrap>` or `<CoverMetric>` so numbers and units (`92% SOLD OUT`, `$9 TICKETS`, `184 seats/night`) never split awkwardly across lines.
- **Avoid `text-wrap: pretty` in flex subtitle bars**: In headless Chromium rendering, `text-wrap: pretty` can under-report flex height and clip the final line of the black caption bar. Rely on clean phrasing instead.
- **Closing quotation**: On the final slide, place the subject's direct takeaway quote inside standard double quotes (`"..."`) on its own third beat for unmistakable documentary closure.

## Ratio Adaptation (`1:1` → `4:5` / `3:4`)

- Keep caption font size (`33px`), horizontal margins (`40px` left / `44px` right), and bottom baseline (`48px`) unchanged across `1:1`, `4:5`, and `3:4`.
- On taller `4:5` (`1080 × 1350`) or `3:4` (`1080 × 1440`) portrait canvases, let the **upper visual stage absorb the extra vertical height** (~70–75% of canvas) rather than stretching the pure-black bar with empty space.
- On taller covers, keep the primary photographic focal subject inside the upper 55% so the lower uppercase headline never collides with faces or key detail.

## Optional CJK Adaptation

`CoverSlide` and `SplitSlide` retain an optional `locale="zh"` optical preset (`74px` cover display, `31px` caption with `1.44` leading) when reusing the same system for Chinese stories. Default builds stay `locale="en"`.
