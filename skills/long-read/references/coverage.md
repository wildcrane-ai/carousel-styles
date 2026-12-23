# Coverage & Boundaries

Tracks page archetypes, editorial tracks, and target environments verified through isolated blind testing.

## Verified Archetypes & Example Index

- **Briefing track (baseline, `examples/`)**:
  - Centered statement cover — [01-cover.tsx](../examples/01-cover.tsx) (`grey`, wide-tracked `Masthead`, EN `4:5`)
  - Long-form briefing — [02-article.tsx](../examples/02-article.tsx) (`grey`, `CornerTag`, sans prose with inline bold anchors + `BulletList`, ZH `3:4`)
  - Dark charcoal closing quote — [03-dark-quote.tsx](../examples/03-dark-quote.tsx) (`charcoal`, `192px` horizontal margins, off-white `PullQuote`, ZH `4:5`)
  - Supported in `primitives/` & rules (no standalone file in `examples/`): tagged editorial cover (`CornerTag`, upper-third headline), `PhotoSplitPanel` + `SeriesKicker`, two-column `ComparisonColumns`, and numbered `BreakdownRow`.
- **Op-ed essay track (expanded, `examples/night-trains/`, EN `4:5`)**:
  - Full-bleed documentary photo cover — [01-cover.tsx](../examples/night-trains/01-cover.tsx) (`PhotoBackdrop`, `topCredit`, centered white headline & subtitle, centered `BrandFooter`)
  - Embedded oversized inline pull-quote essay — [02-pull-quote.tsx](../examples/night-trains/02-pull-quote.tsx) (wrapped `RunningHeader`, bottom-left brand + bottom-right `swipeArrow`, `PullQuote variant="inline"`)
  - Investigative question list — [03-questions.tsx](../examples/night-trains/03-questions.tsx) (`BulletList dense` with italic `kicker` and bold-italic `closingItem`)
  - Dark charcoal closing quote — [08-closing-quote.tsx](../examples/night-trains/08-closing-quote.tsx) (`charcoal`, `192px` horizontal margins, off-white `PullQuote`, EN `4:5`)
  - Supported in `primitives/` & rules (no standalone file in `examples/`): reflective italic prose (`italicEn`) with bold-italic `Subhead`, and full-bleed dark-scrim statement closing (`PhotoBackdrop` + centered white manifesto).
- **Investigative feature & dossier track (expanded, `examples/night-trains/`, EN `4:5`)**:
  - Halftone cutout opener — [04-halftone-feature.tsx](../examples/night-trains/04-halftone-feature.tsx) (`white`, inline `Title //` `RunningHeader`, multiply-blended `HalftonePlate`, `Prose serif` + bold sans thesis, co-branded `BrandFooter`)
  - Bullet-free bold-lead archive list — [05-corridor-archive.tsx](../examples/night-trains/05-corridor-archive.tsx) (`white`, faint diagonal `watermarkSrc`, `DossierEntryList` with bold serif lead-ins)
  - Monochrome highlight map slide — [06-corridor-map.tsx](../examples/night-trains/06-corridor-map.tsx) (`white`, `Prose serif` + bold sans stat callout + multiply-blended `EditorialMapPlate`)
  - Structured dossier entry — [07-dossier-entry.tsx](../examples/night-trains/07-dossier-entry.tsx) (`grey`, inline `Title //` `RunningHeader`, `Headline` + `1px` `HairlineMetaStrip` + stacked `DossierSection`)

## Known Boundaries

- **Static print-editorial only**: Pure static PNG stills—no video clips, looping motion, or kinetic overlays.
- **No mechanical auto-pagination**: Authors structure self-contained slides by hand using soft density cues instead of runtime overflow splitting.
- **No multi-series data charts**: Supports hairline breakdowns, two-column comparisons, and minimal monochrome highlight maps; complex multi-series charts belong in a dedicated data-story style.
- **Photo-free decks supported**: Pure-typography decks work cleanly across all three tracks without photography or illustrations.
