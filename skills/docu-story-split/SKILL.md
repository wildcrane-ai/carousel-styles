---
name: docu-story-split
description: English-first high-contrast documentary storytelling carousel system (1:1 native, adaptable to 4:5 and 3:4) combining a dark-vignetted full-bleed cover, razor-sharp upper visual stage and lower pure-black subtitle split, strict red/green semantic restraint, and domain-agnostic editorial craft primitives.
---

# Documentary Story Split (`docu-story-split`)

An **English-first**, high-contrast, medium-density **documentary storytelling carousel template** built to transfer cleanly across any real-world narrative — urban renewal, independent cinemas, craft workshops, scientific fieldwork, product teardowns, or community business turnarounds.

- **Visual positioning**: Editorial documentary short-film aesthetic — candid 35mm photography and clean visual evidence stages paired with cinema-style pure-black subtitle narration.
- **Target aspect ratios**: Native **`1:1` (`1080 × 1080`)** for Instagram/LinkedIn square carousels; adapts cleanly to **`4:5` (`1080 × 1350`)** or **`3:4` (`1080 × 1440`)** portrait feeds by expanding the upper visual stage while anchoring the lower subtitle bar.
- **Transferable visual grammar (grammar over source props)**:
  - **Cover**: Full-bleed documentary image (primary subject unobstructed in the upper half) melting via a deep vertical scrim into `#000000`, anchored by centered ultra-bold condensed uppercase display typography (`Barlow Condensed` / `Impact`), **one** emerald (`#3ECF8E`) focal outcome token, and a minimal bottom swipe cue (`Swipe for the full story →`).
  - **Inner split**: Razor-sharp borderless horizontal cut between an **upper ~62–72% visual stage** and a **lower ~28–38% pure-black `#000000` subtitle bar** hugging 2–3 left-aligned short spoken English beats (`Inter` Medium).
  - **Semantic restraint**: Keep ~60–70% of inner slides pure white text; reserve **crimson (`#F43336`)** strictly for friction/cost/pain points and **emerald (`#3ECF8E`)** strictly for breakthroughs/scale/positive outcomes — never mix red and green on the same slide.
  - **Compositional freedom**: Choose your own page count and layout mix (candid photography, side-by-side comparisons, data bars, timelines, annotated cards, optical macro archives, or quiet quote breathers) to serve your story. Never clone a fixed slide order or topic-specific UI props.

## Usage Workflow

1. **Design a topic-first narrative arc**: Pick the page count and diverse layout repertoire that best tell your story (commonly 6–10 slides). Read [references/layout-rhythm.md](references/layout-rhythm.md).
2. **Copy local primitives**: Copy `primitives/` directly beside your slide `.tsx` entry files (e.g., `<output-dir>/primitives/`) so offline TSX renderers resolve `./primitives` cleanly without external packages. All primitives default to English (`locale="en"`).
3. **Prepare visual plates**: Source authentic documentary photos or generate **strictly text-free** 35mm documentary photo plates anchored to [assets/style-board.webp](assets/style-board.webp) following [references/imagery.md](references/imagery.md). Reference images with relative `<img src="./images/..." />` paths (never `import` binary images in TSX).
4. **Author runnable `.tsx` slides**:
   - Export `export const previewCanvas = { width: 1080, height: 1080 }` (or your chosen `4:5` / `3:4` dimensions) from every slide file.
   - Follow [references/tokens.md](references/tokens.md) and [references/typography.md](references/typography.md) for offline font stacks, display/subtitle optical sizing, line-break craft, and soft density balance.
   - Alternate candid photography stages with structured editorial stages (`StudioStage`, `FramedCard`, `InkAnnotation`, `OpticalMacroLens`, `DocumentaryDataBar`, `DocumentaryTimeline`, `SplitComparisonCard`, `PhotoComparisonStage`, `QuoteStage`) to sustain visual momentum across swipes.

## Package Contents

- **Mood anchor**: [assets/style-board.webp](assets/style-board.webp) — Original 2×2 35mm documentary lighting and texture anchor.
- **References**:
  - [references/layout-rhythm.md](references/layout-rhythm.md) — Compositional repertoire, heteromorphic layout mix, adaptive split geometry, and soft density compass.
  - [references/tokens.md](references/tokens.md) — Palette roles, semantic polarity, backdrop gradients, spacing scale, radii, and surface craft.
  - [references/typography.md](references/typography.md) — English-first offline font stacks, condensed display & subtitle calibration, widow/orphan prevention, and ratio adaptation.
  - [references/imagery.md](references/imagery.md) — Documentary photography direction, text-free generation template, and domain-agnostic constructed graphic rules.
  - [references/coverage.md](references/coverage.md) — Verified compositional patterns, craft motifs, and known boundaries.
- **Code primitives**: [primitives/tokens.ts](primitives/tokens.ts), [primitives/Canvas.tsx](primitives/Canvas.tsx), [primitives/CoverSlide.tsx](primitives/CoverSlide.tsx), [primitives/SplitSlide.tsx](primitives/SplitSlide.tsx), [primitives/StageCraft.tsx](primitives/StageCraft.tsx), [primitives/index.ts](primitives/index.ts).
- **Runnable English examples**: [examples/01-cover.tsx](examples/01-cover.tsx), [examples/02-annotated-breakdown.tsx](examples/02-annotated-breakdown.tsx), [examples/03-timeline-milestone.tsx](examples/03-timeline-milestone.tsx).

## Live Demo & WildCrane Studio

- **Live demo**: [Documentary Story Split on WildCrane](https://wildcrane.ai/templates/carousels/docu-story-split).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
