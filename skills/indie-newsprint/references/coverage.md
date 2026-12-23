# Coverage & Boundaries

## Verified Archetypes

| Archetype | Aspect Ratio | Verified Example | Notes |
| --- | --- | --- | --- |
| Framed Print Cover (`FramedPrintCover`) | `3:4` (`1080×1440`) | `examples/01-cover.tsx` | Warm stock, `2px` ink-bordered white condensed headline box, 2-up photo panes, marigold accent serif deck box |
| Essay Opener (`EssayOpener`) | `3:4` (`1080×1440`) | `examples/02-essay-opener.tsx` | Single-rule masthead, sans lead-in above oversized bold serif thesis, bottom colophon rule |
| Newsprint Editorial Essay (`NewsprintEssay`) | `3:4` (`1080×1440`) | `examples/03-essay-body.tsx`, `examples/05-essay-nuance.tsx` | Multi-paragraph long-form reading prose, bold+italic serif headlines, generous margins |
| Story with Supporting Photo (`StoryWithPhoto`) | `3:4` (`1080×1440`) | `examples/04-story-photo.tsx` | Double-rule masthead, serif headline + explanatory deck, sharp `0px` photo, dual credits |
| Photo Medallion Feature (`PhotoMedallionFeature`) | `3:4` (`1080×1440`) | `examples/06-medallion-feature.tsx` | Rectangular photo + overlapping `2px`-bordered `CircularMedallion` detail crop + bold headline & prose |
| Full-Bleed Documentary Feature (`FullBleedFeature`) | `3:4` (`1080×1440`) | `examples/07-fullbleed-feature.tsx` | White double-rule masthead, brush highlight on condensed headline, scrim, white summary & credit |
| Broadsheet Closing (`BroadsheetClosing`) | `3:4` (`1080×1440`) | `examples/08-closing.tsx` | Self-contained numbered broadsheet takeaways (`StructuredList`) under accent heading strip, zero external link stubs |

## Unverified / Out of Scope

- **Motion / looping MP4 slides**: This style is static print broadsheet; animated timelines are out of scope.
- **Dense data charts & diagrams**: Use structured numbered takeaways (`StructuredList`) or short narrative proof rather than multi-series charts or flowcharts.
- **1:1 square or 16:9 landscape**: Designed for vertical mobile reading (`3:4` verified; `4:5` supported via `CANVAS.ratio4x5` with tighter vertical spacing).
- **Chinese (`lang="zh"`) optical run**: Typography rules are specified in `references/typography.md`; blind-verified example deck is in English.
