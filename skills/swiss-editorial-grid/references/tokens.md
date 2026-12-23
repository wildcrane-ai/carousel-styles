# Design Tokens & Grid System

All spatial values are calibrated to the `4:5` master canvas (`1080 × 1350`) with proportional adaptation for `3:4` (`1080 × 1440`).

## Canvas Dimensions

| Target | Aspect | Width × Height | Use |
| --- | --- | --- | --- |
| Instagram (default) | `4:5` | `1080 × 1350` | Standard editorial carousel |
| Xiaohongshu | `3:4` | `1080 × 1440` | Vertical Chinese social feed (`+90px` vertical breathing) |

## Palette Roles (Achromatic Swiss Core)

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Gallery canvas | `canvas` | `#FFFFFF` | Primary slide background |
| Primary ink | `inkPrimary` | `#0A0A0A` | Headlines, step numbers, primary body |
| Muted ink | `inkMuted` | `#737373` | `vs.`, muted left section tags (`01 Label`), spec section keys (`Method`, `Notes` / `参数`, `要点`) |
| Subtle ink | `inkSubtle` | `#9A9A9A` | Secondary captions, subtle metadata |
| Muted surface | `surfaceMuted` | `#F7F7F7` | Optional light neutral backing inside white-ground graphics or diagrams |
| Hairline border | `borderHairline` | `#E5E5E5` | Optional `1px` edge separation for light/white-ground centered visuals only |
| Photo ink (primary) | `photoInk` | `#FFFFFF` | Headline Line 1, wordmark, photo corner captions |
| Photo ink (muted) | `photoInkMuted` | `rgba(255, 255, 255, 0.78)` | Two-tone cover/closer secondary line |
| Photo whisper scrim | `photoScrim` | `linear-gradient(to top, rgba(0,0,0,0.44) 0%, rgba(0,0,0,0) 36%)` | Optional bottom-edge readability scrim on bright photo cards only |

### Safe Color Expansion Rule
Color enters the carousel **exclusively through visual media** (photography, editorial artwork, diagrams, or atmospheric tiles). Never tint the `#FFFFFF` slide canvas, never add colored heading pills, and never decorate typography with brand accent fills.

## Alignment Rails & Margins

- **Outer margin (`marginX`)**:
  - `44px` (`~4.1%`) on full-bleed photo covers, `numbered-step`, `multi-grid-showcase`, and `closing-cta`.
  - `52px` (`~4.8%`) on `comparison-cover`, `dual-compare`, and `spec-breakdown`.
- **Three Signature Structural Grids**:
  1. **Asymmetric Left Rail (`27% / 73%`)**: Left column `0 → 292px` holds only top-left zero-padded index (`01`) or stays intentionally empty white space; right content column starts at `x = 292px` (`27%`) for both the step title and the bottom statement.
  2. **Top-Split Header (`45% / 55%`)**: Left slot (`44px → 460px`) holds muted gray `01 Section`; right slot (`486px → 1036px`, starting at `45%`) holds crisp black 2–3 line description.
  3. **Full-Width Editorial Stack**: Left-aligned at `52px` margin; tiny wordmark (`y = 44px`), large numbered display header (`y = 112px`), generous open gap (`48–64px`), then full-width photo grid or spec blocks.

## Spacing Scale (`px` at `1080w`)

- `xs`: `12px` — tight inline icon/label gap
- `sm`: `16px` — inner gutter in `multi-grid-showcase` (2+3 grid)
- `md`: `28px` — vertical rhythm between spec label and body, or card caption inset
- `lg`: `36px` — gutter between `dual-compare` or `comparison-cover` photo cards
- `xl`: `48px` — standard outer frame padding / major header-to-media gap
- `2xl`: `72px` — section separator on `spec-breakdown` or breathing buffer above bottom copy

## Radii, Borders & Elevation

| Element | Border radius | Border | Shadow |
| --- | --- | --- | --- |
| Dual-compare / Comparison-cover photo card | `44px` | None | None (strictly flat) |
| Centered stage visual (photograph / full-color artwork) | `28–36px` | None | None (strictly flat) |
| Centered light-ground visual (white-background diagram / graphic / card) | `22px` | `1px solid #E5E5E5` | `0 20px 56px rgba(0, 0, 0, 0.08)` |
| Multi-grid (2+3) tile | `28px` | None | None (strictly flat) |
| Bleed atmospheric tile strip | `24px` | None | None |

## Texture Policy
- White canvas slides stay **100% crisp digital Swiss white (`#FFFFFF`)** — no paper noise overlay, no vignette, no dot grid.
- Film grain and analog warmth live **inside the photographs**, creating deliberate tension between tactile imagery and razor-clean modernist typography.
