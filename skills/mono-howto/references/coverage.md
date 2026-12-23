# Verified Coverage & Known Boundaries

> Verified via an unconstrained, isolated blind subagent test on an unrelated 7-slide English editorial carousel (`4:5`, `1080×1350`) with strictly alternating `#000000`/`#FFFFFF` polarity, structurally heteromorphic layouts, and zero source-specific UI props.

## Verified compositional patterns

- **Full-bleed editorial visual hook** (`MediaPlate` + `PhotoScrim` + edge-to-edge `DistributedLine` with `3px` rule + `BracketBar`)
- **Light-ground two-column diptych comparison** (`TopIndex` + underlined `SectionTitle` + `SplitColumns` with `3px` vertical `Rule` + sharp `0px` plates + `Footnote`)
- **Dark-ground looping video editorial beat** (`TopIndex` + underlined `DisplayText` + `<MediaPlate>` 5 s `.mp4` loop + `3px` `Rule` + concise `BodyText`)
- **Pure monochrome spec table with standalone focus highlight** (`TopIndex` + `3px` top `Rule` + `HairlineRow` stack + standalone `FocusHighlight` 4 s `#DD4F1E` pulse — no rounded UI card or mouse cursor)
- **Dark-ground monochrome data & ratio bars** (`TopIndex` + underlined `SectionTitle` + `MonoBar` stack + `3px` summary `Rule` + underlined total + `Footnote`)
- **Asymmetric two-column schedule / timeline split** (`TopIndex` + `SplitColumns` pairing a left-aligned thesis + short `3px` `Rule` against a right-column `3px`-topped `HairlineRow` schedule)
- **Structured closing with 8 s slow plate drift & 3-column priority strip** (`TopIndex underlined` + `DisplayText` + wide `<MediaPlate drift />` 8 s loop + `3px` `Rule` + 3-column takeaway strip + wide `BracketBar` + `Footnote`)

## Verified motion & export capabilities

- Standalone `FocusHighlight` (`4 s` seamless CSS `@keyframes` `#DD4F1E` focus frame over raw monochrome tables) → crisp still PNG + `1080×1350` 30 fps H.264 `yuv420p` MP4
- `MediaPlate drift` (`8 s` seamless sinusoidal slow drift loop) → crisp still PNG + `1080×1350` 30 fps H.264 `yuv420p` MP4
- Seamless looping `.mp4` clip inside `MediaPlate` (`5 s`) → crisp still PNG + frame-seeked `1080×1350` 30 fps H.264 `yuv420p` MP4

## Observed-but-unverified variations

- `3:4` (`1080×1440`) vertical canvas preset (implemented via `CANVAS['3:4']` and documented in [references/typography.md](typography.md), not yet separately blind-rendered)
- Optional `FocusPointer` + `ElevatedSurface` interactive click-sheet pairing (retained as opt-in helpers for genuine software/selection demonstrations)
- Edge-bleeding diagonal collage openers and edge-to-edge full-width `BracketBar` photo closings

## Known boundaries

- **Multi-paragraph dense essays**: `mono-howto` relies on 40%–65% pure `#000000`/`#FFFFFF` negative space and one focal beat per slide. For continuous long-form prose across pages, use a dedicated long-read editorial style.
- **Decorative color palettes or bold display posters**: Adding brand-colored backgrounds, bold `700` headlines, stickers, or rounded photo cards breaks the monochrome Swiss tension.
- **Long videos (>12 s)**: Looping video slots cap at `12 s` in `export-slides.mjs` to keep exported MP4 loops crisp and lightweight.
