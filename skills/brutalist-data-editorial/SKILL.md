---
name: brutalist-data-editorial
description: Editorial data neo-brutalist carousel style pairing flat monochromatic pop/noir canvases, Regular neo-grotesk headlines with tonal per-line highlight strips, and borderless sharp white cards grounded by hard zero-blur offset shadows.
---

# Brutalist Data Editorial

Distills data journalism and trend reports into bold, high-contrast 4:5 editorial carousels. A flat monochromatic canvas carries generous negative space, a wide-tracked uppercase eyebrow, calm Regular-weight neo-grotesk headlines with tonal rectangular keyword highlights, and borderless sharp-cornered white cards anchored by solid zero-blur offset drop shadows.

## Supported Ratios

- **Primary**: `4:5` portrait (`1080×1350`) — canonical layout geometry and all measurements below.
- **Adaptable**: `3:4` (`1080×1440`) and `1:1` (`1080×1080`) — preserve `72px` horizontal margins and `16px` hard shadow offsets; adjust vertical whitespace above/below cards rather than shrinking typography below readable thresholds.

## Core Rules

1. **Flat monochromatic fields only**: Never use gradients, glassmorphism, soft drop shadows, or background grain on interior slides. Alternate surface value between adjacent slides (e.g., saturated lavender ↔ soft lilac, or pure black ↔ mid-charcoal) to pace swipe transitions.
2. **Borderless sharp white cards + hard offset shadow**: Every interior data/checklist/quote card is pure `#FFFFFF` with `0px` outer corner radius and **`0px` outer border** (no black outline stroke). Ground it strictly with a zero-blur bottom-right offset shadow (`16px 16px 0 #000000` on color/charcoal canvases; `20px 20px 0 #747273` on `#000000` pure-black canvases).
3. **Calm Regular display type + ExtraBold cover**: Set interior headlines in Neo-Grotesk **Regular (`400`)** with tight tracking (`-0.025em`) — never bold interior statements. Reserve ExtraBold/Black (`800–900`) all-caps solely for the full-bleed cover title.
4. **Tonal per-line highlight strips**: Emphasize key phrases with sharp `0px`-radius rectangular fills stepped within the **same hue** as the canvas (deeper coral on blush, pale lilac on saturated lavender, saturated lavender on pale lilac, mid-gray on black). Use a trimmed vertical gradient strip (`padding: 0 10px`, `line-height >= 1.24`) so multi-line highlights preserve a crisp hairline gap and never occlude descenders (`g`, `y`, `p`, `j`, `q`) from adjacent lines.
5. **Authentic visual mediums**: Use continuous edge-to-edge full-height (`100%`) editorial photography for the cover (no horizontal table cliff or hard black footer band; finish with a smooth multi-stop bottom-up gradient scrim) and 1-bit monochrome ink + halftone stipple artwork for the closing slide. Never draw fake photos or human/scene illustrations with hand-coded SVG.
6. **Strip source props**: Omit platform UI chrome, watermarks, fixed report titles, and mascot art. Keep every slide focused on one data beat or editorial claim.

## Usage Steps

1. Choose one cohesive tonal family from [references/tokens.md](references/tokens.md) (one main hue plus its stepped surface/highlight pair, or the noir/charcoal pair) and a slide rhythm from [references/layout-rhythm.md](references/layout-rhythm.md) tailored to your topic's actual argument count (do not force a fixed slide count).
2. Copy `primitives/` into the slide directory beside your `.tsx` slide files so every slide uses local relative imports (`./primitives/...`).
3. Author each slide as a standalone `.tsx` entry exporting `export const previewCanvas = { width: 1080, height: 1350 }` and a default React component.
4. Prepare text-free visual plates per [references/imagery.md](references/imagery.md) (cover editorial photograph + optional closing monochrome ink/stipple spot art) and place them beside your slides using relative paths.
5. Check hierarchy, per-line highlight contrast, whitespace balance, and zero clipping across all slides.

## Bundled References & Primitives

- [Layout & Rhythm](references/layout-rhythm.md) — Slide archetypes, top/bottom flip rules, swipe cadence, and density discipline.
- [Design Tokens](references/tokens.md) — Curated palettes, tonal expansion formula, grid margins, card/shadow geometry, and dark-mode inversion.
- [Typography](references/typography.md) — Font stacks, optical sizes at `1080×1350`, weights, tracking, and per-line highlight mechanics.
- [Imagery & Data Craft](references/imagery.md) — Cover photography direction, scrim specs, 1-bit halftone closing art, and chart/pie/checklist craft rules.
- [Coverage & Boundaries](references/coverage.md) — Verified archetypes, motifs, and out-of-scope boundaries.
- [Primitives](primitives/tokens.ts) — Reusable TSX building blocks (`tokens.ts`, `SlideFrame.tsx`, `Typography.tsx`, `BrutalCard.tsx`, `DataModules.tsx`, `Media.tsx`).
- [Examples](examples/) — Blind-verified 6-slide 4:5 sample carousel (`01-cover.tsx` through `06-closing.tsx`).

## Live Demo & WildCrane Studio

- **Live demo**: [Brutalist Data Editorial on WildCrane](https://wildcrane.ai/templates/carousels/brutalist-data-editorial).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
