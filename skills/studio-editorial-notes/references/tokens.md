# Design Tokens

All numeric measurements target the native `1080×1350` (`4:5`) canvas. See `primitives/tokens.ts` for typed exports.

## Color Roles

| Role | Token | Hex / Value | Usage |
|---|---|---|---|
| **Primary canvas** | `PALETTE.canvas` | `#F9F8F6` | Default smooth warm-alabaster background and lower split half |
| **Muted split canvas** | `PALETTE.splitMuted` | `#EFEFEF` | Upper half of stacked split comparisons only |
| **Elevated light card** | `PALETTE.cardWhite` / `cardElevated` | `#FFFFFF` / `#FEFEFE` | Floating editorial cards, evidence stages, focused card |
| **Dark contrast card** | `PALETTE.cardDark` | `#161B21` | High-contrast dark photo/editorial cards inside collage fans |
| **Warm sand card** | `PALETTE.cardWarmSand` | `#F6F0E4` | Muted trade-off card, editorial chart backdrop, or diagram panel |
| **Primary ink** | `PALETTE.ink` | `#101010` | Display titles, headlines, body copy, list statements |
| **Secondary / meta ink** | `PALETTE.inkMuted` | `#626363` | Captions, source notes, subtle eyebrows, muted labels |
| **Faint ink** | `PALETTE.inkFaint` | `#9A9A98` | Struck-through secondary items |
| **Warm divider** | `PALETTE.dividerWarm` | `#E4E3E2` | `1.5px` horizontal rules between numbered ledger rows |
| **Cool divider** | `PALETTE.dividerCool` | `#E6EAF0` | `1.5px` midline rule between `#EFEFEF` and `#F9F8F6` halves |
| **Editorial vermilion** | `PALETTE.vermilion` | `#D83428` | Kickers, `01/02/03` indices, subheads, insight paragraphs, active bars |
| **Ice-blue highlight** | `PALETTE.iceBlue` | `#C5DDF8` | Sharp `0px`-radius text highlight wash behind key words and italic asides |
| **Selection pin blue** | `PALETTE.selectionBlue` | `#0870F4` | Vertical pin bars and circular drag dots on `<SelectionHighlight>` |
| **Positive pill fill / ink** | `PALETTE.iceBluePill` / `cobaltText` | `#C8E5FC` / `#0251B7` | Positive semantic pill badges on comparison slides |

### Safe Accent Expansion

- **Default editorial warmth**: Keep vermilion (`#D83428`) + pinned ice-blue (`#C5DDF8` / `#0870F4`) across an entire deck; interior slides mostly use vermilion alone so the ice-blue selection motif retains high focal punch.
- **Cool technical swap (optional)**: For engineering or strictly systems decks, swap `#D83428` to cobalt (`#2563EB`) across all kicker/index/insight roles while retaining `#F9F8F6` canvas and `#C5DDF8` / `#0870F4` selection highlights. Never mix vermilion and cobalt as equal primaries on the same slide.

## Grid, Margins & Ratios

- **Horizontal safe margin**: `84px` (`7.8%` of `1080px`) on all left-aligned layouts; `64–96px` side cushion for centered wide cover headlines.
- **Top margin**: `84px` (`~6.2%`) for structured lists, comparisons, and notes; `136–150px` (`~10.5%`) for pure-type Principle Cards.
- **Bottom breathing room**: `72–96px`.
- **Ratio scaling**:
  - `3:4` (`1080×1440`): Add `+24px` to top/bottom margins and `+40px` to visual stages; keep `84px` horizontal margin and font scale unchanged.
  - `1:1` (`1080×1080`): Trim top/bottom margins to `64px` (`104px` on pure-type slides), trim cover display to `92px`, and keep ledgers to 3 items.

## Radii, Borders, Shadows & Tilt

- **Radii**: `0px` highlight wash · `18px` floating collage cards · `20px` evidence stage cards · `24px` trade-off cards · `999px` semantic pills.
- **Borders**: `1px solid rgba(16, 16, 16, 0.08)` on light cards resting on `#F9F8F6` or `#EFEFEF`; `2px solid #FFFFFF` on warm-sand `#F6F0E4` cards; none on dark cards.
- **Shadows**: Soft, wide ambient shadows only (`0 22px 48px rgba(16,16,16,0.11), 0 6px 16px rgba(16,16,16,0.05)` for floating collage cards; `0 14px 34px rgba(16,16,16,0.07), 0 3px 10px rgba(16,16,16,0.03)` for stage cards). Never use hard zero-blur offset shadows.
- **Card tilt bounds**: Keep floating card rotations within **`-9°` to `+9°`** (`-8°` to `-6°` left flanking, `0°` to `±6°` center, `+6°` to `+8°` right flanking).
- **Surface finish**: Strictly flat, smooth `#F9F8F6`—zero grain, paper texture, dot grids, or background gradients.
