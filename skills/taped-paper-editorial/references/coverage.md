# Coverage & Boundaries

Verified via isolated blind subagent test on an unrelated cross-domain English topic (*How to build a calmer pour-over coffee ritual*, `4:5` `1080×1350`, 6 slides, `forestSage` palette) using only this Skill package.

## Verified Archetypes & Motifs (6 Slides)

| Archetype | Key Motifs & Components | Example Slide | Aspect Ratio |
| --- | --- | --- | --- |
| Atmospheric macro cover (`cover-macro`) | `CoverFrame`, `CoverLockup` (full-bleed shallow-DOF macro plate, lower-left regular-weight white display title + flush-left white right arrow) | [`slide-01-cover.tsx`](../examples/slide-01-cover.tsx) | `4:5` (`1080×1350`) |
| Semicircle cutout + connected vertical timeline (`semicircle-timeline`) | `SpeckledPaperFrame` (`tintedDeep`), `ProgressBar`, `SemicircleCutout` (borderless left D-arc crop), `ConnectedTimelineList`, bottom reflection `LeadCopy` | [`slide-02-cadence.tsx`](../examples/slide-02-cadence.tsx) | `4:5` (`1080×1350`) |
| Indented editorial + bottom-left dual prints (`indented-dual-prints`) | `SpeckledPaperFrame` (`cream`), `ProgressBar`, center-right indented `LeadCopy` + `HaloBulletList`, lower-left overlapping tilted `TapedPolaroid` prints | [`slide-03-warm-rinse.tsx`](../examples/slide-03-warm-rinse.tsx) | `4:5` (`1080×1350`) |
| Right-edge framed print (`right-framed-print`) | `SpeckledPaperFrame` (`tintedSecondary`), `ProgressBar`, left `LeadCopy` + `HaloBulletList`, subtle angled vertical `TapedPolaroid` anchored on right edge | [`slide-04-grind.tsx`](../examples/slide-04-grind.tsx) | `4:5` (`1080×1350`) |
| Bottom-left taped Polaroid + torn paper edge (`taped-corner-left-torn`) | `SpeckledPaperFrame` (`creamAlt`, `tornBottom`), `ProgressBar`, `SubKicker`, bottom-left tilted `TapedPolaroid` with frosted tape, right `HaloBulletList` | [`slide-05-bloom.tsx`](../examples/slide-05-bloom.tsx) | `4:5` (`1080×1350`) |
| Bottom-right taped Polaroid (`taped-corner-right`) | `SpeckledPaperFrame` (`tintedPrimary`), `ProgressBar` (`100%` closer), full-width `LeadCopy`, left `HaloBulletList`, bottom-right tilted `TapedPolaroid` with frosted tape | [`slide-06-pour-savor.tsx`](../examples/slide-06-pour-savor.tsx) | `4:5` (`1080×1350`) |

## Unverified / Adaptable Variants

- **Full-width dual overlapping taped prints (`dual-bottom-prints`)**: Specified in [Layout & Rhythm](layout-rhythm.md) and supported by `TapedPolaroid` + `SpeckledPaperFrame`; not separately rendered in the 6-slide default sample (dual overlapping prints are exercised in the lower-left layout on `slide-03-warm-rinse.tsx`).
- **`3:4` (`1080 × 1440`) portrait adaptation**: Supported by token math (`previewCanvas` height `1440` with expanded lower collage margin); not yet visually blind-tested.
- **CJK cross-script layout**: Supported by bundling a `400`/`500` neo-grotesque CJK font alongside `DM Sans`; not yet visually blind-tested.

## Out of Scope

- **Motion / looping MP4 slides**: This is a pure static editorial print-carousel system.
- **Data charts, dense tables, or UI software screenshots**: Replace numerical dashboards with concise editorial takeaways or choose a data-editorial Style Skill instead.
- **Dark-mode neon, heavy drop-shadow cards, or pill-badge UI chrome**: Violates the quiet physical-paper aesthetic.
- **Account branding / footers / legal disclaimers**: Strictly excluded from slide canvases.
