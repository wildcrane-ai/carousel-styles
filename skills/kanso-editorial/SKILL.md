---
name: kanso-editorial
description: Minimalist Japanese-Swiss editorial gallery carousel style combining expansive white negative space (ma), zero-collision vermilion-crimson and black tight-tracked neo-grotesk typography, upright vertical CJK accents and crimson stamps, razor-sharp museum photo plates, asymmetric rounded Bento galleries, minimal black-and-crimson geometric diagrams, and an inverted black darkroom closer. 日式极简杂志图文风格、留白美学、红黑瑞士平面排版、纵排汉字装饰、几何图解与画廊轮播技能包。
---

# Kanso Editorial

A serene, museum-grade editorial carousel system fusing **Japanese spatial restraint (*ma*)** with **Swiss neo-grotesk precision**. Every slide reads like a printed Tokyo exhibition monograph: stark gallery white space, zero-collision crimson-and-black typographic clarity, crisp vertical CJK editorial accents tucked cleanly into open margins, razor-sharp archival photography, minimal geometric diagrams, and an inverted pure-black closing monolith.

## Supported Ratios

- **Primary**: `3:4` portrait (`1080 × 1440`) — default for all decks.
- **Secondary**: `4:5` portrait (`1080 × 1350`) — supported with proportionally tighter vertical breathing room.

## Core Visual Rules

- **Three-ink discipline**: Anchor every light slide on pure gallery white (`#FFFFFF`) or warm archival paper (`#FAF8F5`), deep archival black ink (`#0E0E0E`), and one signature vermilion-crimson accent (`#BC2623`). Reserve pure black (`#000000`) exclusively for the darkroom closing slide and selective high-contrast visual tiles.
- **Zero-collision typographic clarity**: Keep display headlines completely unobstructed on clean gallery space. **Never draw lines, axes, bars, or geometric strokes across or through titles or subtitles.** Every graphic element—vertical CJK column, photo plate, or diagram—occupies its own calm spatial zone with clear breathing room.
- **Generous negative space (*ma*)**: Keep 40–65% of the canvas open on covers and 25–45% open on interior slides. Let one clear focal idea carry each slide—no clutter, drop shadows, gradient fills, or decorative pill badges.
- **Signature motifs, zero account noise**: Preserve the style's recurring motifs—editorial plate split covers, vast typographic *ma* covers with vertical crimson CJK seals, delicate top-right upright CJK columns, quiet top-left `#01` index markers or crimson era kickers, bottom-right CJK/concept corner tags, asymmetric rounded Bento galleries, sharp-cornered museum photo plates, and minimal black-and-crimson geometric diagrams. Leave the bottom-left corner strictly empty (never add creator handles, fake brand logos, or "link in bio" spam).
- **Exact optical weight contrast**: Use **Regular (`400`)** at large display scale for calm interior headings (`78–94px`), **Bold (`700`)** for crimson cover anchors and museum-plate headlines, and **Light (`300`)** / **Regular (`400`)** / **Bold (`700`)** for upright vertical CJK columns and seals. Fonts load automatically from open-source CDNs via `primitives/fonts.css` with system fallbacks.
- **Real plates + tonal contrast in collages**: Whenever a slide features photography, objects, or architecture, use real or AI-generated text-free photographic plates—never hand-drawn SVG illustrations as photo stand-ins. Inside Bento galleries, alternate photographic plates with crisp typographic specimen cards and dark-ground contrast tiles.

## Usage Steps

1. **Choose deck structure freely**: Select slide count (typically 5–8 slides), cover archetype, and interior cadence to fit the topic's narrative arc—never reskin an existing example slide-for-slide. See [Layout & Rhythm](references/layout-rhythm.md).
2. **Copy `primitives/` locally**: Copy `primitives/` beside your slide `.tsx` files so relative imports (`./primitives`) and CDN font loading work out of the box.
3. **Prepare visual plates**: Follow [Imagery](references/imagery.md) to supply or generate up to 3 cohesive, text-free photographic plates in an `assets/` folder beside the slide `.tsx` entries, and pass them as plain relative string URLs (e.g. `src="./assets/plate-01.png"`)—never ES-import binary image or font files in `.tsx`.
4. **Author and export each slide**: Export `export const previewCanvas = { width: 1080, height: 1440 }` (or `1350` for `4:5`) and wrap content in `<GalleryFrame>` (or `<DarkroomCloserFrame>` for the finale). Render each slide at its declared canvas size to PNG using headless Chromium (or `npm run render -- --slides <dir> --out <out-dir>` if working inside a clone of the repository).
5. **Audit at thumbnail and full scale**: Verify 1-second silhouette, zero line-over-text collisions, crisp typography weights, high value contrast across Bento tiles, zero clipping, and zero bottom-left watermark noise.

## Bundled References & Primitives

- [Layout & Rhythm](references/layout-rhythm.md) — Zero-collision cover archetypes, interior repertoire, swipe cadence, and density balance.
- [Design Tokens](references/tokens.md) — Exact hex palette, spacing grid, stroke weights, corner-radius grammar, and safe expansion.
- [Typography](references/typography.md) — Open-source Latin & CJK font stack (CDN + system fallback), optical scale, tracking, and vertical CJK rules.
- [Imagery](references/imagery.md) — Photographic plate art direction, Bento contrast composition, and reusable generation prompts.
- [Coverage](references/coverage.md) — Verified slide archetypes, signature motifs, and out-of-scope boundaries.
- `primitives/` — Self-contained TSX primitives (`tokens.ts`, `fonts.tsx`, `fonts.css`, `frame.tsx`, `motifs.tsx`, `typography.tsx`, `media.tsx`).
- `examples/` — Verified 6-slide `3:4` (`1080×1440`) English editorial sample carousel (`01-cover.tsx` to `06-closer.tsx` importing `../primitives`, plus compressed WebP sample plates).

## Live Demo & WildCrane Studio

- **Live demo**: [Kanso Editorial on WildCrane](https://wildcrane.ai/templates/carousels/kanso-editorial).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
