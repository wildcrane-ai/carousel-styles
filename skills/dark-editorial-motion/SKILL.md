---
name: dark-editorial-motion
description: Dark magazine motion-carousel style (4:5 portrait, MP4-per-slide) featuring condensed high-contrast serif cover lockups, distressed charcoal textures, warm-peach highlight blocks, atmospheric dark bokeh or framed vignette plates, quoted handwritten italic English tags, bold serif quotes, and typewriter body reveals.
---

# Dark Editorial Motion

A quiet, high-contrast **4:5 dark-magazine motion carousel** system where every slide renders as both a crisp settled still and a looping H.264 `.mp4` motion clip.

## Visual Signature

- **Deep dark editorial canvas**: Distressed stepped charcoal paper textures on covers and outros; moody soft-focus atmospheric plates (procedural dark light leaks/bokeh or dark-graded photography) on interiors.
- **Condensed serif + handwritten English contrast**: Vertically condensed high-contrast serif lockups paired with airy handwritten italic English kickers (`“Form & Function”`, `“Silent Craft”`) and clean muted sans typewriter body copy.
- **Warm-peach marker wipe**: Select keywords reveal via a left-to-right dual-layer marker wipe inside an organically rough-edged warm-peach block (`#F6D7C1` fill, `#121110` ink), plain or `[bracketed]`.
- **Organic ink dissolve & wipe cadence**: Titles, handwritten English kickers, and serif headlines materialize through turbulent darkroom ink-erosion dissolves (`InkDissolve`) rather than flat opacity fades, paired with left-to-right handwritten wipes, typewriter body copy, and animated chalk-ring sweeps.
- **Bookend structure**: The outro echoes the cover's exact typographic lockup miniaturized to ~40% above a centered column of left-aligned reflection copy and a wide-tracked uppercase English manifesto.
- **Zero presenter noise**: No talking heads, microphones, avatars, social handles, or episode tags.

## Supported Ratios

- **Primary**: `4:5` portrait (`1080×1350`, 30fps MP4).
- **Adaptable**: `9:16` (`1080×1920`, increase upper atmospheric negative space) or `1:1` (`1080×1080`, tighten vertical margins to `6%`).

## Usage

1. Copy `primitives/` beside your slide `.tsx` entry files so relative imports resolve cleanly; fonts load automatically from open-source CDNs with system fallbacks.
2. Author each slide as a standalone **pure stateless** `.tsx` module (no React hooks, so static TSX preview renderers and motion steppers both work identically) exporting:
   - `export const previewCanvas = { width: 1080, height: 1350 };`
   - `export const motionSpec = { durationSec: 7.0, fps: 30, stillTimeSec: 6.2 };`
   - Default React component accepting `{ t }: { t?: number } = {}` and resolving `const time = resolveSlideTime(motionSpec.stillTimeSec, t);` so static captures show the fully settled state while motion renders step smoothly from `0` to `durationSec`.
3. Vary slide count (typically `5–7` slides) and mix interior archetypes (`AtmosphericPlate`, `FramedVignette`, `PeachHighlight` statement) to fit the topic—never clone a fixed template.
4. Render looping `.mp4` videos and settled `.png` stills with this skill's bundled `node scripts/render-motion.mjs <slides-dir>` (requires local `esbuild`, `react`, Chromium, and `ffmpeg`).

## Bundled References

- [Layout & motion rhythm](references/layout-rhythm.md) — Compositional archetypes, swipe cadence, and deterministic timing curves.
- [Design tokens](references/tokens.md) — Palette, peach highlight, margins, scrims, grain, and vignette radii.
- [Typography](references/typography.md) — Open-source CJK + Latin serif, handwritten italic, and sans stacks (CDN + system fallback).
- [Imagery & dark plates](references/imagery.md) — Procedural bokeh/paper textures, optional dark photography routes, and reusable prompts.
- [Coverage & boundaries](references/coverage.md) — Verified slide types, signature motifs, and out-of-scope rules.
- [Primitives](primitives/tokens.ts) — Reusable TSX tokens, CDN font loader, deterministic motion hooks, plates, and typography blocks.
- [Motion renderer](scripts/render-motion.mjs) — Deterministic `.tsx` → 30fps `.mp4` + `.png` script (headless Chromium + ffmpeg).

## Live Demo & WildCrane Studio

- **Live demo**: [Dark Editorial Motion on WildCrane](https://wildcrane.ai/templates/carousels/dark-editorial-motion).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
