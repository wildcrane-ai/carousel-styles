# Layout & Motion Rhythm

This style is a **cinematic editorial essay** told across `5–7` vertical 4:5 motion slides. Adapt slide count and archetype order to the topic's narrative arc—never force a fixed 7-slide formula or copy another deck's exact layout sequence.

## Compositional Repertoire

### 1. Cover Archetypes (Pick 1 per deck)
- **Asymmetric Magazine Lockup** (`asymmetric-cover`): Deep distressed charcoal paper canvas (`#080807`) with `4fps` tactile grain jitter. Left column stacks a small condensed kicker + 2-line medium condensed serif + tiny handwritten italic English subtitle; right column anchors a towering 2–3 character condensed serif centerpiece + compact bottom caption. Optionally accent one phrase with `PeachHighlight` and fleeting thin organic ring/arc strokes (`ringStroke`).
- **Monumental Centered Stack** (`centered-cover`): Deep charcoal texture OR rapid stop-motion monochrome archival grid/paper flash background. Centered small kicker above a towering vertically-condensed serif title (`scaleX(0.58)`), anchored below by an uppercase handwritten italic English subtitle with 2–3 descending ghosted echo trails.

### 2. Interior Archetypes (Alternate across middle slides)
- **Full-Bleed Atmospheric Bokeh** (`bokeh-interior`): Pure dark atmospheric canvas (`#090806`) with slowly drifting soft-focus warm-ochre / tungsten / cool-slate light leaks and fine film grain—zero distracting subject clutter. Bottom-left tri-tier stack: quoted handwritten italic English tag → 2–3 line bold serif quote ending in `.` → character-by-character typewriter body copy (`3–5` lines).
- **Full-Bleed Dark Photo Plate** (`photo-interior`): Moody, low-key out-of-focus photography plate (architecture shadow, rain on night glass, dark paper/still life) with subtle slow drift/zoom (`scale 1.0 → 1.045`), smooth bottom dark scrim, and the bottom-left tri-tier editorial stack.
- **Framed Dark Vignette Card** (`framed-vignette`): Matte charcoal surround (`#0B0B0A`) hosting a centered rounded-rectangle (`20px` radius, `724×680px`) dark atmospheric photograph or monochrome texture card in the upper half. The bottom-left quoted English tag and bold serif quote overlap the lower-left edge of the card, with typewriter body copy settled cleanly in the dark margin below.
- **Highlighted Thesis Shift** (`highlight-interior`): Either full-bleed dark bokeh or framed vignette, distinguished by the signature warm-peach inverted highlight box (`#F6D7C1` fill, `#121110` ink)—plain or `[bracketed]`—punching out the turning-point phrase of the headline.

### 3. Outro Archetype (Bookend closing)
- **Editorial Colophon Essay** (`outro-colophon`): Deep distressed charcoal canvas with slow drifting fine dust motes/grain. Top-center renders the **exact cover title lockup miniaturized to `~0.38–0.42×` scale** (instant visual closure). Below sits a centered `66%`-wide column of left-aligned clean sans text: a standalone 1-line thesis, one or two short reflective paragraphs (`3–5` lines each), and a wide-tracked uppercase English manifesto sign-off.

## Swipe Cadence & Medium Density

- **One focal thought per slide**: Never cram multi-point lists or dense paragraphs onto one slide.
- **Visual breathing room**: Keep the upper `45%–55%` of interior slides atmospheric and uncluttered so the typography commands instant 1-second silhouette recognition.
- **Highlight restraint**: Use `PeachHighlight` on `2–3` slides across the whole deck (e.g., cover + 1–2 pivotal interiors), never every slide—restraint preserves punch.
- **Rhythm variation**: Avoid placing two identical background treatments back-to-back; alternate between procedural bokeh light-leak slides, dark photographic plates, and framed vignette cards.

## Deterministic Motion Choreography (`30fps` MP4)

Every slide component is a pure stateless React function (no React hooks) accepting `{ t?: number }` and reading `const time = resolveSlideTime(motionSpec.stillTimeSec, t)` so static captures and 30fps MP4 frame steps are 100% reproducible:

| Slide Type | Duration | `stillTimeSec` | Choreography |
|---|---|---|---|
| **Cover** | `6.0s` | `4.8s` | `0.0–6.0s`: `4fps` stepped charcoal paper grain jitter + organic chalk-ring stroke sweep (`stroke-dashoffset` draw & fade). `0.08–0.82s`: condensed serif lockup materializes via turbulent `InkDissolve`. `0.45–1.13s`: handwritten English subhead wipes left-to-right with ink dissolve. `0.85–1.35s`: optional `PeachHighlight` sweeps left-to-right with rough marker edges and subtle stepped flicker. |
| **Interior** | `7.2s` | `6.2s` | `0.0–7.2s`: continuous slow atmospheric bokeh drift or subtle `1.00 → 1.045` plate zoom + `6–8fps` fine film grain. `0.15–5.40s`: **typewriter body copy** reveals character-by-character from the opening words (no blinking cursor). `0.18–0.90s`: quoted handwritten English tag wipes left-to-right while dissolving in. `0.28–1.26s`: bold serif quote materializes through **organic ink-erosion dissolve** (`InkDissolve` speckles → eroded strokes → razor-sharp settled text). `1.32–1.84s`: optional `PeachHighlight` wipes smoothly left-to-right across the key phrase, inverting covered glyphs to `#121110` over rough-edged `#F6D7C1`. `5.40–7.20s`: settled hold. |
| **Outro** | `6.0s` | `5.0s` | `0.0–6.0s`: slow drifting darkroom charcoal grain & sparse floating dust motes. `0.08–0.82s`: miniaturized cover lockup dissolves in at top-center. `0.55–1.35s`: standalone thesis dissolves in. `1.00–2.30s`: reflection paragraphs dissolve in staggered beats (`+0.45s`). `2.20–2.95s`: uppercase English manifesto wipes cleanly left-to-right; holds settled through `6.0s`. |
