---
name: mono-howto
description: High-contrast monochrome Swiss-minimal English editorial & how-to carousel style supporting any layout mix (splits, comparisons, timelines, data bars, checklists, quote breathers, photo essays) and seamless looping motion (focus highlights, slow plate drift, looping video slots, optional pointer cues, and PNG + MP4 export) at 4:5 (default) or 3:4.
---

# mono-howto — High-Contrast Monochrome Carousel Style

A Swiss-minimal black-and-white visual and motion grammar for English explainers, guides, breakdowns, comparisons, and editorial essays. Pages alternate between pure `#000000` black and pure `#FFFFFF` white, unified by one tightly tracked regular-weight sans-serif, `3px` rules and underlines instead of bold, sharp `0px` photography plates, spaced `( … )` bracket footers, and restrained seamless looping motion.

## Visual & motion grammar

- **Canvas**: `4:5` (`1080×1350`, Instagram native default) or `3:4` (`1080×1440`, vertical).
- **Monochrome polarity**: Pure `#000000` dark pages and `#FFFFFF` light pages (`#6B6B6B` secondary grey on white, `#A3A3A3` on dark). Photography and authentic media carry all chromatic warmth; `#DD4F1E` signal vermilion appears **only** as an animated focus accent.
- **Single-weight typography**: Tight neo-grotesque (`Inter Tight` bundled + Helvetica Neue fallback, optical weight `430`). **Never use bold (`600`/`700`)** — build hierarchy strictly through scale, `#000000`/`#FFFFFF` contrast, `3px` underlines (`Underline`), `3px` structural rules (`Rule`), edge-to-edge justified lines (`DistributedLine`), and negative space.
- **Transferable craft, never fixed slots**: Choose whatever page count and structural mix best serves the topic — asymmetric splits, two-column comparisons, timelines, ratio bars, checklists, decision tables, typographic breathers, or photo essays. Never force topics into a fixed slide order or source-specific UI metaphors.
- **Medium density compass**: One focal judgment or visual beat per slide, protected by 40%–65% open pure black or white void. No hard character or word caps — tighten copy whenever elements crowd the frame or footer.
- **Seamless motion grammar**: Every animated slide must read cleanly as a static PNG **and** loop seamlessly into 30 fps H.264 MP4:
  1. **Focus highlight pulse (`FocusHighlight` · 4 s)**: Translucent `#DD4F1E` focus frame that gently illuminates one decisive row, bar, timeline step, or callout cleanly on a 4 s loop (works standalone without any UI cursor).
  2. **Slow plate drift (`MediaPlate drift` · 8 s)**: Smooth sinusoidal drift (`scale 1.00 → 1.07`) usable on any still photograph (split column, editorial plate, or full-bleed frame).
  3. **Seamless looping video (`MediaPlate` · 3–12 s)**: Any media slot natively renders muted looping `.mp4` / `.webm` clips.
  4. **Optional pointer & surface helpers (`FocusPointer`, `ElevatedSurface`)**: Opt-in only when a slide genuinely demonstrates a click/selection interaction or software capture — never treat cursor cards as a required slide type.

## How to use this Skill

1. **Invent the page count & structural mix for your topic**: Read [layout-rhythm.md](references/layout-rhythm.md) and compose the sequence that best teaches your subject, alternating `#000000` and `#FFFFFF` grounds for swipe cadence.
2. **Copy `primitives/` beside your slides**: Copy the entire `primitives/` folder  next to your slide `.tsx` entries so local imports (`./primitives`) and bundled `Inter Tight` resolve cleanly.
3. **Compose slides from atomic primitives**: Each slide exports `export const previewCanvas = { width: 1080, height: 1350 }` (or `1440` for `3:4`) and a default React component built from `MonoCanvas`, `SafeStage`, `TopIndex`, `BracketBar`, `Footnote`, `DisplayText`, `SectionTitle`, `BodyText`, `Underline`, `DistributedLine`, `Rule`, `MediaPlate`, `HairlineRow`, `MonoBar`, `SplitColumns`, `FocusHighlight`, and optional `FocusStage` / `FocusPointer` / `ElevatedSurface`. See [examples/](examples/).
4. **Tune English typography & photography**: Follow [typography.md](references/typography.md) for single-weight scale and tracking, and [imagery.md](references/imagery.md) (anchored to [assets/style-board.webp](assets/style-board.webp)) for art-directed photography and looping media.
5. **Export stills & seamless MP4 loops**: Follow [motion-export.md](references/motion-export.md) and run `node scripts/export-slides.mjs <slides-dir> --out <out-dir>`.

## Reference index

- [Layout & swipe rhythm](references/layout-rhythm.md) — compositional repertoire, polarity cadence, and soft density compass
- [Design tokens](references/tokens.md) — palette boundaries, canvas proportions, rules, radii, and spacing
- [Typography](references/typography.md) — bundled `Inter Tight` stack, single-weight optical scale, tight tracking, underlines, and justified lines
- [Motion & export pipeline](references/motion-export.md) — focus highlights, slow drift, looping video slots, optional pointer cues, and PNG + MP4 export
- [Imagery & visual anchor](references/imagery.md) — 35mm campaign photography direction, style-board anchor, and looping video guidance
- [Verified coverage](references/coverage.md) — blind-verified compositional patterns, motion primitives, and boundaries
- [TSX primitives](primitives/index.ts) — `tokens.ts`, `Canvas.tsx`, `Typography.tsx`, `Media.tsx`, `Motion.tsx`, `DataCraft.tsx`, `mono-howto.css`
- [Export script](scripts/export-slides.mjs) — deterministic Chrome CDP + ffmpeg PNG/MP4 exporter
- [Minimal examples](examples/01-split-opener.tsx) — `01-split-opener.tsx`, `02-ratio-focus.tsx`, `03-editorial-drift.tsx`

## Live Demo & WildCrane Studio

- **Live demo**: [Monochrome How-To on WildCrane](https://wildcrane.ai/templates/carousels/mono-howto).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
