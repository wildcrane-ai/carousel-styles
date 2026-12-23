# Coverage & Boundaries

Verified across both bilingual (Chinese + English) and full English cross-domain decks (*The Patina of Quiet Craft — Why Good Things Always Grow Quiet*, `4:5` `1080×1350`, 6 animated 30fps MP4 slides) using only this Skill package.

## Verified Archetypes & Motifs (6 Slides)

| Archetype / Motif | Description | Example Slide | Aspect Ratio |
|---|---|---|---|
| Asymmetric Condensed Cover | Deep stepped charcoal paper, asymmetric tall serif lockup with `InkDissolve`, handwritten English subhead wipe, flickering rough-edged warm-peach highlight, and chalk-ring stroke sweep | [`01-cover.tsx`](../examples/01-cover.tsx) | `4:5` (`1080×1350`) |
| Full-Bleed Warm Bokeh Interior | Procedural slow-drifting warm-ochre bokeh light leak, left-to-right quoted handwritten italic English tag, `InkDissolve` bold serif quote ending in `.`, character-by-character typewriter body | [`02-bokeh-patina.tsx`](../examples/02-bokeh-patina.tsx) | `4:5` (`1080×1350`) |
| Full-Bleed Dark Photo Plate + Peach Highlight | Low-key architectural light-and-shadow plate with slow Ken Burns drift, bottom readability scrim, dual-layer left-to-right warm-peach highlight wipe inside bold serif quote, typewriter body | [`03-photo-shadow.tsx`](../examples/03-photo-shadow.tsx) | `4:5` (`1080×1350`) |
| Framed Dark Vignette Card | Matte charcoal surround, `20px`-radius atmospheric still-life card in upper half, overlapping bottom-left 3-tier editorial typography with `[bracketed]` peach highlight wipe | [`04-vignette-craft.tsx`](../examples/04-vignette-craft.tsx) | `4:5` (`1080×1350`) |
| Cool Moonlight Bokeh Interior | Procedural deep obsidian + muted silver-slate optical haze, 3-tier editorial stack for mid-deck tonal contrast | [`05-cool-silence.tsx`](../examples/05-cool-silence.tsx) | `4:5` (`1080×1350`) |
| Bookend Colophon Outro | Deep distressed black canvas with floating dust motes, top-center miniaturized cover lockup (`0.45×`), left-aligned centered reflection essay column (`InkDissolve`), wide-tracked uppercase English manifesto wipe | [`06-outro.tsx`](../examples/06-outro.tsx) | `4:5` (`1080×1350`) |

## Supported Unverified Variants & Cross-Script Coverage

- **Cover variants (`centered-cover`, `archival-flash`)**: Documented in [layout-rhythm.md](layout-rhythm.md) and supported via `AtmosphericPlate` (`mode="archival-flash"`) and `CondensedLine` / `HandwrittenTag` (`echoCount`); not separately rendered in the 6-slide default sample.
- **English-only & Chinese/bilingual decks**: Both Latin (`Playfair Display 700/900`, `La Belle Aurore`, `Caveat`, `Inter 300/400/500`) and CJK (`Noto Serif SC 700/900`, `Noto Sans SC 300/400`) `.woff2` fonts are bundled offline with zero system fallback; `examples/` demonstrates the full English 6-slide deck while `AsymmetricCoverLockup` supports CJK lockups natively.

## Unverified / Out-of-Scope Boundaries

- **Talking-head / voiceover lip-sync**: Intentionally excluded—this Skill strips presenter footage and microphone props in favor of domain-agnostic atmospheric cinema plates.
- **Data charts, UI screenshots, or dense tables**: Not part of this quiet editorial-essay aesthetic; use a data-editorial style instead.
- **Audio soundtrack mixing**: Motion slides render as silent H.264 `.mp4` visual loops (`yuv420p`) ready for platform native audio or optional ambient tracks.
- **Non-4:5 ratios**: `9:16` and `1:1` adaptations are documented as layout rules in [SKILL.md](../SKILL.md) but only `4:5` (`1080×1350`) is verified in `examples/`.
