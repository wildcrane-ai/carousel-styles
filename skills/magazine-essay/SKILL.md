---
name: magazine-essay
description: Print-magazine long-form essay carousel Style Skill on warm archival paper and pure black surfaces — literary serif prose punctured by bold sans keywords, continuous underlines, condensed display punches, and editorial collage or engraving plates at 4:5 or 3:4 in EN and ZH.
---

# Magazine Essay Carousel

A print-editorial Style Skill for intellectual essays, literary explainers, cultural criticism, and science features. It pairs calm warm-paper reading pages (`#F4EFEB`) with sudden solid-black pull quotes (`#000000`) and three-track typography: literary serif prose, regular-width bold sans inline emphasis, and tall ExtraBold condensed sans for display punches, numbered headings, and bylines.

## Supported Formats

- **Primary ratio**: `4:5` (`1080×1350`, classic magazine card proportion).
- **Secondary ratio**: `3:4` (`1080×1440`, adds `+90px` vertical breathing room for reading slides and illustration zones).
- **Languages**: English primary, with optical CJK mapping for Simplified/Traditional Chinese (`references/typography.md`).
- **Medium**: Static high-resolution slides (`.tsx` rendered to PNG).

## Core Rules

- **Three-track typography**: Never use one font for everything or substitute bold serif inside interior prose. Use same-family bold serif only inside cover H1s; use regular-width bold sans (`~0.91×` size) inside interior prose; use ExtraBold condensed sans inside display lead-outs, pull quotes, numbered headings, and uppercase bylines.
- **Two-tier inline semantics**: Reserve continuous solid underlines (`text-decoration-skip-ink: none`) for factual premises or setups, and bold sans / condensed sans for the core claim, twist, or emotional punch.
- **Pure ink, zero UI chrome**: Use pure `#000000` ink on light surfaces and pure `#FFFFFF` ink on black—never muddy grey body copy. Forbid slide counters, swipe arrows, pill tags, rounded cards, borders, drop shadows, or divider lines.
- **Top-weighted left anchor**: Lock left-aligned slides to an `80px` left margin and `128–140px` top anchor with natural ragged-right flow and generous bottom whitespace or illustration bleed.
- **Editorial art plates only**: Pair text with real or generated vintage-engraving collages, botanical/scientific diagram plates, or grainy monochrome surrealist spot art—never hand-drawn SVG stand-ins, stock photo grids, or glossy 3D renders.
- **Self-contained decks**: Close with an editorial synthesis or full-bleed black pull quote—never promo tails, subscription pitches, or external brand headers.

## Usage Steps

1. Choose a topic-appropriate slide count and structural cadence from [Layout & rhythm](references/layout-rhythm.md) (typically 6–9 slides; never clone a fixed slot sequence).
2. Read [Design tokens](references/tokens.md) and [Typography](references/typography.md) for canvas dimensions, ink roles, and EN/ZH font scaling.
3. Generate or source text-free editorial plates following [Imagery](references/imagery.md) (when `examples/` is bundled, reuse its clean plates as `--ref` for series cohesion).
4. Copy the entire `primitives/` folder (including `fonts.css`) beside your slide `.tsx` entry files so every slide loads open-source CDN fonts via `./primitives`, reference local PNG/JPG images via relative path strings (`'./assets/plate.png'`, not ES imports) for offline renderer compatibility, and export `export const previewCanvas = { width: 1080, height: 1350 }` (or `1440` for 3:4).
5. Check [Coverage](references/coverage.md) for verified page archetypes and style boundaries.

## Bundled References

- [Layout & rhythm](references/layout-rhythm.md) — Compositional archetypes, swipe cadence, density targets, and anti-monotony rules.
- [Design tokens](references/tokens.md) — Surface palette, muted cover tones, ink contrast, spacing grid, and subtle grain.
- [Typography](references/typography.md) — Open-source CDN three-track font system (`IBM Plex Serif`, `IBM Plex Sans`, `Barlow Condensed`), optical scale, underline craft, quote glyph, and EN-to-ZH mapping.
- [Imagery](references/imagery.md) — Compatible magazine art mediums, surface integration, and reusable image prompts.
- [Coverage](references/coverage.md) — Verified archetypes mapped to `examples/` plus unverified variants and boundaries.
- `primitives/` — Domain-agnostic TSX primitives (`tokens.ts`, `fonts.css`, `fonts/*.woff2`, `Frame.tsx`, `Typography.tsx`, `Media.tsx`, `index.ts`).

## Live Demo & WildCrane Studio

- **Live demo**: [Magazine Essay on WildCrane](https://wildcrane.ai/templates/carousels/magazine-essay).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
