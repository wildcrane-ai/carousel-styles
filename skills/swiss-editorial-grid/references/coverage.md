# Style Coverage & Verification Status

Verified via isolated blind subagent test on an unrelated Simplified Chinese editorial topic (`4:5` `1080 × 1350`, 8-slide custom sequence) using only this Skill package and domain-authentic photography plates.

## Page Types (8 Defined · 8 Verified)

| Page type | Status | Blind-test verification notes |
| --- | --- | --- |
| `photo-cover` | Verified | Full-bleed 35mm editorial photo cover (Variant A mid-left Regular CJK headline over dark tonal pocket, two-weight wordmark, bottom-left swipe cue) |
| `comparison-cover` | Verified | White-canvas `A vs. B` display cover with muted `#737373` connector and 2 stacked `44px`-radius flat photo cards |
| `numbered-step` | Verified | `27%` asymmetric rail with top `01` + CJK title, centered flat `32px`-radius focal photograph (`CenteredStage`), bottom-right `27%`-aligned 3-line takeaway |
| `tile-bleed-statement` | Verified | 2-row staggered top-bleed blurred photo tiles (interior-only white icon + short tag) + wide white breathing void + `27%`-aligned Regular statement |
| `dual-compare` | Verified | Tiny top-left wordmark + `02` numbered CJK header + 2 vertical `44px`-radius flat photo cards with bare bottom-left white captions |
| `spec-breakdown` | Verified | Tiny wordmark + `03` numbered header + 3 muted-gray section keys + crisp Regular CJK paragraphs (`lh 1.48`) with ~42% open whitespace |
| `multi-grid-showcase` | Verified | `45% / 55%` top-split header + `2+3` `28px`-radius flat photo grid with bare bottom-left captions |
| `closing-cta` | Verified | Variant A gallery typographic closer (top-left minimal monogram, 70%+ white breathing space, mid-left 3-line Regular verdict, quiet bottom-left CTA) |

## Observed-but-Unverified Variants & Known Boundaries

- **Photo cover Variant B (bottom two-tone headline) & Closing Variant B (full-bleed photo closer)**: Documented in `references/layout-rhythm.md` from the source family; static blind test exercised Variant A for both cover and closer.
- **Light-ground framed center stage (`CenteredStage` with `framed={true}`)**: Supported via `1px solid #E5E5E5` hairline + soft ambient shadow when a centered graphic sits on a pure-white background; blind test exercised the default flat photographic stage (`framed={false}`).
- **Animated center-stage clips & synchronized multi-angle video grids**: Observed in source carousels (`4:5` looping `.mp4` clips). Static TSX verification covers static layout geometry, framing, and typography; motion playback is out of scope for static TSX slides.
- **Dense data tables or multi-series charts**: Outside this minimalist editorial grammar; break quantitative comparisons into `dual-compare` + `spec-breakdown` pairs instead.
- **Chinese `3:4` Xiaohongshu canvas (`1080 × 1440`)**: Supported via token adaptation (`CANVAS.xhs34`, `+90px` vertical breathing); blind test verified default `4:5` (`1080 × 1350`).
