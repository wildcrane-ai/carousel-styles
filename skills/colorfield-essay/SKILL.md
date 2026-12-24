---
name: colorfield-essay
description: Serene, text-first contemplative essay carousel Style Skill combining matte mid-century color-field covers (2:1 split geometry or inset archival monochrome plates) with uninterrupted warm parchment or tinted paper reading slides, open-source Plus Jakarta Sans Medium/SemiBold typography, deep warm charcoal ink, and complete self-contained narrative arcs at 4:5 or 3:4. 色块人文长文、人文心理长文、情绪色块图文、纯色底长文、极简文字轮播、以文为主图为辅、站内写透长文、静谧书页排版、图文风格。
---

# Colorfield Essay Carousel

A calm, book-like, **text-first** editorial carousel style built around matte paper canvases, restrained mid-century color-field artwork on the cover, and uninterrupted centered prose slides with zero social-media chrome.

## Positioning & Ratios

- **Voice & density**: Contemplative, text-rich essays, psychological reflections, cultural observations, and personal frameworks. Words are the undisputed hero; visuals serve only as a quiet opening anchor (or at most one restrained interior accent).
- **Self-contained arc**: Every carousel delivers a complete, standalone essay from opening tension to quiet resolution inside the deck itself. Never end with link-in-bio teasers, follow prompts, logos, handles, or pagination bars.
- **Supported ratios**:
  - **4:5 canonical (`1080×1350`)**: Default proportion with an exact 2:1 cover split (`900px` visual stage / `450px` title band).
  - **3:4 tall (`1080×1440`)**: Keeps the same centered horizontal margins and a proportional `940px` / `500px` cover split.

## Core Non-Negotiable Rules

1. **Zero UI chrome**: No watermarks, handles, slide numbers in corners, swipe arrows, card borders, drop shadows, or background grain textures.
2. **Confident Medium–SemiBold weight (`500`–`600`)**: Use the open-source `Plus Jakarta Sans` variable font (loaded via CDN with system fallback)—`500` (Medium) for body prose and `600` (SemiBold) for cover titles and standalone numeral indices (`1.`, `2.`, `3.`)—for crisp mobile legibility. Never use wispy `300`/`400` weights, heavy `700`/`800` shouting, inline keyword bolding, ALL-CAPS banners, highlighter boxes, or bullet icons.
3. **Deep warm charcoal ink on matte paper**: Set all text in warm charcoal-espresso (`#2F2C2D`) on warm parchment (`#F4EADE`) or a single cohesive muted paper tint (`#E5D0BF`, `#DDE3D7`, `#DEE4E6`) — never pure `#000000` on `#FFFFFF`.
4. **Quiet visual restraint**: Limit artwork to the cover's upper two-thirds (either a flat matte gouache geometric composition or an inset sharp-cornered monochrome archival plate) and, optionally, one minimal interior motif or small plate in longer decks.
5. **Unbound essay pacing**: Choose slide count and layout mix to fit the argument (typically 5–9 slides), giving each slide one complete, breathable prose movement (~35–65 English words or ~70–130 Chinese characters).

## Usage Steps

1. Copy `primitives/` beside your slide `.tsx` files so relative imports (`./primitives`) resolve cleanly; fonts load automatically from open-source CDNs via `primitives/fonts.css` with system fallbacks.
2. Export `export const previewCanvas = { width: 1080, height: 1350 };` (or `1080×1440` for 3:4) from each slide entry.
3. Choose one cover route (`colorfield` geometric split or `inset-plate` monochrome mat) and commit the body slides to a cohesive matte paper surface (optionally shifting gently between two adjacent warm tints only at a major chapter turn).
4. Write complete, self-contained prose across slides—opening premise, numbered or unnumbered developments, optional reflection turn, and a brief aphoristic closing slide.

## Bundled References & Primitives

- [Layout & Rhythm](references/layout-rhythm.md) — Slide archetypes, swipe cadence, unbound pacing, and self-contained density rules.
- [Design Tokens](references/tokens.md) — Exact matte paper surfaces, gouache cover pigments, warm charcoal ink, margins, and ratio geometry.
- [Typography](references/typography.md) — Bundled `Plus Jakarta Sans` stack, optical sizes, `500`/`600` weight discipline, and EN-to-CJK mapping.
- [Imagery](references/imagery.md) — Matte color-field SVG geometry and inset archival monochrome plate routes.
- [Coverage](references/coverage.md) — Verified slide archetypes mapped to real example files, plus out-of-scope boundaries.
- [TSX Primitives](primitives/index.ts) — Copy-ready `Canvas`, `CoverSlide`, `EssaySlide`, `GeometricMotifs`, and `tokens.ts`.

## Live Demo & WildCrane Studio

- **Live demo**: [Colorfield Essay on WildCrane](https://wildcrane.ai/templates/carousels/colorfield-essay).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
