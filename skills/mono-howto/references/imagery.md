# Imagery, Media Plates & Style Anchor

Because the `mono-howto` frame is stripped to pure `#000000`, `#FFFFFF`, and neutral greys, **photography and visual plates carry 100% of the chromatic mood**. Generic flat stock graphics, neon gradients, or cluttered collages break the style immediately.

## Visual anchor (`assets/style-board.webp`)

Anchor every generated or sourced photographic plate to [../assets/style-board.webp](../assets/style-board.webp):
- **Aesthetic**: Contemporary 35mm editorial and architectural photography — crisp directional light and clean shadows, restrained matte film color grade, clear single-subject silhouette, and tasteful natural color contrast against concrete, plaster, stone, wood, or clean studio sweeps.
- **Zero baked text**: Never generate text, UI labels, watermarks, borders, or captions inside image plates.
- **Razor-sharp framing**: Crop editorial photographs and videos into sharp `0px`-radius rectangles (`MediaPlate` default `radius={0}`) with `object-fit: cover`.

### Reusable photography prompt template

> Contemporary 35mm editorial campaign photograph of [SUBJECT AND SCENE], minimalist architectural or studio interior, crisp directional light with clean sculpted shadows, subtle matte film grain, restrained natural palette with one warm or cool focal accent, generous negative space around the subject, razor-sharp focus, zero text, zero logos, zero watermarks, no borders or frames.

Match the slot's framing:
- **Full-bleed visual slides (`4:5` or `3:4`)**: Leave an uncluttered mid-frame or lower-third band where crisp white display type reads cleanly over a subtle `PhotoScrim`.
- **Diptych / split / inset plates (`1:1`, `4:5`, or `3:2`)**: Frame one unmistakable subject that stays legible when cropped sharply at `0px` corners.
- **Plates using `drift` (`8 s`)**: Leave subtle lateral breathing room so the `scale 1.07` sinusoidal drift never clips the focal subject.

## Optional elevated surfaces (`ElevatedSurface`)

Use `<ElevatedSurface>` (`24px` radius, `#FAFAFA`/`#FFFFFF` neutral surface, `1px` light border, subtle shadow) **only** when a slide genuinely frames an interactive screen capture or tactile selection sheet on `#FFFFFF` white. For standard data tables, timelines, budgets, or checklists, prefer raw monochrome `HairlineRow` and `Rule` directly on `#000000` or `#FFFFFF` without card chrome.

## Seamless looping video clips

- Any `<MediaPlate>` accepts muted seamless looping `.mp4` / `.webm` clips (`3–10 s`, capped at `12 s`).
- Prefer calm, hypnotic environmental motion (light and shadow shifting gently across a wall, slow camera pan, steam/water movement, subtle ambient flicker) over frantic cuts that fight the calm Swiss typography.
- Ensure seamless loop continuity (ping-pong mirror or cross-fade loop) so the end frame rejoins frame 0 without a jump.
