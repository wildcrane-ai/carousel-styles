# Typography

Every referenced font family and weight is bundled offline as `.woff2` inside `primitives/fonts/` and injected via `primitives/fonts.ts` (`@font-face`). Never rely on external CDNs or silent system-font fallback.

## Bundled Offline Font Stack

| Role | CSS Family | Bundled Weights | Files in `primitives/fonts/` |
|---|---|---|---|
| **Display & Quote Serif (CJK)** | `'DEM Serif'` | `700`, `900` | `NotoSerifSC-Bold.woff2`, `NotoSerifSC-Black.woff2` |
| **Display & Quote Serif (Latin)** | `'DEM Latin Serif'` | `700`, `900` | `PlayfairDisplay-Bold.woff2`, `PlayfairDisplay-Black.woff2` |
| **Handwritten Italic Kicker** | `'DEM Script'` | `400` | `LaBelleAurore-Regular.woff2`, `Caveat-Regular.woff2` |
| **Body & Manifesto Sans (CJK)** | `'DEM Sans'` | `300`, `400` | `NotoSansSC-Light.woff2`, `NotoSansSC-Regular.woff2` |
| **Body & Manifesto Sans (Latin)** | `'DEM Latin Sans'` | `300`, `400`, `500` | `Inter-Light.woff2`, `Inter-Regular.woff2`, `Inter-Medium.woff2` |

Compose font stacks with Latin primary + CJK fallback so mixed Chinese/English lines use exact bundled metrics for both scripts:
- **Serif stack**: `'DEM Latin Serif', 'DEM Serif', serif`
- **Script stack**: `'DEM Script', 'DEM Script Alt', cursive`
- **Sans stack**: `'DEM Latin Sans', 'DEM Sans', sans-serif`

## Optical Scale & Hierarchy (`1080×1350`)

| Element | Stack & Weight | Size | Line-Height | Tracking & Transform |
|---|---|---|---|---|
| **Cover Monumental Serif** | Serif `900` | `210px–256px` | `0.96` | `transform: scaleX(0.54–0.58)` vertically condensed; crisp `#F7F5F0`; use `AsymmetricCoverLockup` so left stacked lines and right hero fuse tightly without layout-box gaps |
| **Cover Secondary Serif** | Serif `700`/`900` | `84px–96px` | `1.06` | `transform: scaleX(0.70–0.74)` for asymmetric left column |
| **Cover Small Kicker** | Serif `700` | `38px–42px` | `1.15` | `transform: scaleX(0.74–0.76)`, subtle `0.04em` tracking |
| **Cover Handwritten Subhead** | Script `400` | `32px–38px` | `1.15` | Slight italic lean (`skewX(-4deg)`), optional descending opacity echo (`0.42`, `0.26`, `0.10`) |
| **Interior Quoted English Tag** | Script `400` | `52px–56px` | `1.12` | Wrapped in curly double quotes `“...”`, `#F0ECE3`, `skewX(-4deg)` |
| **Interior Bold Serif Quote** | Serif `700` / `900` | `64px–68px` | `1.28` | `letterSpacing: 0.01em`, `#F7F5F0`, `2–3` concise lines |
| **Interior Typewriter Body** | Sans `400` | `26px–27px` | `1.72` | `letterSpacing: 0.02em`, `rgba(236, 232, 224, 0.80)`, `3–5` lines |
| **Outro Thesis & Essay** | Sans `400` | `25px–27px` | `1.88` | `letterSpacing: 0.025em`, `#D7D3CA`, left-aligned inside `66%` centered column |
| **Outro English Manifesto** | Sans `400` / `500` | `22px–24px` | `1.4` | `textTransform: uppercase`, `letterSpacing: 0.11em`, `#E9E6DE` |

## Editorial Punctuation & Emphasis Rules

- **Crisp ASCII period `.`**: Interior bold Chinese serif quotes end with a sharp Latin period `.` (or `?` for questions) rather than a wide fullwidth `。`—creating an immediate editorial-magazine cadence.
- **Warm-peach highlight (`PeachHighlight`)**: Apply to **one** pivotal `2–6` character phrase inside a serif headline on `2–3` slides per deck (and optionally on the cover & its outro echo). Use plain highlight (`#F6D7C1` fill, `#121110` ink) or square-bracketed `[关键词]` for conceptual reframing.
- **No faux bold / no orphan lines**: Keep interior quotes to 2–3 balanced lines (`8–14` CJK chars or `4–7` English words per line) and avoid single-character trailing lines.
- **English-only deck adaptation**: When authoring a purely English deck, use `'DEM Latin Serif'` (`Playfair Display 700/900`) condensed with `scaleX(0.74)` for covers, `'DEM Script'` for quoted kickers, and `'DEM Latin Sans'` (`Inter 300/400/500`) for body and outro.
