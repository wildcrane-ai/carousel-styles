---
name: warm-explainer
description: Quiet, hand-touched animated editorial explainer carousel style on warm paper — large serif headlines, clean sans body, self-drawing clay felt-marker strokes, soft shadow cards, and procedural watercolor/dashed data graphics with deterministic PNG still and seamless MP4 loop export for 4:5 (Instagram) and 3:4 (Xiaohongshu).
---

# warm-explainer — Warm Animated Editorial Explainer

A transferable, magazine-grade animated explainer carousel design system on warm archival paper. It distills an editorial visual and motion language—generous warm paper, crisp serif/sans hierarchy, a single clay felt-marker accent, soft borderless cards, and grain-textured watercolor or fine dashed data marks—that adapts freely to any subject (science, habits, finance, design, culture, product, or craft) without locking decks into fixed page sequences or domain-specific UI props.

## Positioning & Boundaries

- **Editorial tone**: Quiet, warm, hand-touched, with ≥50% untouched paper or faint ruled grid on every slide.
- **Target ratios**: `4:5` (`1080×1350`, Instagram & default) and `3:4` (`1080×1440`, Xiaohongshu portrait).
- **Structure follows the story**: Choose your own slide count (typically 5–8 slides) and pick only the layout archetypes that fit your argument. Never force a fixed 8-page template or import domain-specific UI chrome (no chat prompt boxes, send buttons, or multiplayer cursor badges).
- **Soft density compass**: Guide density through whitespace ratio, clear focal contrast (one idea per slide), and at most 3 type sizes per slide—never hard character caps.
- **Seamless deterministic motion**: Every live slide is a pure function of time (`window.seek(t)`), looping smoothly (`enter → hold at stillAt → return`) while remaining a complete, self-contained infographic at any frozen frame.

## Core Style Rules

- **Paper & color restraint**: Warm paper `#F6F3EC` (plain for narrative/editorial pages, `45px` faint ruled grid for structured/data pages), near-black ink `#1C1B19`, muted `#77746D`, and clay `#D9775A` appearing **at most twice per slide**. Semantic color comes only from desaturated watercolor wash hues (`stone`, `lavender`, `sky`, `amber`, `sage`) and the calm `#6E9E86` takeaway card.
- **Hand-touched focal trace**: Give most slides one quiet human trace drawn by `markerInk`—a tapered felt-marker arrow, underline, circle, margin bracket, or thread connecting soft cards—so even without text the deck reads as warm editorial craft.
- **Detail over bulk**: Prefer `1.5px` layered semi-transparent dashed lines, grain-textured watercolor bars/tiles with darker rims, hairlines, and wide soft shadows over heavy borders, gradients, neon, or crowded boxes.
- **Complete first paint**: Headlines, kickers, legends, and base structure stay anchored at full legibility. Live previews begin at `stillAt` so thumbnails and first paint read immediately as finished slides.

## Workflow

1. **Design the narrative arc**: Pick 5–8 complementary page archetypes from [Layout & rhythm](references/layout-rhythm.md) that naturally express your topic—mix editorial, comparison, data, and breather slides rather than repeating one layout.
2. **Copy `primitives/` locally**: Copy `primitives/` beside your `.tsx` slides so relative imports resolve cleanly; fonts load automatically from open-source CDNs via `primitives/fonts.css` with system fallbacks.
3. **Author runnable `.tsx` slides**: Each slide exports `export const previewCanvas = { width, height }` and renders `<WarmPage>` with declarative `scene` layers and composable primitives. See [examples/01-cover.tsx](examples/01-cover.tsx), [examples/02-watercolor-bars.tsx](examples/02-watercolor-bars.tsx), and [examples/03-closing.tsx](examples/03-closing.tsx).
4. **Export stills & seamless MP4 loops**: Run `node scripts/render-slides.mjs --slides <slide-dir> --out <out-dir> --video` to render deterministic PNG stills at `stillAt` and 30 fps H.264 seamless MP4 loops (`--page <n>` for one slide; omit `--video` for stills only).
5. **Audit every slide**: Check ≥50% open warm paper, phone-thumbnail legibility, clay ≤2 appearances, natural EN/ZH spacing, zero off-topic UI chrome, and clean loop closure.

## Skill Contents

- [Layout & rhythm](references/layout-rhythm.md) — Composable page archetypes, flexible swipe arcs, and soft density rules.
- [Design tokens](references/tokens.md) — Warm paper, ink, clay restraint, watercolor palette, spacing, and shadows.
- [Motion & seamless loops](references/motion-loops.md) — Pure `window.seek(t)` runtime, 6 general-purpose kinetic layers, timings, and PNG/MP4 export.
- [EN-to-ZH typography](references/typography-zh.md) — Serif/sans stacks, Chinese optical scale & spacing, and `4:5` → `3:4` adaptation.
- [Imagery & procedural craft](references/imagery.md) — Procedural Canvas 2D rules, avoid list, and visual anchor [style-board.webp](assets/style-board.webp).
- [Coverage & boundaries](references/coverage.md) — Blind-verified archetypes, supported variants, and scope limits.
- `primitives/` — Composable TSX building blocks (`tokens.ts`, `WarmPage.tsx`, `typography.tsx`, `motifs.tsx`, `engine-source.ts`, `fonts.css`, CDN font stylesheet).
- `scripts/render-slides.mjs` — Headless Chrome + ffmpeg deterministic PNG still & seamless MP4 exporter.
- `examples/` — Minimal runnable `.tsx` examples (`01-cover.tsx`, `02-watercolor-bars.tsx`, `03-closing.tsx`).

## Live Demo & WildCrane Studio

- **Live demo**: [Warm Animated Explainer on WildCrane](https://wildcrane.ai/templates/carousels/warm-explainer).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
