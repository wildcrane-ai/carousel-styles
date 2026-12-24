---
name: nocturnal-serif-essay
description: A transferable, text-first dark-mode editorial essay carousel Style Skill on pure #000000 canvases — bundled EB Garamond typography, bold inline lead-ins, italic pull-quotes, quiet monochrome copperplate engravings and tonal archival plates, and self-contained long-form reading arcs at 4:5 or 3:4. 暗黑极简长文、纯黑衬线随笔、以文为主图为辅、深度长文轮播、黑白铜版画配图、站内完整长文、沉浸阅读图文、图文风格、英文图文、双语排版。
---

# Nocturnal Serif Essay

A quiet, book-grade dark-mode carousel style built for **text-first, self-contained essays**. Every slide sits vertically centered on a pure `#000000` canvas where bundled **EB Garamond** prose carries the argument and monochrome museum-grade copperplate engravings or tonal archival plates appear sparingly as secondary anchors.

## Supported Ratios

- **4:5 (`1080×1350`)** — primary editorial canvas for multi-paragraph essays, structured frameworks, and specimen entries.
- **3:4 (`1080×1440`)** — taller reading canvas for extended aphorisms, pull-quotes, and vertical essays.

## Core Rules

- **Text carries the slide**: Roughly 55–70% of slides are pure typography. Reserve plates for the cover, chapter turns, specimen entries, and compact top-right vignettes.
- **One bundled classical serif voice**: Use the open-source **EB Garamond** (loaded from CDN via `primitives/fonts.css` with serif fallback) across titles, prose, SemiBold (`600`) lead-ins, and true Renaissance italic quotes. Never rely on system serif fallbacks or mix sans-serif UI chrome onto the canvas.
- **Vertically centered pitch-black quiet**: Center every slide's content block vertically on flat `#000000` with `92px` horizontal margins — no gradients, drop shadows, pagination bars, or corner watermarks.
- **Typographic authority over decoration**: Use bold scale contrast (`96px` cover display, `58px` lead headings, `41px` body prose in bright `#F5F4F0`), generous paragraph breaks, **SemiBold inline lead-ins (`Term.`)**, hanging-indent numbered lists, and *italic* quotations — never colored boxes or dimmed gray body text.
- **Museum-grade monochrome plates**: Use raster copperplate engravings, inverted Renaissance woodcuts, or rich tonal archival prints per [imagery](references/imagery.md). Never hand-code geometric SVG wireframes as illustrations.
- **Self-contained narrative arc**: Deliver the complete thesis, evidence, and synthesis inside the carousel. Close with a structured recap or reflection — never a "link in bio" or comment-bait slide.

## Usage

1. Copy `primitives/` beside your `.tsx` slide entries so relative imports resolve cleanly; fonts load automatically from open-source CDNs via `primitives/fonts.css` with system fallbacks.
2. Export `export const previewCanvas = CANVAS_4_5` (or `CANVAS_3_4`) and a default React component from every slide `.tsx` file.
3. Choose slide count and layout mix to fit the essay's natural beats — never force a fixed template sequence.
4. Keep plates crisp, richly hatched or tonal, and strictly text-free per [imagery](references/imagery.md).

## Bundled References

- [Layout & rhythm](references/layout-rhythm.md) — vertically centered archetypes, pure-type vs. plate cadence, and self-contained essay arcs.
- [Design tokens](references/tokens.md) — pure-black surface, bright off-white ink ramp, hairline frames, and margins.
- [Typography](references/typography.md) — bundled EB Garamond stack, calibrated optical scale, SemiBold lead-ins, italic quotes, and CJK mapping.
- [Imagery](references/imagery.md) — monochrome copperplate engravings, dark-ground inverted woodcuts, portrait plates, and generation prompts.
- [Coverage](references/coverage.md) — verified slide archetypes, boundaries, and unverified extensions.
- [TSX primitives](primitives/index.ts) — `NocturnalCanvas`, `EssayTypography`, `ArchivalPlate`, `tokens.ts`, and bundled `fonts.css`.

## Live Demo & WildCrane Studio

- **Live demo**: [Nocturnal Serif Essay on WildCrane](https://wildcrane.ai/templates/carousels/nocturnal-serif-essay).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
