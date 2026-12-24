---
name: studio-editorial-notes
description: Clean studio-editorial carousel Style Skill pairing smooth warm alabaster canvases, bold tight-tracked neo-grotesk headlines, signature electric-blue pinned ice-blue text-selection highlights, vermilion editorial commentary and mono indices, high-contrast tilted multi-card collages, and crisp split comparisons at 4:5 (adaptable to 3:4 and 1:1).
---

# Studio Editorial Notes

A crisp, high-authority studio-editorial carousel system for analytical breakdowns, visual showcases, essays, and structured comparisons. It pairs a smooth warm alabaster canvas (`#F9F8F6`) with bold tight-tracked `Inter` typography, signature pinned ice-blue text-selection highlights (`#C5DDF8` + `#0870F4` selection pins), vermilion editorial commentary (`#D83428`), `IBM Plex Mono` indices, and tilted multi-card collages mixing dark dramatic visuals with light editorial specimens.

## Supported Ratios

- **Native `4:5`** (`1080×1350`): Primary proportion for editorial decks, dual-fan covers, and stacked split comparisons.
- **Adaptable `3:4`** (`1080×1440`) and **`1:1`** (`1080×1080`): Scale vertical margins and card heights proportionally while preserving the `84px` (`~7.8%`) horizontal safe rail.

## Core Style Rules

- **Smooth alabaster canvas**: Use flat `#F9F8F6` with zero paper grain, dot grid, or noise overlays; reserve `#EFEFEF` solely for the upper half of stacked split comparisons.
- **Signature selection-pin highlight**: On covers and closing headlines, highlight the turning phrase with `<SelectionHighlight>`—a sharp `0px`-radius `#C5DDF8` block framed by electric-blue (`#0870F4`) vertical pin handles with circular end dots (split cleanly across two lines with `endHandle={false}` then `startHandle={false}` when wrapping). Use plain `<Highlight>` (no handles) for interior italic asides.
- **Confident optical weight**: Set display headlines at crisp `Inter 700` (`100–116px`), never over-bloated `800`; set Principle-card prose, cover subheads, and framing statements at commanding **`Inter 600` (`50–60px`)** so mobile slides read with studio authority rather than thin desktop body text.
- **Disciplined two-accent palette**: Pair `#101010` ink with editorial vermilion (`#D83428`) and ice-blue (`#C5DDF8` / `#0870F4`); reserve cobalt ink (`#0251B7`) for positive pill badges.
- **Tonal-contrast multi-card collages**: Frame covers with **balanced top and bottom 3-card overlapping fans** (not a single lonely thumbnail) and mix **dark dramatic cards** with **bright clean editorial/specimen cards** so every collage pops off `#F9F8F6`.
- **Strip account noise, never visual grammar**: Omit author headshots, handle footers, social-app logo grids, and OS window toolbars—while preserving the style's signature pinned text-selection highlight, overlapping card fans, and semantic pill tags.
- **Honest visual craft**: Use real photography, text-free generated plates, or publication-grade typographic/editorial specimen cards—never sparse 3-dot toy SVG charts, generic square grids, or hand-drawn vector stand-ins for photos.

## Quick Usage

1. Copy `primitives/` beside your `.tsx` slide entries so local imports resolve cleanly (SIL OFL `Inter` and `IBM Plex Mono` load automatically from open-source CDNs via `primitives/fontFaces.ts` with system fallbacks).
2. Export `export const previewCanvas = { width: 1080, height: 1350 };` from every slide entry.
3. Reference local media via relative string paths (`src="./media/..."`), never static ES image imports.
4. Keep cover headlines to **2 wide punchy lines** (4–6 words spanning ~80–88% width) so dual collage clusters stay balanced top and bottom.
5. Choose slide count and layout mix to fit your argument—never force a fixed slide count or clone another deck's exact widget layout 1:1.

## Bundled References

- [Layout & Rhythm](references/layout-rhythm.md) — Slide archetypes, dual-fan cover geometry, swipe cadence, and density guidelines.
- [Design Tokens](references/tokens.md) — Exact hex roles, safe accent swap, margins, radii, shadows, and tilt bounds.
- [Typography](references/typography.md) — Open-source CDN weights, optical scale, `<SelectionHighlight>` geometry, and CJK adaptation.
- [Imagery & Craft](references/imagery.md) — Tonal-contrast collage strategy, specimen card craft, image prompts, and prohibitions.
- [Coverage & Boundaries](references/coverage.md) — Verified slide archetypes, examples index, and out-of-scope patterns.
- [TSX Primitives](primitives/tokens.ts) — Ready-to-copy tokens, frames, typography, and card components.
- [Verified Examples](examples/) — Runnable 6-slide 4:5 sample deck (`examples/01-cover.tsx` – `examples/06-closing.tsx`).

## Live Demo & WildCrane Studio

- **Live demo**: [Studio Editorial Notes on WildCrane](https://wildcrane.ai/templates/carousels/studio-editorial-notes).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
