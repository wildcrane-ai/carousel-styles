# Coverage & Boundaries

Verified via isolated blind subagent test on an unrelated cross-domain English topic (*Why Quiet Rooms Make Better Cities*, `4:5` `1080×1350`, 8 slides: 4 pure-type + 4 sparse museum-grade monochrome plates) using only this Skill package and bundled offline EB Garamond fonts.

## Verified Archetypes (7 Verified · 8 Example Slides)

| Archetype | Primary Primitive(s) | Example Slide(s) | Intended Use |
| --- | --- | --- | --- |
| Hero plate cover | `NocturnalCanvas`, `HeroPlateFrame`, `DisplayTitle`, `CoverSubtitle` | [`01-cover.tsx`](../examples/01-cover.tsx) | Vertically centered opening pairing a wide framed copperplate engraving with a commanding serif title and bright subtitle |
| Pure-type multi-paragraph essay | `NocturnalCanvas`, `LeadHeading`, `EssayParagraph` | [`02-noise-and-density.tsx`](../examples/02-noise-and-density.tsx), [`05-civic-commons.tsx`](../examples/05-civic-commons.tsx) | Vertically centered narrative exposition (3–4 paragraphs) with optional SemiBold (`600`) bridge paragraph |
| Bold-lead-in analytical breakdown | `NocturnalCanvas`, `LeadHeading`, `LeadInItem` | [`03-porous-matter.tsx`](../examples/03-porous-matter.tsx) | Dense taxonomy or principles using SemiBold inline lead-ins (`Term.`) |
| Portrait specimen + commentary | `NocturnalCanvas`, `PortraitSpecimenRow`, `EssayParagraph` | [`04-bramantes-cloister.tsx`](../examples/04-bramantes-cloister.tsx) | Full-bleed vertical archival plate beside large specimen metadata and 3 commentary paragraphs |
| Corner specimen + numbered framework | `NocturnalCanvas`, `CornerSpecimenHeader`, `NumberedStepList`, `EssayParagraph` | [`06-three-thresholds.tsx`](../examples/06-three-thresholds.tsx) | Structured step-by-step method anchored by a `230×230px` top-right dark-ground engraving |
| Italic pull-quote breather | `NocturnalCanvas`, `ItalicQuote`, `AttributionLine` | [`07-pallasmaa-quote.tsx`](../examples/07-pallasmaa-quote.tsx) | Quiet mid-deck cadence reset in calligraphic EB Garamond italic |
| Synthesis closing | `NocturnalCanvas`, `CornerSpecimenHeader`, `LeadInItem`, `ClosingReflection` | [`08-synthesis-closing.tsx`](../examples/08-synthesis-closing.tsx) | Self-contained full-deck summary with top-right inverted woodcut emblem and zero external link-in-bio CTA |

## Unverified Variants & Out-of-Scope Boundaries

- **Chapter plate + prose (`HeroPlateFrame` mid-deck) & Aphorism breather (`AphorismBlock`)**: Implemented in `primitives/` and documented in [layout-rhythm.md](layout-rhythm.md); the 8-slide blind test exercised the hero cover, italic pull-quote, and specimen layouts instead.
- **`3:4` (`1080×1440`) canvas & CJK serif mapping**: Supported via `CANVAS_3_4` and [typography.md](typography.md); blind test verified default `4:5` English typography.
- **Data charts & dense tables**: Not supported — this grammar avoids grids, bars, and multi-column telemetry in favor of prose and sparse archival plates.
- **Procedural SVG illustrations**: Explicitly disallowed — flat vector wireframes break visual kinship with museum copperplate engravings and tonal plates.
- **Motion / looping MP4**: Static still carousel only; no animation timing helpers are bundled.
- **Chromatic accent systems**: Pure `#000000` + bright off-white monochrome ink only; neon highlights, colored badges, and rounded UI cards break style kinship.
- **External funnel CTAs**: "Link in bio" teasers and comment-keyword promo slides are intentionally excluded.
