# Coverage & Boundaries

Verified via isolated blind subagent test on an unrelated cross-domain English topic (*Quiet Acoustics — How Quiet Spaces Sculpt Sound*, `3:4` `1080×1440`, 6 slides) using only this Skill package.

## Verified Slide Archetypes & Motifs (6 Slides)

| Archetype | Key Motifs & Components | Example Slide | Aspect Ratio |
| --- | --- | --- | --- |
| Cover — Editorial Plate Split | `GalleryFrame`, `DisplayCoverTitle`, `VerticalCjkColumn` (`editorial`), `MuseumPlateGrid` (`0px` sharp lower stage) | [`01-cover.tsx`](../examples/01-cover.tsx) | `3:4` (`1080×1440`) |
| Interior — Museum Split Plate | `GalleryFrame`, `MuseumPlateGrid` (`0px` sharp top stage), `PlateHeading` (`700`), `EditorialBody`, `CornerMetaTag` | [`02-porous-absorption.tsx`](../examples/02-porous-absorption.tsx) | `3:4` (`1080×1440`) |
| Interior — Geometric Principle (Proportion Grid) | `GalleryFrame` (`warm`, `showGrid`, crimson era kicker), `GalleryHeading` (`400`), `EditorialBody`, `ProportionGridDiagram` | [`03-room-proportions.tsx`](../examples/03-room-proportions.tsx) | `3:4` (`1080×1440`) |
| Interior — Gallery Bento | `GalleryFrame` (`#03` index), `GalleryHeading` (`400`), `GalleryBento` (`16px` radius, photo + dark charcoal + light specimen tiles), `SpecimenCard` | [`04-diffusion-bento.tsx`](../examples/04-diffusion-bento.tsx) | `3:4` (`1080×1440`) |
| Interior — Split-Tone & Swiss Rhythm | `GalleryFrame` (`warm`, `#04` index), `SplitToneHeading` (black/crimson), `EditorialBody`, `RhythmicDotMatrix` | [`05-decay-cadence.tsx`](../examples/05-decay-cadence.tsx) | `3:4` (`1080×1440`) |
| Closer — Darkroom Monolith | `DarkroomCloserFrame` (`#000000`, `#DE3D38` kicker, `#FFFFFF` bold thesis, subtle CJK corner tag) | [`06-closer.tsx`](../examples/06-closer.tsx) | `3:4` (`1080×1440`) |

## Supported Unverified Variants & Cross-Script Coverage

- **Cover variants (`cover-typographic-ma`, `cover-swiss-grid`)**: Implemented in `primitives/` (`DisplayCoverTitle`, `VerticalCjkColumn` `stamp` variant, `SwissGridBackdrop`) and specified in [layout-rhythm.md](layout-rhythm.md); not separately rendered in the 6-slide default sample.
- **Additional geometric diagram primitives (`AlignmentBarsDiagram`, `ScaleContrastDiagram`)**: Implemented in `primitives/motifs.tsx` for horizontal datum bars and mass-scale contrasts; not directly exercised in the acoustic sample.
- **Cross-script & secondary ratio**: English primary copy with upright vertical CJK accents and corner tags (`KansoSans` + `KansoCJK` bundled offline) is verified in `examples/`. Full Chinese or Japanese primary-body decks (using bundled `KansoCJK` `300`/`400`/`700` at `1.58–1.65` line-height) and `4:5` (`1080×1350`) portrait canvases are supported via tokens and primitives without separate sample renders.

## Out-of-Scope Boundaries

- **No lines or shapes crossing headlines**: Heavy axes, rules, or circles slicing across display titles or subtitles are explicitly prohibited; keep every graphic motif in its own unobstructed whitespace zone.
- **No motion / video loops**: This Skill targets crisp static editorial carousels (PNG/TSX), not animated reels or kinetic video typography.
- **No dense data dashboards or multi-series charts**: Complex bar/line charts, SaaS UI mockups, and multi-column comparison tables break gallery whitespace and three-ink discipline.
- **No loud commercial promo styling**: Gradients, drop shadows, pill buttons, neon badges, stickers, and creator handles are explicitly excluded.
