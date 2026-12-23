# Layout & Swipe Rhythm

New carousels **choose their own page count and layout structures** (comparisons, timelines, data bars, breakdowns, annotated visuals, archival macro views, documentary photography, or quote breathers) to serve the topic. Never clone a rigid slide sequence, never force topic-specific UI props, and never pad thin beats to hit an arbitrary page count.

## Split Architecture

Every carousel opens with **1 full-bleed dark-vignetted cover** followed by **N razor-sharp split documentary slides**:

```text
COVER (Slide 1)                         INNER SLIDES (Slides 2..N)
┌──────────────────────────────┐        ┌──────────────────────────────┐
│                 [Series mark]│        │                              │
│   Unobstructed Focal Subject │        │    Upper Documentary Stage   │
│        (Top 0% – 52%)        │        │      (~62% – 72% height)     │
│                              │        │  Photo / Comparison / Chart  │
│ · · · dark smooth scrim · ·  │        │  Timeline / Card / Macro     │
│   BOLD CONDENSED HEADLINE    │        ├──────────────────────────────┤ <- razor-sharp cut
│   SETUP LINES IN PURE WHITE  │        │ Beat 1 (left-aligned white)  │    (no border line)
│   CLIMAX METRIC IN EMERALD   │        │                              │
│                              │        │ Beat 2 (optional 1 highlight)│  Lower Pure-Black
│      Swipe for the full story → │        │                              │  Subtitle Bar
└──────────────────────────────┘        │ Beat 3 (spoken punchline)    │  (~28% – 38% height)
                                        └──────────────────────────────┘
```

- **Adaptive caption bar**: The lower `#000000` subtitle bar dynamically hugs 2–3 short spoken beats (`padding: 36px 44px 48px 40px`, `26px` vertical gap). Tighter 2–3 line captions let the upper visual stage breathe taller (~70–72%); fuller 4–5 line captions expand the black bar to ~36–38% while anchoring the bottom margin consistently at `48px`.
- **Razor-sharp division**: Never draw a divider stroke, shadow, or rounded top corner along the seam between stage and subtitle bar. The crisp horizontal cut creates the system's signature widescreen documentary feel.

## Compositional Repertoire (Domain-Agnostic)

Compose each inner slide by pairing `SplitSlide` with whichever upper-stage pattern best clarifies that slide's single claim:

| Layout Pattern | Core Primitives | Visual Craft | Best Narrative Use |
| --- | --- | --- | --- |
| **Dark-Vignetted Cover** | `CoverSlide` + `CoverMetric` | Full-bleed candid scene or portrait, deep bottom `#000000` vignette, massive centered condensed headline, single emerald metric, subtle bottom swipe cue | Open with sharp tension and one concrete outcome |
| **Candid Documentary Photo** | `PhotoStage` | Full-bleed unframed 35mm photography (people, spaces, hands-in-action, moody closing frame) | Ground the narrative in physical reality, human effort, or quiet reflection |
| **Before / After or Side-by-Side Comparison** | `PhotoComparisonStage` or `StudioStage` + `SplitComparisonCard` | Clean two-column contrast (split photos or structured editorial columns with restrained crimson/emerald polarity) | Clarify what changed, diagnose structural failure vs. fix, or contrast two eras |
| **Annotated Evidence / Data Breakdown** | `StudioStage (neutral)` + `FramedCard (raw)` + `InkAnnotation` + `DocumentaryDataBar` | Cool studio gray gradient (`#EEEEEE → #7D7D7D`), plain raw card or horizontal bar graphic, thick hand-drawn black curved arrow + bold 1–2 line editorial callout | Spotlight a surprising bottleneck, cost breakdown, or scrappy first experiment |
| **Archival / Optical Macro Focus** | `OpticalMacroLens` | Subtle horizontal scanline texture + peripheral dark radial vignette keeping the center razor-sharp | Evoke a real camera close-up of a ledger, blueprint, field note, archive entry, or screen detail |
| **Framed Milestone / Timeline Showcase** | `StudioStage (skySlate / tealSlate / stoneSlate)` + `FramedCard (polished)` + `DocumentaryTimeline` | Atmospheric gradient backdrop framing a `22px`-rounded floating white card with soft elevation shadow | Map a multi-month transformation, process breakdown, or finished system state |
| **Typographic Quote / Stat Breather** | `StudioStage (dark / paper)` + `QuoteStage` | Quiet high-contrast typographic stage with one giant focal figure or short pulled quote and generous negative space | Slow the swipe tempo before a turning point or closing takeaway |

## Swipe Cadence & Pacing

- **Texture alternation**: Avoid repeating the exact same upper-stage treatment more than twice in a row. Alternate tactile candid photography with structured graphic/editorial stages (comparisons, data bars, timelines, annotated cards, macro views) so every swipe refreshes the eye.
- **Story-led sequencing**: Choose structures for the specific subject — e.g., an urban renovation story might move **Cover → Diagnostic Comparison → Bottleneck Data Bar + Ink Callout → Candid Site Photo → 4-Step Timeline → Real-World Scene Proof → Closing Portrait & Quote**, whereas a craft or research story might lead with a macro archival log and side-by-side material comparison.
- **Earned closing**: Finish quietly — either a moody candid documentary frame (`PhotoStage`) or a calm typographic breather with a direct human takeaway in quotation marks, avoiding loud promotional banners.

## Soft Density Compass

Guide content volume through **breathing room, focal hierarchy, and spoken cadence** — never mechanical word caps:

- **One focal judgment per slide**: Each slide advances one clear observation or proof point. If a slide tries to deliver two separate charts or a fourth caption paragraph, split it into two slides.
- **2–3 short spoken beats in the black bar**: Write captions as crisp, natural spoken narration (typically 3–5 visual lines total). Let the right edge stay naturally ragged; ample pure-black space on the right signals editorial confidence and effortless scanning.
- **Zero decorative noise**: No bullet dots, no emojis, no slide counters (`01/08`), and no colorful pill tags inside the black subtitle bar.
- **Strict semantic restraint**: Keep ~60–70% of inner slides completely pure white (`#FFFFFF`). Highlight only the decisive friction phrase in crimson (`#F43336`) or positive milestone phrase in emerald (`#3ECF8E`), and **never combine red and green on the same slide**.
