---
name: contrast-issue-brief
description: High-contrast obsidian documentary issue-brief carousel Style Skill — matte #0B0B0B canvases, organic torn-edge cover horizon, natural deep-sky wash photo stages, darkened monochrome montage closings, tight-tracked neo-grotesque typography with large readable body prose, disciplined Signal Gold (#F5C419) inline emphasis, real 35mm documentary photography plates, and 100% self-contained in-deck synthesis at 3:4 or 4:5.
---

# Contrast Issue Brief

A transferable, text-first documentary issue-brief carousel Style Skill built for **deep, self-contained analytical reporting**—policy explainers, economic investigations, climate or infrastructure briefings, and cultural deep dives where **authoritative, readable prose carries the deck** and real 35mm documentary photography anchors emotional gravity and pacing.

## Positioning & Core Rules

- **Cohesive obsidian documentary grammar**: Build every deck around matte **Obsidian (`#0B0B0B`)** and **Pure Black (`#000000`)** canvases, punctuated by **at most 1–2 atmospheric photographic variations** (a full-bleed sky-wash photo stage for causal lists, and a low-key darkened monochrome backdrop or 2-panel montage for deep analysis or closing synthesis). Never scatter random pastel or light-paper slides into the deck.
- **Single-family tight neo-grotesque typography**: Use ONE tight-tracked neo-grotesque sans family across the entire deck (`Helvetica Neue` / `Inter` / `Noto Sans CJK SC`). **Never** mix in serif headlines, uppercase monospace kickers, `01 / 06` slide counters, horizontal divider bars, or yellow highlighter background boxes. Let clean typographic scale jumps (`36–38px` body vs. `52–78px` bold thesis) create all hierarchy.
- **Text-first, visuals-as-support**: Keep prose substantial, scannable, and immediately legible on mobile (`36–38px` regular body, `52–60px` bold statements—never tiny academic body text). Keep supporting documentary photography crisp (`0px` radius, flat, zero drop shadow) occupying ~32–46% of slide height without ever swallowing the argument.
- **Razor-restrained Signal Gold (`#F5C419`)**: Reserve the single accent color strictly for **2–6 pivotal words, one key statistic, or an opening synthesis clause** inside white text. Never use it for decorative stripes, rounded pills, borders, or icon badges.
- **Real documentary photography — never fake SVG**: Every photographic slot MUST use real or AI-generated text-free 35mm documentary plates (typically 2–3 plates per deck). **Never** substitute hand-coded SVG scenes (trains, buildings, tunnels, landscapes, silhouettes) or crude hand-drawn polygon maps. When a pure-black data slide has no photo, use pure typographic scale + minimalist precision horizontal hairline bars only.
- **100% self-contained arc**: Complete the entire argument inside the deck—hook, stakes, causal drivers, evidence, counter-angle, and concrete synthesis with quiet source attribution. **Never** end on a cliffhanger or "Tap the link in bio / read more" teaser.
- **Zero borrowed props**: Strip all publisher logos, partner badges, social handles, stock watermarks, and photo-credit overlays from the canvas.

## Supported Ratios

- **3:4 Portrait (Native)**: `1080 × 1440` — optimal vertical proportion for big editorial prose paired with torn-edge covers, wide plates, and diptychs.
- **4:5 Portrait**: `1080 × 1350` — tighter vertical rhythm scaling gaps and plate heights to `~90%` of 3:4.

## Usage Workflow

1. Read [layout & rhythm](references/layout-rhythm.md) to plan an unbound slide count (typically 5–8 slides) and select a varied mix of obsidian, sky-wash, and atmospheric backdrop archetypes that fits the topic.
2. Check [design tokens](references/tokens.md) and [typography](references/typography.md) for palette roles, safe accent swaps, margins, and EN/ZH optical rules.
3. Follow [imagery](references/imagery.md) to prepare 2–3 original, text-free 35mm documentary photography plates (local photos or generated images), including a vertical sky-open shot for full-bleed sky-wash slides.
4. Copy `primitives/` alongside your slide `.tsx` entries so every slide imports locally (`./primitives`).
5. Export `export const previewCanvas = { width: 1080, height: 1440 }` (or `{ width: 1080, height: 1350 }`) and a default React component in each `.tsx` slide, check [coverage](references/coverage.md) for verified archetypes, and render each slide at its declared canvas size to PNG via headless Chromium (or `npm run render -- --slides <dir> --out <out-dir>` when working inside a cloned repository).

## Bundled Files

- [Layout & rhythm](references/layout-rhythm.md) — Compositional archetypes, vertical balance, swipe cadence, and text-first density rules
- [Design tokens](references/tokens.md) — Obsidian/black/sky-wash tokens, Signal Gold restraint, safe domain swaps, margins, and scrims
- [Typography](references/typography.md) — Tight neo-grotesque hierarchy, large mobile-ready body scale, arrow-list alignment, and EN-to-ZH optical mapping
- [Imagery](references/imagery.md) — 35mm documentary photography prompts, torn-edge horizon, sharp framing, sky-wash scrims, monochrome montage rules, and strict SVG ban
- [Coverage](references/coverage.md) — Verified slide archetypes, motifs, and boundaries
- `primitives/` — Domain-agnostic TSX building blocks (`tokens.ts`, `SlideFrame.tsx`, `Typography.tsx`, `Media.tsx`, `index.ts`)
- `examples/` — Verified 6-slide 3:4 English sample deck (`01-cover.tsx`–`06-closing.tsx` importing `../primitives`, plus compressed WebP 35mm plates)

## Live Demo & WildCrane Studio

- **Live demo**: [Contrast Issue Brief on WildCrane](https://wildcrane.ai/templates/carousels/contrast-issue-brief).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
