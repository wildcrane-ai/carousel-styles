---
name: long-read
description: Print-editorial long-form carousel style on tactile pale grey, crisp white, and deep charcoal grained paper — covering news briefings, vertically centered op-ed essays, and investigative dossiers with tight neo-grotesque headlines, optional editorial serif prose, 0px black corner tags or running headers, documentary photos, monochrome halftone cutouts, and highlight maps across 4:5 (Instagram) and 3:4 (Xiaohongshu) in English and Chinese.
---

# long-read — Print-Editorial Long-Form Carousel

A transferable, typography-first editorial carousel design system on tactile grained paper. Built around pale grey, crisp white, and deep charcoal speckled paper, it supports three cohesive print tracks—**news briefings**, **long-form op-ed essays**, and **investigative feature dossiers**—without fixed slide counts or rigid auto-pagination scripts.

## Positioning & Boundaries

- **Editorial tone**: Authoritative, quiet, print-newspaper restraint. Weight, line rhythm, paper tone shifts, and generous open space carry the entire hierarchy—never colored cards, gradients, rounded pills, drop shadows, or decorative UI chrome.
- **Target ratios**: `4:5` (`1080×1350`, Instagram & default) and `3:4` (`1080×1440`, Xiaohongshu portrait).
- **Three cohesive editorial tracks**:
  - **Briefing**: `0px` solid black `CornerTag`, all-sans `Inter Tight` prose with inline bold anchors, `PhotoSplitPanel`, hairline breakdowns/comparisons, and `charcoal` closing quotes.
  - **Op-ed essay**: Full-bleed documentary photo cover & dark-scrim statement closing, compact wrapped `RunningHeader`, bottom-left brand paired with a crisp rightward swipe arrow (`→`), and vertically centered essay prose with oversized inline pull quotes, reflective italic paragraphs, and investigative question lists.
  - **Investigative feature & dossier**: Single-line `Title //` `RunningHeader`, optional faint (`4–6%`) diagonal monochrome paper watermark, optional **dual-font mode** (tight bold sans display + bundled `Source Serif 4` / Songti body), unboxed monochrome `HalftonePlate` cutouts, bullet-free `DossierEntryList` archives, `HairlineMetaStrip` + `DossierSection` case files, and minimal monochrome `EditorialMapPlate` cartography.
- **Flexible structure**: Choose your own slide count (typically 5–10 slides) and mix archetypes to serve the argument—never lock decks into a fixed sequence.
- **Static print craft**: Pure static slides exported as deterministic PNG stills. No motion choreography or video embeds.

## Core Style Rules

- **Three tactile paper surfaces**: Alternate pale grey (`grey`, `#EFEFED`) and crisp white (`white`, `#FAF9F7`) to pace chapters; reserve matte charcoal (`charcoal`, `#1B1B1A`) for stark closing quotes. Never use flat ungrained solid fills.
- **Monochrome ink & 0px print geometry**: Near-black ink (`#111110`), muted metadata (`#6B6A65`), and subtle uppercase footnotes (`#8A8985`). Every corner tag, hairline strip, photograph, and divider uses strictly sharp `0px` corners and zero shadows.
- **Header & footer discipline**: Pick one consistent navigation grammar per deck—either `CornerTag` + right-aligned `BrandFooter` (briefings), wrapped `RunningHeader` + `BrandFooter swipeArrow` (op-eds), or inline `Title //` `RunningHeader` + right-aligned / co-branded `BrandFooter` (investigative dossiers).
- **Scannable long-form prose**: Keep body text left-aligned; use **inline bold (`<strong>`)**, italicized English turns (`italicEn`, upright bold in Chinese), or bold serif lead-ins so dense reading pages stay effortless to scan on mobile.
- **Authentic visual plates**: Use real or generated documentary photographs, monochrome halftone cutouts (`mix-blend-mode: multiply`), or clean monochrome cartography plates—never hand-drawn SVG stand-ins for photos, buildings, or maps.

## Workflow

1. **Choose track & arc**: Pick a track (briefing, op-ed, or investigative dossier—or blend compatible archetypes) from [Layout & rhythm](references/layout-rhythm.md) across 5–10 slides.
2. **Copy `primitives/` locally**: Copy `primitives/` (including `fonts.css` and `textures.ts`) directly beside your `.tsx` slides so offline TSX renderers and the exporter resolve local imports with zero external config.
3. **Author runnable `.tsx` slides**: Export `export const previewCanvas = CANVAS.ratio4x5` (or `CANVAS.ratio3x4`) and compose `<PaperPage>` with typography and block primitives. Reference local images via relative paths (`<img src="./media/..." />`).
4. **Export deterministic PNG stills**: Run `node scripts/render-slides.mjs --slides <slide-dir> --out <out-dir>` to render every slide at its exact `previewCanvas` dimensions (`--page <n>` for one slide).
5. **Visual audit**: Check tactile paper grain, multiply-blended cutouts/maps with zero white halo boxes, protected footer floor, balanced EN/ZH optical rhythm, strict `0px` corners, and crisp mobile-thumbnail legibility.

## Skill Contents

- [Layout & rhythm](references/layout-rhythm.md) — Composable page archetypes across all three tracks, header/footer coherence, and soft density rules.
- [Design tokens](references/tokens.md) — Three paper surfaces, monochrome ink & map tokens, margins, watermark treatment, and `4:5` / `3:4` grid metrics.
- [Bilingual typography](references/typography.md) — `Inter Tight` & `Source Serif 4` dual-font pairing, EN-to-ZH optical mapping, mixed-script spacing, and `4:5` ↔ `3:4` adaptation.
- [Imagery & plates](references/imagery.md) — Documentary photography, monochrome halftone cutouts, highlight cartography, scrims, and reusable text-free plate prompts.
- [Coverage & boundaries](references/coverage.md) — Blind-verified archetypes indexed to examples, unverified variants, and scope limits.
- `primitives/` — Domain-agnostic TSX building blocks (`tokens.ts`, `textures.ts`, `PaperPage.tsx`, `typography.tsx`, `blocks.tsx`, `fonts.css`, SIL OFL 1.1 `Inter Tight` + `Source Serif 4` fonts).
- `scripts/render-slides.mjs` — Headless Chrome deterministic PNG still exporter for `.tsx` slides.
- `examples/` — Baseline 3-slide set (`01-cover.tsx` EN `4:5`, `02-article.tsx` ZH `3:4`, `03-dark-quote.tsx` ZH `4:5`) and `examples/night-trains/` (8-slide EN `4:5` op-ed & dossier deck with compressed WebP `media/`).

## Live Demo & WildCrane Studio

- **Live demo**: [Long-Read Editorial on WildCrane](https://wildcrane.ai/templates/carousels/long-read).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
