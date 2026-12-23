# Coverage & Boundaries

This table indexes the verified slide archetypes and motifs against the real 6-slide 3:4 sample in `examples/` (`examples/storyboard.yaml`).

## Verified Archetypes

| Archetype | Example Slide | Role | Surface / Craft |
| :--- | :--- | :--- | :--- |
| Torn-Edge Split Cover | [`examples/01-cover.tsx`](../examples/01-cover.tsx) | Centered bold headline + subdeck over jagged torn-paper lower documentary photo | `#0B0B0B` + `TornEdgeHorizon` + 35mm photo (`plate-cover.webp`) |
| Thesis + Wide Documentary Plate | [`examples/02-mechanism.tsx`](../examples/02-mechanism.tsx) | Bold lead + body → sharp full-width horizontal photo → Signal-Gold-opened synthesis | `#0B0B0B` + `DocumentaryPlate` (`0px`, `plate-field.webp`) |
| Full-Bleed Sky-Wash Causal List | [`examples/03-drivers.tsx`](../examples/03-drivers.tsx) | Bold question + 3–4 hanging-indent `→` arrows over deep blue sky of vertical photo | Full-bleed 3:4 photo (`plate-sky.webp`) + `#1B3E66` scrim |
| Pure-Black Stat & Precision Ledger | [`examples/04-scale.tsx`](../examples/04-scale.tsx) | Centered narrative + Signal Gold headline stat + minimalist hairline comparison bars | `#000000` + `PrecisionBarLedger` |
| Atmospheric Monochrome Analysis | [`examples/05-fallout.tsx`](../examples/05-fallout.tsx) | Low-key desaturated photo backdrop + bold lead + multi-paragraph analysis + Signal Gold pivot | Darkened photo (`brightness: 0.36`) + bold/regular hierarchy |
| Self-Contained Montage Closing | [`examples/06-closing.tsx`](../examples/06-closing.tsx) | Centered closing thesis + solution paragraph + Signal Gold takeaway + quiet sources | Dark monochrome 2-panel montage + scrim |

## Unverified / Out of Scope

- **Animated motion loops (`.mp4`)**: This Style Skill is verified for static high-resolution PNG carousels only.
- **Light-paper / pastel collage variants**: Intentionally excluded to keep the obsidian documentary system cohesive.
- **Custom geographic cartography**: Not bundled as procedural SVG; if a topic demands a map, supply a professionally rendered map asset rather than hand-coding SVG polygons.
- **Two-up photo diptych (`PhotoDiptych`) & foreground inset on `AtmosphericBackdrop`**: Primitives provided and aligned to tokens; use only when a distinct additional documentary plate is supplied so full-color foreground photos never repeat.
