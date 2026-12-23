# Imagery & Dark Atmospheric Plates

This style replaces talking-head video backgrounds with **dark, quiet, tactile cinema plates** so the editorial typography carries 100% of the voice without personal-brand clutter.

## Hard Exclusions (Account Noise)
- Never include talking-head presenters, studio microphones, author portraits/avatars, social handles, channel watermarks, or numbered podcast episode tags.
- Never use bright white/pastel stock photos, flat vector clip-art, cartoon icons, or crude hand-drawn SVG stand-ins for photography.

## Two Visual Plate Routes

### Route A — Procedural Dark Atmospheric Motion (Default, Zero External Assets)
Built directly into `primitives/AtmosphericPlate.tsx` for deterministic 30fps motion:
1. **Warm-Ochre Soft-Focus Bokeh (`mode="bokeh-warm"`)**: Deep near-black (`#080705`) field with 2–3 large, heavily blurred organic warm-ochre / candle-amber light blobs drifting slowly across the upper-right and upper-center, layered with subtle 35mm film grain.
2. **Cool Slate / Moonlight Haze (`mode="bokeh-cool"`)**: Deep obsidian (`#08090B`) field with low-contrast silver-slate optical haze and soft light-leak drift, ideal for contrasting analytical or nocturnal slides.
3. **Distressed Stepped Charcoal Paper (`mode="charcoal-paper"`)**: Tactile darkroom / Xerox fiber canvas with vertical paper creases, sparse dust motes, and `4fps` stop-motion jitter—primary bed for covers and outros.
4. **Archival Monochrome Flash (`mode="archival-flash"`)**: Optional cover variant flashing subtle low-contrast typographic grid / geometric diagram / contact-sheet textures in stepped stop-motion (`~3fps`) behind white condensed serif display type.

### Route B — Moody Photographic Plates (Optional, Up to 3 Generated Plates)
For decks that benefit from tangible real-world materiality (especially on **Framed Vignette Card** and **Full-Bleed Dark Photo** slides), generate 1–3 text-free, low-key atmospheric plates (4:5 or 1:1) and pass them via `src` into `AtmosphericPlate` or `FramedVignette`:
- **Luminance rule**: Average frame brightness must stay dark (`15%–32%` luminance) with rich shadows and soft focus so white serif headlines pop effortlessly above the bottom scrim.
- **Color treatment**: Desaturated warm monochrome, sepia-charcoal, muted tungsten-amber, or cool matte silver; apply subtle `brightness(0.72) contrast(1.08) saturate(0.65)` grading in `AtmosphericPlate` + `8%–12%` film grain overlay.
- **No embedded text**: Every generated plate prompt must explicitly forbid text, letters, logos, UI chrome, or human faces.

## Reusable Text-Free Image Prompts

- **Architectural Light & Shadow (Full-Bleed Plate)**:
  > Minimalist moody dark architectural photograph, warm afternoon tungsten sunbeam cutting softly across a matte charcoal plaster wall, heavy optical out-of-focus blur, shallow depth of field, subtle 35mm Kodak Tri-X film grain, deep black shadows occupying lower half, quiet contemplative atmosphere, no people, no text, no letters, no watermark.
- **Rain / Nocturnal Glass (Full-Bleed or Vignette Plate)**:
  > Atmospheric low-key macro photograph of dark rain-streaked window glass at night with distant warm amber and muted silver bokeh lights blurred in the background, deep obsidian shadows, matte film aesthetic, fine analog grain, quiet cinema still, no people, no faces, no text, no logos.
- **Dark Editorial Still Life (Framed Vignette Card)**:
  > Low-key black-and-white fine art still life photograph on matte charcoal stone surface, subtle dramatic side light casting long soft shadows across textured handmade paper and dark ceramic objects, rich tonal contrast, analog medium-format film grain, quiet gallery mood, no text, no typography, no hands, no people.
