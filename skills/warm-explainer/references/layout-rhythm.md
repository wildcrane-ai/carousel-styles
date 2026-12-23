# Layout & Swipe Rhythm

Pick the slide count and page archetypes that serve your topic. A typical deck runs 5–8 slides and uses only 4–6 of the archetypes below—never force every archetype into one deck.

## Composable Page Archetypes

| Archetype | Surface | Composition | Signature Craft & Motion |
| --- | --- | --- | --- |
| **Cover Hook** | Plain warm paper | Centered or left-aligned large Song/serif title (2–4 short lines, ~40–45% height) + optional `StagePill` + 2-line `Byline` | Tapered `markerInk` underline, circle, or curved arrow guiding the eye toward the byline |
| **Key Number + Contrast** | Plain warm paper | Upper `EditorialStat` (oversized regular serif figure + short caption) + lower `ComparisonColumns` separated by a `1.5px` hairline | `markerInk` clay oval circling the key number or subtle `revealCards` settle on the contrasting column |
| **Proportional Watercolor Bars** | 45px ruled grid | Top-left `KickerHeader` + 3–5 horizontal `watercolorBars` on a faint axis + bottom `EditorialFooter` | Staggered watercolor wash bars grow smoothly; 1–2 `focus` bars stay crisp and dark while others soften to ghost wash |
| **Factor Matrix (Appear / Classify / Focus)** | 45px ruled grid | Top-left `KickerHeader` + flexible `tileGrid` (`2×2`, `3×2`, `3×3`, `4×3`) + bottom `WatercolorLegend` | Tiles pop in, recolor by semantic category, or spotlight 1–3 critical factors (`~2×` scale) while dimming others to ghosts |
| **Causal Path / Step Cards** | Plain warm paper | Top serif headline + 2–3 staggered `SoftCard` or `StepNode` blocks + optional sage takeaway card | One looping `markerInk` clay thread weaving *behind* cards (`layer: 'under'`) as each card reveals in sequence |
| **Diverging Fan / Converging Funnel** | Plain or ruled | Generous visual field (`dashedFan` or `prunedFunnel`) paired with serif question/headline and optional `CalloutNote` | 90–140 fine `1.5px` semi-transparent dashed trajectories drifting continuously; funnel highlights one stage at a time |
| **Quote / Editorial Breather** | Plain warm paper | Generous air; left-aligned `QuoteBreather` insight + muted attribution (or 2–3 minimal action cards below) | Single clay `markerInk` underline or margin bracket; calm visual reset between analytical slides |
| **Symbolic Mosaic Closing** | 45px ruled grid | Top centered serif closing statement + mid-canvas `tileMosaic` bitmap icon + bottom `ClosingCta` | Scattered watercolor tiles assemble a topic-specific symbol; clay `markerInk` ring circles the closing highlight |

## Example Swipe Arcs (Mix Freely)

- **Mechanism explainer (6 slides)**: `Cover Hook` → `Key Number + Contrast` → `Proportional Watercolor Bars` → `Factor Matrix (Focus)` → `Quote Breather + Action Cards` → `Symbolic Mosaic Closing`.
- **Multi-stage decision / filter explainer (6–7 slides)**: `Cover Hook` → `Causal Path` → `Diverging Fan` → `Factor Matrix (Classify → Focus)` → `Converging Funnel` → `Symbolic Mosaic Closing`.
- **Concept / essay explainer (5 slides)**: `Cover Hook` → `Quote Breather` → `Two-Column Contrast` → `Proportional Watercolor Bars` → `Symbolic Mosaic Closing`.

## Cross-Page Continuity

When two consecutive slides evolve the same dataset (e.g., `Factor Matrix: Classify → Focus`), keep identical `originX`, `originY`, `stepX`, and `stepY` so swiping feels like advancing one live diagram by a single state.

## Soft Density Compass

Never apply rigid character or word caps. Judge density visually:

- **Whitespace ratio**: Keep at least **50%** of every canvas as untouched warm paper or faint ruled grid.
- **One judgment per slide**: If a slide carries two competing takeaways, split it into two slides rather than shrinking type.
- **Type scale discipline**: Use at most **3 distinct type sizes** per slide.
- **Thumbnail legibility**: Every slide needs one primary focal anchor readable at phone-thumbnail width (`~180px`).
- **Reject both extremes**: Reject crowded text walls that press against the `72px` margins, and reject empty filler slides lacking either a clear insight or visual craft.
