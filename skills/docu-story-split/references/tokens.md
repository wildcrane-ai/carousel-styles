# Design Tokens

All spatial measurements are calibrated to the native `1080 × 1080` (`1:1`) canvas and adapt cleanly to `4:5` (`1080 × 1350`) or `3:4` (`1080 × 1440`) by expanding the upper stage.

## Color Palette Roles

| Token | Hex / Value | Role | Usage Rules |
| --- | --- | --- | --- |
| `bg.canvas` | `#000000` | Root canvas & lower subtitle bar | Always true black; never soften to charcoal `#1A1A1A` |
| `ink.primary` | `#FFFFFF` | Cover headline, swipe cue, inner subtitle copy | Crisp full-contrast white on pure black |
| `ink.muted` | `rgba(255,255,255,0.72)` | Optional top-right watermark sub-line or secondary dark-stage label | Never dim inner narrative beats |
| `accent.positive` | `#3ECF8E` | Emerald-mint highlight (cover outcome figure, inner milestone/turning point, positive bar/marker) | One focal phrase on cover; sparse use on 1–2 breakthrough slides |
| `accent.friction` | `#F43336` | Crimson highlight (pain points, bottlenecks, losses, negative comparison markers) | Sparse use on 1–2 problem slides; never paired with emerald on the same slide |
| `ink.stageDark` | `#0A0A0A` | Hand-drawn ink arrow, editorial callout text, primary ink on light cards | High contrast against light studio gray or paper surfaces |
| `ink.stageMuted` | `#525866` | Secondary metadata, axis labels, and captions inside light editorial cards | Keeps structured graphics crisp and subordinate to focal numbers |
| `stage.neutral` | `#EEEEEE → #D9D9D9 → #AEAEAE → #7D7D7D` | Neutral studio vertical sweep | Ideal for raw cards, annotated breakdowns, and hand-drawn ink callouts |
| `stage.skySlate` | `#75C4EF → #64B0D9 → #4D85A4 → #365B6F` | Signature atmospheric vertical gradient | Frames polished `22px` floating cards (timelines, comparisons, finished systems) |
| `stage.paper` | `#F3F4F6` / `#FFFFFF` | Editorial archival / document stage | Clean neutral surface for archival macro views or structured comparisons |
| `stage.dark` | `#111317` | Low-key dark stage | Moody typographic quote/stat breathers or dark photography fallback |

### Safe Expansion Rules

- **Preserve the structural fingerprint**: `#000000`, `#FFFFFF`, `#3ECF8E`, and `#F43336` are non-negotiable across all topics.
- **Atmospheric backdrop expansions**: Default to `skySlate` (`#75C4EF → #365B6F`) for framed showcase stages. When a subject's visual mood calls for warmer or greener tonal harmony, shift cleanly to **`tealSlate` (`#6ECBC2 → #2E5A59`)** or **`stoneSlate` (`#C8BEB2 → #5B554E`)** — always keeping top luminance airy and bottom luminance deep enough to meet `#000000` with clean contrast.

## Grid, Margins & Spacing Scale

| Token | Value (`1080px` base) | Notes |
| --- | --- | --- |
| `canvas.width` | `1080px` | Native square width |
| `canvas.height` | `1080px` | Native `1:1` (`1350` for `4:5`, `1440` for `3:4`) |
| `cover.padX` | `72px` | Keeps cover headline within ~86% safe width |
| `cover.bottomPad` | `30px` | Bottom clearance below swipe cue |
| `cover.headlineToCta` | `34px` | Distinct gap between display headline and swipe cue |
| `cover.watermarkInset` | `28px` top / `34px` right | Optional subtle series/creator mark |
| `caption.padTop` | `36px` | Consistent top clearance inside black subtitle bar |
| `caption.padX` | `40px` left / `44px` right | Signature tight-left documentary alignment |
| `caption.padBottom` | `48px` | Anchored bottom baseline across every inner slide |
| `caption.beatGap` | `26px` | Breathing rhythm between spoken beats |
| `stage.padEditorial` | `36px 56px` | Generous outer breathing margin for structured editorial cards/charts |

## Radii, Elevation & Surface Treatments

- **Documentary photography (`PhotoStage`, `PhotoComparisonStage`)**: `borderRadius: 0`, full bleed to top/left/right edges, zero drop shadow.
- **Cover dark scrim**: Multi-stop vertical gradient over the upper image — `rgba(0,0,0,0.10)` at `0%` → `rgba(0,0,0,0.18)` at `38%` → `rgba(0,0,0,0.68)` at `62%` → `rgba(0,0,0,0.96)` at `82%` → `#000000` at `92%–100%`. Protects upper subject clarity while guaranteeing razor-sharp legibility behind the headline.
- **Optical macro lens (`OpticalMacroLens`)**: Subtle repeating horizontal scanlines (`1px` line every `3.5px` at `0.055` opacity) layered under an elliptical radial vignette (`rgba(0,0,0,0)` center → `rgba(0,0,0,0.62)` outer edge) and inset soft-focus shadow, creating authentic camera-on-surface depth without locking to any single app or document type.
- **Raw framed card (`FramedCard tone="raw"`)**: `borderRadius: 10px`, crisp `2px solid #1E1E1E` outline, `0 18px 40px rgba(0,0,0,0.22)` shadow — utilitarian, tactile, draft-like.
- **Polished framed card (`FramedCard tone="polished"`)**: `borderRadius: 22px`, `1px solid rgba(255,255,255,0.28)` hairline edge, `0 24px 64px rgba(0,0,0,0.28)` elevation — clean modern documentary presentation.
- **Hand-drawn ink arrow (`InkAnnotation`)**: Organic `10px` round-capped SVG brush strokes (`#0A0A0A` on light studio backdrops, `#FFFFFF` on dark stages) paired with tight-tracked `800`-weight callout text.
