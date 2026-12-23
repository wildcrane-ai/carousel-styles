# Coverage & Boundaries

Maps verified slide archetypes to runnable examples and defines where this style stops.

## Verified Archetypes

Runnable 4:5 (`1080×1350`) blind-verified examples live under [`examples/`](../examples/storyboard.yaml) (sample topic: *Why Night Trains Beat Short Flights*, 6 slides, using local [`examples/primitives/`](../examples/primitives/index.ts) and text-free photographic plates in `examples/media/`):

- **Dual-Fan Collage Cover** → [`examples/01-cover.tsx`](../examples/01-cover.tsx): Top and bottom 3-card tonal-contrast overlapping fans framing a 2-line `Inter 700` display headline with asymmetric multi-line `<SelectionHighlight>` blue pins + `Inter 600` vermilion subhead.
- **Numbered Metric / List Ledger** → [`examples/02-numbers-ledger.tsx`](../examples/02-numbers-ledger.tsx): Left-aligned headline + large `66px` `01/02/03` rows + bold `IBM Plex Mono 700` vermilion commentary + plain `<Highlight>` italic aside + rich tilted warm-cream editorial chart card.
- **Showcase Gallery** → [`examples/03-showcase-gallery.tsx`](../examples/03-showcase-gallery.tsx): Centered step fraction + bold title + subtitle over 4–5 layered dark/light photographic and editorial specimen cards filling the lower two-thirds of the canvas.
- **Stacked Split Comparison** → [`examples/04-stacked-compare.tsx`](../examples/04-stacked-compare.tsx): Upper `#EFEFEF` muted half (`DEFAULT` pill + full-scale legible specimen card) / `1.5px` midline / Lower `#F9F8F6` half (`DISTINCT` ice-blue pill + elevated showcase specimen card + muted caption).
- **Typographic Principle Card** → [`examples/05-principle-card.tsx`](../examples/05-principle-card.tsx): High-authority pure-type slide with `50px @ 600` progress label, `100px @ 700` headline, and commanding `52px @ 600` black + vermilion paragraph pair filling the frame cleanly.
- **Clean Closing Anchor** → [`examples/06-closing.tsx`](../examples/06-closing.tsx): Compact tonal-contrast top mini-cluster + bold 2–3 line synthesis headline with single-line `<SelectionHighlight>` blue pins + bold centered closing statement.

## Documented Variants (Supported via Tokens & Primitives)

- **Two-Column Comparison / Trade-Off Cards**: Warm-sand `#F6F0E4` muted card vs elevated `#FEFEFE` focused card (`TradeOffCard`, `MiniBar`, or typographic checklists).
- **Structured Editorial Note & Diagram Synthesis**: Vermilion mono kicker + uppercase subheadings or geometric Venn/flow diagram + 3-column breakdown.
- **Cool Cobalt Accent Swap**: Replacing `#D83428` with `#2563EB` across kicker/index/insight roles while retaining `#F9F8F6` and `#C5DDF8` / `#0870F4`.

## Out of Scope / Unverified

- **Animated motion loops (`.mp4` / HyperFrames)**: This Skill targets crisp static carousels; motion choreography is not defined.
- **Dark-mode full-bleed photo covers**: Pure black `#000000` slide canvases or moody full-bleed portrait memes belong to a different visual system.
- **Dense multi-column spreadsheets**: Slides should distill one clear comparison or visual showcase, never microscopic tables.
