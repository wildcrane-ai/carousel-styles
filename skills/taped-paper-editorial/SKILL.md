---
name: taped-paper-editorial
description: Tactile speckled-paper editorial carousel style (4:5 portrait) combining atmospheric macro-photo covers, alternating muted matte tinted and warm flecked-cream paper spreads, slim top progress bars, calm regular-weight geometric sans typography, translucent halo-ring bullet lists and connected vertical timelines, torn deckle paper edges, and tilted white-bordered Polaroid prints with frosted scotch tape or semicircular photo cutouts. 斑点纸纹编辑图文风格、拍立得贴纸拼贴、柔和微距封面、顶部进度条、光晕圆点清单、撕边纸张与半圆裁切摄影轮播技能包。
---

# Taped Paper Editorial

A calm, tactile **4:5 editorial guide carousel** system built around physical paper warmth and restrained geometric clarity. Every deck opens on a serene full-bleed atmospheric macro cover and unfolds across alternating **muted tinted speckled paper** and **warm flecked cream paper** spreads—linked by a slim top progress bar, airy regular-weight geometric sans typography, halo-ring bullet markers, and organic photographic prints held down with frosted scotch tape or crisp semicircular cutouts.

## Supported Ratios

- **Primary**: `4:5` portrait (`1080 × 1350`) — default for all decks.
- **Secondary**: `3:4` portrait (`1080 × 1440`) — supported by expanding the lower photographic collage breathing room while keeping the top progress bar and header rhythm fixed.

## Core Visual Rules

- **Alternating tactile paper cadence**: After the atmospheric macro cover, alternate interior slides between **muted matte tinted paper** (crisp white `#FFFFFF` ink) and **warm flecked cream paper** (`#F5F1E8`, deep deck-accent ink). Every interior canvas carries organic recycled-paper flecks and subtle fibrous tooth—never flat digital fills or harsh monochrome TV noise.
- **Calm optical weight hierarchy**: Keep display headlines at **Medium (`500`)** or **Regular (`400`)** at generous scale (`94–102px`, tight `-0.028em` tracking)—never shouty ultra-bold `700/800` headlines. Pair with quiet uppercase kickers (`32px`, `500`), legible body lead copy (`38px`, `400`), and halo-dot bullet points (`36px`, `400`). Do not shrink interior headlines or body text below these defaults.
- **Continuous top progress bar**: Anchor every interior slide with a `9px` pill-rounded progress bar at the top safe margin (`y: 98px`), advancing proportionally through the deck and reaching `100%` on the closing slide.
- **Signature collage & crop repertoire**: Preserve the style's tactile print motifs—tilted white-bordered Polaroid prints (`16px` crisp white frame) bleeding off corners with frosted translucent scotch tape, torn-paper bottom edges on select cream spreads, D-shaped left-facing semicircular photo cutouts beside a connected vertical halo-dot timeline, and dual overlapping prints at the base.
- **Real photographic plates only**: Use real or AI-generated text-free photography for the macro cover and all Polaroid/cutout prints—never substitute flat SVG illustrations, cartoon icons, or wireframe boxes.
- **Zero account or platform noise**: Leave corners and footers completely clean—no creator handles, brand watermarks, avatars, pill badges, swipe-button chrome, or legal disclaimers on slides.

## Usage Steps

1. **Plan a topic-native deck**: Choose slide count (`5–8` slides), color preset (or a cohesive custom palette), and interior archetype sequence to fit the topic's natural arc—never copy a fixed slide-for-slide template. See [Layout & Rhythm](references/layout-rhythm.md).
2. **Copy `primitives/` locally**: Copy `primitives/` next to your slide `.tsx` entry files so relative imports (`./primitives`) resolve cleanly; `DM Sans` fonts load automatically from open-source CDNs via `primitives/fonts.css` with system fallbacks.
3. **Prepare cohesive photographic plates**: Follow [Imagery](references/imagery.md) to supply or generate up to 3 cohesive, text-free photographic plates in an `assets/` folder beside the slides (e.g., 1 atmospheric macro cover + 2 warm natural-light editorial plates that can be framed across varied crops and print angles), referenced as plain relative string URLs (`"./assets/cover.png"`). Never ES-import binary image or font files in `.tsx`.
4. **Author standalone slides**: Export `export const previewCanvas = { width: 1080, height: 1350 }` from each slide `.tsx` file. Keep slides purely stateless (no hooks, no `on*` prop names). Wrap interior slides in `<SpeckledPaperFrame>` with `<ProgressBar>`, `<Kicker>`, `<DisplayTitle>`, and the chosen collage/list primitives from `./primitives`.
5. **Audit at thumbnail and full scale**: Verify 1-second silhouette, alternating tinted/cream rhythm, loaded `DM Sans` weights (`400`/`500`/`600`), realistic frosted tape and paper flecks, crisp photographic crops, and zero text overlap or clipping.

## Bundled References & Primitives

- [Layout & Rhythm](references/layout-rhythm.md) — Cover lockup, 6 interior collage archetypes, alternating paper cadence, and density guidance.
- [Design Tokens](references/tokens.md) — Color presets, safe palette expansion, paper flecks, torn-edge geometry, progress bar, and frame spacing.
- [Typography](references/typography.md) — Open-source `DM Sans` font stack (CDN + system fallback), optical weights, scale, tracking, and optional cross-script guidance.
- [Imagery](references/imagery.md) — Atmospheric macro cover direction, warm editorial print art direction, crop/tilt rules, and reusable generation prompts.
- [Coverage](references/coverage.md) — Verified slide archetypes, signature motifs, and out-of-scope boundaries.
- `primitives/` — Self-contained TSX primitives (`tokens.ts`, `fonts.css`, `paper.tsx`, `progress.tsx`, `typography.tsx`, `lists.tsx`, `photos.tsx`, `index.ts`) with CDN `DM Sans` font loader.
- `examples/` — Verified 6-slide `4:5` sample deck (`.tsx` slides importing `../primitives`, plus compressed WebP photographic plates in `examples/assets/`).

## Live Demo & WildCrane Studio

- **Live demo**: [Taped Paper Editorial on WildCrane](https://wildcrane.ai/templates/carousels/taped-paper-editorial).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
