# Design Tokens

All values below are defined for the primary `1080×1350` (4:5) canvas and exported in [`primitives/tokens.ts`](../primitives/tokens.ts).

## Color Roles

| Role | Value | Usage |
|---|---|---|
| `bgVoid` | `#060605` | Cover & outro base canvas |
| `bgCharcoal` | `#0D0D0C` | Framed vignette surround & distressed paper base |
| `bgArchival` | `#A4A29C` | Optional stop-motion archival paper flash variant on cover |
| `inkPure` | `#F7F5F0` | Cover condensed serif title & interior bold serif quote |
| `inkKicker` | `#F0ECE3` | Quoted handwritten italic English kicker & cover subtitle |
| `inkEssay` | `#DDD9D0` | Outro reflection essay paragraphs & closing manifesto |
| `inkBody` | `rgba(236, 232, 224, 0.80)` | Interior typewriter body copy over dark scrim |
| `inkMuted` | `#86827A` | Subtle archival ghost text & secondary micro-labels |
| `accentPeach` | `#F6D7C1` | Signature warm-peach highlight fill (cover, interior headline, outro echo) |
| `accentPeachInk` | `#121110` | High-contrast dark ink strictly inside `accentPeach` blocks |
| `bokehWarmCore` | `rgba(236, 220, 168, 0.86)` | Soft-focus warm ochre/tungsten light leak core |
| `bokehWarmMid` | `rgba(196, 168, 108, 0.54)` | Secondary amber atmospheric glow |
| `bokehCoolCore` | `rgba(182, 200, 220, 0.62)` | Optional cool moonlight / slate bokeh core |
| `ringStroke` | `rgba(242, 236, 226, 0.56)` | Fleeting thin hand-drawn organic ring/scratch accent on covers |

### Safe Expansion
- Keep canvas luminance dark (`<18%` on covers/outros, `<30%` on interior atmospheric plates).
- Preserve `accentPeach` (`#F6D7C1`) as the single editorial highlighter hue; shift only atmospheric light-leak tints between warm ochre, muted amber, deep forest-slate, or cool monochrome silver.

## Layout Grid & Spacing (`1080×1350`)

- **Outer horizontal margin (interior)**: `76px` (`7%` of width), right safe margin `84px` (`maxWidth: 920px`).
- **Interior editorial anchor**: Bottom-left block resting `110px–126px` from bottom edge; upper `48%–54%` reserved as dark atmospheric negative space or framed vignette plate.
- **Outro essay column**: Centered horizontally (`width: 712px`, `~66%`), left-aligned text; miniaturized cover lockup centered at `top: 150px–210px`.
- **Tier spacing (interior)**:
  - Handwritten English tag → Bold serif quote: `16px`
  - Bold serif quote → Typewriter body copy: `26px`
- **Highlight box padding & edge**: `0 10px 2px`, `borderRadius: 2px`, dual-layer left-to-right `clipPath` wipe with subtle SVG `feDisplacementMap` (`scale: 3.6`) organic marker edge.
- **Ink dissolve mask**: SVG `feTurbulence` (`baseFrequency: 0.045–0.068`, `numOctaves: 3`) + steep linear alpha threshold (`slope: 9.2`) so glyphs emerge from scattered darkroom speckles into crisp strokes, removed completely at `p >= 0.99`.

## Surfaces, Scrims & Micro-Craft

- **Bottom readability scrim (full-bleed interiors)**:
  `linear-gradient(180deg, rgba(8,8,7,0.12) 0%, rgba(8,8,7,0.28) 38%, rgba(8,8,7,0.74) 66%, rgba(8,8,7,0.92) 100%)`
- **Vignette card frame**: `width: 724px`, `height: 680px` (upper-center, `top: 132px`), `borderRadius: 20px`, inner radial dark edge falloff so bottom-left typography overlaps cleanly with zero hard clash.
- **Film grain**: Subtle SVG `feTurbulence` monochrome grain (`opacity: 0.08–0.14`, `mixBlendMode: overlay`), stepping seed at `4fps` on covers/outros for authentic darkroom/Xerox tactility and `8fps` softly on interiors.
- **Shadow discipline**: Subtle soft text shadow (`0 2px 18px rgba(0,0,0,0.45)`) only over full-bleed photographic plates; zero glossy drop shadows, zero neon glows, zero pill badges.
