# Motion Grammar & Static / MP4 Export

`mono-howto` treats motion as restrained, mechanical, and **always seamless**: every animated slide reads cleanly as a standalone still PNG **and** loops without any jump when exported to 30 fps H.264 MP4.

## Transferable motion behaviors

### 1. Focus highlight cue (`FocusHighlight` · 4 s)

A minimal `#DD4F1E` translucent frame (`rgba(221, 79, 30, 0.11)` + soft vermilion border) that gently fades in over **one** decisive row, bar, timeline step, parameter, or callout and dissolves cleanly over a `4 s` loop (`loopSeconds={4}`, optimal still frame `stillSeconds={2.0}`).

- **Standalone by default**: Use `<FocusStage highlight={...}>` (without `tap`) on monochrome `HairlineRow` tables, `MonoBar` stacks, or checklists when you want a pure Swiss graphic signal with zero UI-cursor metaphor.
- **Optional pointer cue (`FocusPointer`)**: Pass `tap={{ x, y }}` to `FocusStage` **only** when the slide genuinely demonstrates a click or interactive selection (e.g., choosing a setting or capturing a software step). When enabled, the cursor glides in (`8%–42%`), fires a `#DD4F1E` press ripple (`43%–64%`) in sync with `FocusHighlight` (`49%–84%`), and exits cleanly (`70%–98%`).

### 2. Slow sinusoidal plate drift (`MediaPlate drift` · 8 s)

Usable on **any** editorial still photograph — split-column photos, standalone visual beats, covers, or closings — to bring quiet atmospheric motion to a monochrome frame.

- **Duration**: `8 s` seamless loop (`loopSeconds={8}`, still frame `stillSeconds={4.0}`).
- **Choreography**: `@keyframes mono-slow-drift` eases smoothly from `scale(1) translate(0, 0)` at `0%` → `scale(1.07) translate(-14px, 6px)` at `50%` → `scale(1) translate(0, 0)` at `100%`, clipped inside the razor-sharp `0px` frame.

### 3. Seamless looping video in any media slot (`3–12 s`)

Every `<MediaPlate>` accepts `.mp4` or `.webm` clips directly alongside stills:
- Renders `<video autoPlay muted loop playsInline preload="auto" />` with `object-fit: cover`.
- Keep clips between `3 s` and `10 s` (capped at `12 s` during export), cross-faded or ping-ponged so the final frame rejoins frame 0 without a cut.
- Set `loopSeconds={clipDuration}` on `MonoCanvas` (or let `export-slides.mjs` auto-detect the `<video>` duration).

## Pure CSS `@keyframes` + HTML5 `<video>` contract

All built-in motion uses pure CSS `@keyframes` and native `<video>` with **zero client JS required**:
- Live animated `.tsx` slides play immediately inside static-rendered previews (`renderToStaticMarkup` / iframes).
- `scripts/export-slides.mjs` pauses every Web Animation (`document.getAnimations({ subtree: true })`) and seeks `anim.currentTime = t * 1000` alongside `video.currentTime = t % video.duration` for deterministic, frame-accurate 30 fps H.264 exports.

## Exporting PNG stills + seamless MP4 loops

Run the bundled exporter (Node 22+, Chrome/Chromium, `ffmpeg` on PATH):

```bash
# Export every .tsx slide in ./slides to ./out:
# - Every slide -> <name>.png (at stillSeconds keyframe)
# - Every live slide (focus highlight/pointer, slow drift, or <video>) -> <name>.mp4 (H.264 yuv420p, 30 fps)
node scripts/export-slides.mjs ./slides --out ./out

# Export stills only
node scripts/export-slides.mjs ./slides --out ./out --no-video

# Export one specific slide
node scripts/export-slides.mjs ./slides --out ./out --only 03-focus.tsx --fps 30
```

Tip: Run `--no-video` first to verify typography and calibrate `FocusHighlight` alignment before encoding full MP4 loops. Set `CHROME=/path/to/chrome` if Chrome is installed outside default paths.
