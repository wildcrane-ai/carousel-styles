# Imagery & Documentary Photography

`indie-newsprint` is **text-first, visuals-as-support**. Pure newsprint essay pages carry the intellectual weight; candid documentary photography enters selectively to ground real places, people, or physical craft.

## Visual Asset Routes

- **Pure typography on tactile newsprint (primary)**: Essay openers, multi-paragraph essays, structured takeaway lists, and synthesis closings need zero imagery.
- **Candid documentary photography (supporting)**: Use authentic, grounded editorial photography in `FramedPrintCover` (2-up panes), `StoryWithPhoto` (single or labeled before/after split), `PhotoMedallionFeature` (main frame + circular detail inset), and at most 1–2 `FullBleedFeature` slides.
- **Procedural print craft (minimal)**: Paper fiber grain, `2px` broadsheet rules, rough-edged `BrushHighlight` strokes, and geometric colophon marks are rendered inline via SVG/CSS—never drop in decorative clipart or stock icons.

## Photographic Treatment Rules

- **Color & light**: Natural daylight or warm interior ambient light with authentic film-documentary color and rich midtone detail. Avoid glossy commercial stock smiles, neon cyber lighting, or sterile studio cutouts.
- **Framing & geometry**: Always `object-fit: cover` with `0px` corners. Use `2px solid #181715` borders on modular cover panes and `CircularMedallion` insets; keep standard `StoryWithPhoto` frames clean and borderless on newsprint.
- **Circular medallion pairing**: Pair a wide environmental establishing shot in the main rectangle with a closer human, craft, or architectural detail inside `CircularMedallion` (`300–350px` diameter) overlapping the top-left or top-right corner of the main photo.
- **Full-bleed scrims**: Always place `<PhotoScrim anchor="top" />` or `<PhotoScrim anchor="bottom" />` under white typography so every letter clears high contrast across bright skies or textured surfaces.
- **Local relative paths**: Keep images beside the slide `.tsx` files (e.g., `./photos/station.jpg`) and reference them via relative paths.

## Strict Avoid List

- **No text inside photos**: Never bake headlines, watermarks, UI overlays, or readable signage into generated or sourced photographs.
- **No promo stickers or browser chrome**: Never add tilted "SALE!" tags, search icons, hamburger menus, or "link in bio" badges.
- **No decorative illustrations or 3D renders**: Keep visuals strictly photographic + crisp black-ink broadsheet geometry.

## Reusable Documentary Prompt Skeleton

When generating original text-free supporting photographs, keep consistent 35mm documentary color, grain, and natural daylight across slides:

> Candid 35mm editorial documentary photograph of [SUBJECT AND REAL-WORLD SETTING], natural daylight or warm interior lighting, realistic magazine journalism color palette with rich shadow texture and subtle film grain, authentic human-scale composition with clean uncluttered breathing room, zero text, zero readable signs, zero logos, zero watermarks.
