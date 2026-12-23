# Imagery & Documentary Plates

Real, tactile **35mm documentary photography** is non-negotiable for this style's editorial gravity. Visuals serve as **contextual evidence and pacing anchors (~32–46% of slide height)**—never loud illustrations, never decorative clip-art, and **never hand-coded SVG stand-ins**.

## Required Asset Route — Real or Generated Documentary Photography

Every photographic slot (`TornEdgeCover`, `DocumentaryPlate`, `PhotoDiptych`, `SkyWashStage`, `AtmosphericBackdrop`, `MonochromeMontageBackdrop`) MUST render a real photograph or an AI image generation-generated photorealistic plate (stored locally beside the `.tsx` slides and imported/referenced via relative path or data/file URI supported by `render-slides.mjs`):

- **Budget-smart 3-plate workflow** (for a 5–7 slide deck, staying within 3 generated plates):
  1. **Cover Plate (`plate-cover.webp`, `4:3` or `3:2`)**: Gritty, candid ground-level 35mm documentary scene with natural overcast or twilight light and clean lower-to-mid composition—sits below the jagged torn-edge `#0B0B0B` cover horizon.
  2. **Field Evidence Plate (`plate-field.webp`, `16:10` or `3:2`)**: Sharp human-scale or operational documentary photograph with rich mid-tones and authentic texture—anchors a full-width horizontal evidence split (and a complementary tight crop or second angle for insets).
  3. **Sky-Open Vertical Plate (`plate-sky.webp`, `3:4`)**: Vertical documentary wide shot where the **upper 50–55% is open deep twilight/overcast sky** (clean negative space for the `#1B3E66` sky-wash scrim and white `→` arrow points) and the candid physical scene occupies the lower 45%.
- **Zero repeated full-color foreground photos**: Never repeat the same full-color foreground photograph across two slides in a deck. Under a 3-plate budget across 5–6 slides, assign each plate to **one** full-color foreground slot (Cover, Interior Evidence Plate, Sky-Wash) and reserve reuse strictly for **darkened monochrome backdrops** (`AtmosphericBackdrop` or `MonochromeMontageBackdrop`). Only add a foreground photo inset on an `AtmosphericBackdrop` slide when a distinct 4th plate is supplied.
- **Authentic low-key reuse for Closing Montage**: Just like real documentary features, the final self-contained closing slide may reuse 2 earlier plates (`plate-cover.webp` + `plate-field.webp`) rendered as a darkened monochrome 2-panel montage (`grayscale(1) brightness(0.32) contrast(1.15)`) behind a dark veil—requiring **zero extra image calls** while keeping the documentary silhouettes subtly visible behind white text.
- **Image-generation prompt rules** (AI image generation):
  - Always request: `"Candid 35mm documentary photojournalism, natural overcast/twilight lighting, authentic film grain, crisp focus, grounded human or environmental scale, completely text-free, zero signs, zero watermarks, zero logos, zero UI overlays"`.
  - For the `SkyWashStage` (`--aspect 3:4`), explicitly specify: `"wide vertical documentary photograph, deep moody dusk blue sky filling the entire upper 55 percent with clean uncluttered negative space, detailed ground-level subject anchored in the lower 45 percent"`.
  - When keeping visual consistency across plates, pass an already-approved plate as a visual reference or match lens/lighting cues.

## Pure-Black Data Slides (When No Photograph Applies)

When a slide presents quantitative proof on `#000000` without a photograph:
- Use **only pure typography + `PrecisionBarLedger`** (crisp tabular numbers, `1px` white hairlines, one `#F5C419` Signal Gold focus bar).
- **Do NOT draw maps, continents, buildings, vehicles, tunnels, or icons in raw SVG code.**

## Strict Exclusions

- **FORBIDDEN — Hand-drawn SVG stand-ins**: Never code SVG trains, planes, skylines, tunnels, traffic lights, cartoon icons, or hand-traced polygon maps to impersonate photography or professional cartography.
- **No rounded corners or shadows**: All photo frames are strictly `borderRadius: 0`, flat, zero drop shadow, zero decorative colored frame borders.
- **No baked-in text or watermarks**: Never generate or accept plates containing legible words, street signs, logos, or stock credits.
- **No UI mockups or stickers**: No phone screens, browser windows, chat bubbles, or decorative sparkles.
