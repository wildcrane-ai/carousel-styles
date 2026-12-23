# Design Tokens

All pixel tokens target a `1080px` base width (`1080×1440` native 3:4; `1080×1350` at 4:5).

## Palette Roles

| Role | Token | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| Primary dark canvas | `obsidian` | `#0B0B0B` | Main matte dark editorial ground & cover torn-edge upper half |
| Pure graphic black | `pureBlack` | `#000000` | Centered stat + precision comparative ledger slides |
| Sky-wash upper scrim | `skyWash` | `#1B3E66` | Deep slate-blue gradient wash over upper sky on full-bleed photo slides |
| Primary display ink | `inkPrimary` | `#F7F7F5` | Crisp white bold headlines, arrow lists, and emphasis statements |
| Primary reading ink | `inkBody` | `#ECECE8` | High-legibility regular body paragraphs on dark/photo grounds |
| Quiet metadata ink | `inkMuted` | `rgba(247, 247, 245, 0.68)` | Quiet bottom source citations and micro captions only |
| Signature inline accent | `signalGold` | `#F5C419` | Pivotal 2–6 words, one headline figure, or closing lead clause |
| Structural hairline | `hairline` | `rgba(255, 255, 255, 0.18)` | Minimal `1px` data ledger separators only (never decorative rules) |

## Safe Palette Expansion

Keep **Obsidian (`#0B0B0B`)**, **Pure Black (`#000000`)**, and crisp white ink (`#F7F7F5` / `#ECECE8`) invariant across every deck. To align with a domain's mood while preserving full style kinship, you may swap **at most one accent + one sky-wash hue** per deck (`>= 10:1` white-ink contrast on sky wash):

- **Default (Policy / Infrastructure / Global Affairs)**: `signalGold #F5C419` + `skyWash #1B3E66` (deep slate blue).
- **Climate / Oceans / Ecology**: `signalAmber #F4B942` + `skyWash #173D3B` (deep marine teal).
- **Tech / Urban / Industry**: `signalGold #F5C419` + `skyWash #252E4A` (deep twilight indigo).

Never introduce light-paper pastel slides or stack two saturated accent colors on one slide.

## Grid, Margins & Spacing

- **Outer horizontal margin**: `72px` (`contentWidth = 936px` on `1080px` canvas).
- **Top breathing margin**:
  - Cover (`TornEdgeCover`): `120–150px` top padding above centered headline so the headline + subdeck fill the upper half evenly down to the torn-paper edge.
  - Interior slides: `88–104px` top padding (clean, chrome-free masthead; optional subtle `16px` series tag at `48px` only if requested).
- **Bottom safe margin**: `72px` (`60px` at 4:5), except full-bleed lower photos (`y = height`).
- **Vertical rhythm**:
  - Headline → body paragraph: `28–34px`
  - Paragraph → paragraph: `24–28px`
  - Text block → documentary plate: `36–44px`
  - Documentary plate → closing statement: `36–44px`
  - Arrow-list row gap: `32–38px`
- **Diptych gutter**: `18px` between two sharp `0px` documentary frames.

## Craft, Corners & Scrims

- **Photo corners**: Strictly `0px` (sharp editorial crop). Never rounded corners (`>= 8px`) or drop shadows.
- **Torn-edge horizon**: Opaque `#0B0B0B` organic jagged SVG path (`height: 68px`, multi-frequency irregular teeth) overlapping the top edge of the lower documentary photo on covers.
- **Sky-wash scrim**: `linear-gradient(180deg, rgba(27,62,102,0.94) 0%, rgba(27,62,102,0.86) 36%, rgba(27,62,102,0.52) 56%, rgba(27,62,102,0.0) 76%)`.
- **Atmospheric / montage backdrop treatment**: `filter: grayscale(1) brightness(0.32–0.36) contrast(1.15)` paired with `linear-gradient(180deg, rgba(8,8,8,0.52) 0%, rgba(8,8,8,0.32) 50%, rgba(8,8,8,0.62) 100%)` so monochrome silhouettes remain subtly legible behind crisp white text.
- **Photo-overlay text legibility**: Subtle `textShadow: '0 2px 14px rgba(0,0,0,0.62)'` whenever white text sits directly over a full-bleed photograph.
