# Motion & Seamless Loops

Motion clarifies hierarchy and data state—it never decorates for its own sake. Every live slide is a pure function of time (`window.seek(t)`).

## Core Motion Grammar

- **Enter → Hold → Return-to-Origin**: Loops run slow and calm (`8–12 s`), entering with cubic ease-in-out, holding cleanly around `stillAt` so the reader absorbs the complete visual argument, and fading or resetting smoothly before `t = loop` so frame `loop === frame 0`.
- **Every single frame is a readable slide**: Anchor titles, kickers, legends, and base structure at full opacity throughout the loop. In interactive previews, `<WarmPage>` starts playback at `stillAt` so thumbnails and first paint immediately show the hero state.
- **Deterministic seeded PRNG**: All watercolor paper grain, edge jitter, marker width wobble, and dashed paths derive from integer seeds (`mulberry32`). Seeking any timestamp twice yields pixel-identical frames.
- **Layer depth**: Canvas layers default to `#warm-canvas-under` (`z-index: 1`) *behind* DOM content (`z-index: 2`), letting clay marker threads weave behind `SoftCard` and `StepNode`. Set `layer: 'over'` only when a stroke must circle or underline on top of text.

## Six General-Purpose Kinetic Layers

1. **Felt-marker ink (`markerInk`)**: Catmull-Rom variable-width tapered ribbon with subtle organic wobble (`0.8–1.15×`) and optional open lopsided arrowhead (`arrowSize`). Pair with `makeMarkerRingPoints`, `makeMarkerUnderlinePoints`, or `makeMarkerBracketPoints` for circles, underlines, brackets, arrows, and connecting loops.
2. **Watercolor proportional bars (`watercolorBars`)**: Horizontal grain-textured watercolor bars with jittered hand-painted edges and darker rims. Bars grow staggered from a faint `1.5px` axis; when any item sets `focus: true`, non-focus bars gently soften to `ghostAlpha` (`0.42`) while focus bars remain full strength with serif values.
3. **Watercolor factor matrix (`tileGrid`)**: Flexible `N`-item grid (`2×2`, `3×2`, `4×3`, etc.) supporting `appear` (staggered pop-in), `classify` (smooth stone → semantic wash crossfade with `-4px` lift), and `focus` (`~2.05×` gentle breathing enlargement on critical items while others shrink to `0.72×` ghost wash).
4. **Diverging dashed fan (`dashedFan`)**: 90–140 fine `1.5px` semi-transparent dashed curves fanning out in semantic bands with continuous dash drift (`lineDashOffset = -t * driftSpeed`).
5. **Converging pruned funnel (`prunedFunnel`)**: Multi-stage dashed trajectories pruned with terminal `3.5px` dots across vertical axes, with optional timed `CalloutNote` spotlights (`phases[]`).
6. **Symbolic tile mosaic (`tileMosaic`)**: Scattered watercolor tiles flying in to assemble any ASCII `#`/`.` bitmap glyph, holding cleanly, and dispersing seamlessly.

DOM helpers (`revealCards`, `typeText`, `floatMarks`) can stagger soft upward card settles (`18px → 0`, `scale 0.94 → 1`) or gentle editorial text reveals without locking into any specific UI widget.

## Recommended Loop & Still Timings

| Slide Archetype | Loop | `stillAt` | Hero State at `stillAt` |
| --- | --- | --- | --- |
| Cover Hook | `8 s` | `4.0 s` | Marker underline/arrow fully drawn |
| Key Number + Contrast | `8 s` | `4.2 s` | Marker ring complete, contrast column settled |
| Proportional Watercolor Bars | `9 s` | `5.0 s` | Bars extended, focus highlighted, ghosts softened |
| Factor Matrix (`appear` / `classify` / `focus`) | `8–9 s` | `5.0 s` | Tiles settled in target state |
| Causal Path / Step Cards | `9 s` | `5.5 s` | Marker thread complete, all cards revealed |
| Diverging Fan / Pruned Funnel | `9–12 s` | `3.6–5.0 s` | Full paths visible (or round 1 callout active) |
| Quote Breather | `0` or `8 s` | `0` or `4.0 s` | `loop={0}` exports crisp static PNG without forced motion |
| Symbolic Mosaic Closing | `9 s` | `5.0 s` | Mosaic assembled + clay ring complete |

## Deterministic Export (PNG + Seamless MP4)

Requires Node 20+, Chrome/Chromium, and `ffmpeg` on `PATH` for `--video`:

```bash
node scripts/render-slides.mjs \
  --slides ./my-post \
  --out ./out \
  --video \
  --fps 30
```

- **Still PNG**: Opens each `.tsx` slide at `previewCanvas` dimensions, waits for `document.fonts.ready` and `window.__WARM_READY`, seeks `stillAt`, and writes `<name>.png`.
- **Seamless MP4**: When `--video` is passed and `loop > 0`, seeks every frame `f / fps` (`0 .. loop * fps - 1`) and pipes PNG frames to `ffmpeg` (`libx264`, `yuv420p`, `crf 18`, `+faststart`).
- **Single slide**: Pass `--page <n>` (1-based) or point `--slides` at a single `.tsx` file.
