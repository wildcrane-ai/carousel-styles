# Coverage & Verification Matrix

Records which compositional patterns and transferable visual motifs are backed by isolated heteromorphic blind verification, plus observed-but-unverified variations and scope boundaries.

## Verified Compositional Patterns & Craft Motifs

Validated through an isolated **8-slide `1:1` (`1080 × 1080`) English documentary blind build** on an unrelated non-software civic restoration subject (a 1954 single-screen neighborhood cinema revived by two projectionists and a local co-op), using structurally distinct layouts rather than cloning any benchmark post's slide order or topic-specific props:

| Layout Pattern | Primitives Exercised | Verified Transferable Craft Motifs |
| --- | --- | --- |
| **Dark-Vignetted Cover** | `CoverSlide` + `CoverMetric` | Full-bleed candid 35mm portrait (subject framed in upper half), smooth dark bottom scrim into `#000000`, subtle top-right series mark, ultra-bold condensed uppercase English headline (`Barlow Condensed`) + single `#3ECF8E` outcome metric, centered bottom swipe cue |
| **Optical Macro Archival Log** | `SplitSlide` + `OpticalMacroLens` | Subtle repeating horizontal scanlines, elliptical peripheral depth-of-field vignette focusing cleanly on a municipal building inspection log, razor-sharp cut into pure-white 3-beat voiceover |
| **Annotated Data Breakdown** | `SplitSlide` + `StudioStage (neutral)` + `FramedCard (raw)` + `DocumentaryDataBar` + `InkAnnotation` | Cool studio gray vertical sweep (`#EEEEEE → #7D7D7D`), utilitarian `10px` bordered card holding horizontal cost/revenue bars, thick hand-drawn curved black ink arrow + bold editorial callout, `#F43336` crimson friction highlight |
| **Tactile Documentary Craft Scene** | `SplitSlide` + `PhotoStage` | Full-bleed unframed 35mm close-up of real hands threading celluloid film reels (`objectPosition` tuned for upper `3:2` crop), razor-sharp pure-black subtitle cut, pure-white 3-beat voiceover |
| **Atmospheric Floating Timeline** | `SplitSlide` + `StudioStage (skySlate)` + `FramedCard (polished)` + `DocumentaryTimeline` | Signature sky-to-slate gradient backdrop framing a `22px`-rounded elevated white card with a 4-phase chronological restoration strip, `#3ECF8E` emerald turning-point highlight |
| **Candid Community Scene** | `SplitSlide` + `PhotoStage` | Warm 35mm candid crowd scene inside the auditorium, alternating visual texture between structured cards, pure-white 3-beat voiceover |
| **Two-Column Metrics Comparison** | `SplitSlide` + `StudioStage (stoneSlate)` + `SplitComparisonCard` | Warm stone-slate gradient backdrop framing a 5-row before/after editorial contrast (`neutral` vs. `green`, zero red/green clash), pure-white 3-beat voiceover |
| **Quiet Closing Portrait & Quote** | `SplitSlide` + `PhotoStage` | Moody pre-show auditorium portrait + calm 3-beat documentary reflection closing with a direct quoted takeaway |

## Observed-But-Unverified Variations

- **`4:5` (`1080 × 1350`) and `3:4` (`1080 × 1440`) vertical canvases**: Supported via `Canvas` / `CoverSlide` / `SplitSlide` dimensions and documented in [typography.md](typography.md), not yet audited in a separate vertical blind build.
- **`PhotoComparisonStage`, `QuoteStage`, and `tealSlate` backdrop**: Implemented and strictly typechecked in [StageCraft.tsx](../primitives/StageCraft.tsx); `tealSlate` was visually audited in an earlier pass while `PhotoComparisonStage` and `QuoteStage` await a topic that calls for them.
- **Optional `locale="zh"` preset**: Retained in `CoverSlide` and `SplitSlide` for CJK portability when needed; default builds run `locale="en"`.

## Known Boundaries

- **Static carousels only**: Designed for static `.tsx` / image carousel slides; animated video reels and motion timelines are out of scope.
- **Documentary editorial restraint**: Built for real-world stories, fieldwork, civic/craft transformations, and business turnarounds with tangible proof; not intended for cartoon mascot decks or dense multi-column poster walls.
- **Offline determinism**: Relies solely on locally installed system font stacks (`Barlow Condensed`, `Inter`, `Georgia` with cross-platform fallbacks), relative `<img src="./images/..." />` paths, and locally copied `./primitives` modules.
