---
name: swiss-editorial-grid
description: Neo-Swiss minimalist editorial carousel design system featuring pure white gallery canvases, tight-tracked Regular neo-grotesque typography, asymmetric alignment rails, large-radius flat photographic frames, and full-bleed 35mm documentary covers. Optimized for 4:5 Instagram and 3:4 Xiaohongshu decks in English and Chinese.
---

# Swiss Editorial Grid

High-design, medium-density editorial carousel system built on pure `#FFFFFF` canvases, authentic 35mm documentary photography, and tight-tracked **Regular (`400`)** neo-grotesque typography. Designed for `4:5` Instagram (`1080 × 1350`) and `3:4` Xiaohongshu (`1080 × 1440`) decks with natural EN-to-ZH transfer across any subject.

## Core Design Principles

- **Regular weight dominance**: Headlines, step numbers, and body copy all use weight `400` (Regular), never heavy bold (`700`). Hierarchy comes from dramatic scale jump, tight tracking, and crisp black (`#0A0A0A`) vs. neutral gray (`#737373`) contrast.
- **Zero visual ornament**: Keep `#FFFFFF` canvases stark and unadorned. Visual frames carry generous rounded corners and stay **flat with no borders and no shadows** by default. Add a hairline border (`#E5E5E5`) and soft ambient shadow **only** when a centered visual sits on a white or near-white ground and needs clean edge separation from `#FFFFFF`.
- **Strict Swiss alignment rails**: Anchor each slide to one clear structural geometry—the `27%` asymmetric left-rail split, the `45%` two-column top header, or the full-width editorial stack.
- **One visual beat per slide**: Preserve medium information density through generous breathing room (`35%–70%` negative space on statement and spec slides) rather than hard character limits. Never cram wall-of-text posters or hollow one-line filler cards.
- **Topic-native visuals & unbound page count**: Choose the slide count, layout sequence, and visual form (photography, diagram, illustration, or graphic plate) that genuinely serve the subject; never lock an unrelated topic into a fixed slide count or source-specific props.

## Usage Workflow

1. **Plan sequence**: Read [references/layout-rhythm.md](references/layout-rhythm.md) and choose a story-driven slide sequence from the 8 page types.
2. **Apply tokens & CJK typography**: Follow [references/tokens.md](references/tokens.md) for canvas geometry, palette, radii, and alignment rails, and [references/typography-zh.md](references/typography-zh.md) for Chinese optical scaling, tracking, and punctuation balance.
3. **Prepare visual media**: Follow [references/imagery.md](references/imagery.md) and match the visual tone of [assets/style-board.webp](assets/style-board.webp). Store text-free visual plates locally beside your slides (`./assets/`).
4. **Author runnable TSX slides**:
   - Copy `primitives/` into the **same folder** as your slide `.tsx` entry files so local relative imports (`./primitives`) resolve cleanly.
   - Use only `react`, `react-icons/fi`, `clsx`, `tailwind-merge`, or inline SVG (no external icon/chart packages).
   - Export `export const previewCanvas = { width: 1080, height: 1350 }` (`4:5`) or `{ width: 1080, height: 1440 }` (`3:4`) and a default React component per slide.
   - Reference local images with relative URL strings (`src="./assets/..."`), not JS module imports.

## Package Map

- [references/layout-rhythm.md](references/layout-rhythm.md) — 8 page types, swipe cadence, and soft density compass
- [references/tokens.md](references/tokens.md) — Color roles, Swiss grid rails, spacing, radii, and elevation rules
- [references/typography-zh.md](references/typography-zh.md) — EN-to-ZH font stack, Regular-weight CJK optical tuning, and `4:5` → `3:4` adaptation
- [references/imagery.md](references/imagery.md) — Visual direction, corner captions, atmospheric tiles, and prompt template
- [references/coverage.md](references/coverage.md) — Verified page types, observed motifs, and boundaries
- [assets/style-board.webp](assets/style-board.webp) — Original text-free photography & material mood anchor
- `primitives/` — Composable TSX building blocks (`tokens.ts`, `SlideFrame.tsx`, `Typography.tsx`, `MediaPrimitives.tsx`, `index.ts`)
- `examples/` — Minimal starter slides (`01-photo-cover.tsx`, `02-numbered-step.tsx`, `03-dual-compare.tsx`, `04-multi-grid.tsx`)

## Live Demo & WildCrane Studio

- **Live demo**: [Swiss Editorial Grid on WildCrane](https://wildcrane.ai/templates/carousels/swiss-editorial-grid).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
