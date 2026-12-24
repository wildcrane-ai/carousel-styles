---
name: diagram-cheatsheet
description: High-density light-mode architecture, workflow, and cheat-sheet carousel Style Skill on crisp off-white canvases with emerald header bars, semantic color-coded panels, dashed subsystem frames, radial hubs, sequence lifelines, and vector flow diagrams at 4:5 or 3:4. 工程架构图解、流程速查表、系统拆解图文、浅色网格信息图、语义色块卡片、辐射思维图、时序流程图、高信息密度图文、小红书图文、双语排版。
---

# Diagram Cheatsheet

A high-density, light-mode visual system for explainers, system breakdowns, workflows, comparisons, and multi-panel cheat-sheets. Built on bright off-white engineering canvases (`#F7F8FA`), vertical emerald title accents, six semantic color families, dashed grouping frames, and crisp vector diagrams that pack maximum structural clarity into every swipe without visual noise.

## Supported Ratios

- **4:5 portrait (`1080×1350`)**: Default native canvas for Instagram and dense knowledge decks.
- **3:4 portrait (`1080×1440`)**: Extended vertical canvas for Xiaohongshu or deeper multi-tier flows; keep the same outer margins and give the extra `90px` to diagram breathing room.

## Core Grammar

- **Signature header anchor**: Pair a `10px` vertical emerald pill bar (`#2CC08B`) on the left with a heavy geometric title (`#181E27`) and an optional highlight pill badge on the focal phrase.
- **Semantic color coding**: Assign each module, pillar, or comparison branch one color family from `references/tokens.md` (orange, cobalt, violet, emerald, amber, rose) so every box header, border, dashed connector, and badge reinforces structure.
- **Dashed subsystem framing**: Use `1.5px–2px` dashed rounded frames to group stages, actors, or sub-layers; reserve solid dark or colored borders for primary nodes and header tabs.
- **Vector-first information density**: Every slide carries a complete structural diagram (grid of mini-diagrams, radial hub, stacked flow comparison, sequence lifelines, numbered matrix, or decision table)—never hollow quote slides or walls of unframed prose.
- **Domain-agnostic schematics**: Express concepts with pure nodes, badges, pills, arrows, concentric rings, lifelines, and clean outline icons. Never bake in domain-specific software logos, code screenshots, or watermarks unless the topic itself calls for them.

## Usage Steps

1. Pick any slide count and archetype mix from `references/layout-rhythm.md` to fit the topic's structure.
2. Copy `primitives/` beside your slide `.tsx` entries so every slide imports `./primitives` with zero external runtime dependencies.
3. Export `previewCanvas = { width: 1080, height: 1350 }` (or `1080×1440` for 3:4) and a default React component per slide.
4. Keep text crisp, tabular, and scannable per `references/typography.md`; pair each diagram with concise labels, numbered flow steps, and a subtle footer series cue.
5. Follow `references/imagery.md` for all vector schematics and inline SVG diagrams—keep strokes uniform, labels legible at mobile scale, and arrows explicitly directed.

## Bundled References

- [Layout & Rhythm](references/layout-rhythm.md) — Compositional archetypes, swipe cadence, and high-density balance rules.
- [Design Tokens](references/tokens.md) — Surfaces, six semantic hue pairs, borders, radii, spacing, and grid specs.
- [Typography](references/typography.md) — Font stacks, scale hierarchy, technical badges, and EN-to-ZH optical mapping.
- [Diagram & Visual Craft](references/imagery.md) — Vector node grammar, connectors, micro-diagrams, and icon treatment.
- [Coverage & Boundaries](references/coverage.md) — Verified slide archetypes, example index, and out-of-scope boundaries.
- [TSX Primitives](primitives/tokens.ts) — Reusable tokens, frames, semantic panels, radial hub, and SVG connector helpers.

## Live Demo & WildCrane Studio

- **Live demo**: [Diagram Cheatsheet on WildCrane](https://wildcrane.ai/templates/carousels/diagram-cheatsheet).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
