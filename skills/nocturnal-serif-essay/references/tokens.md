# Design Tokens

## Palette

Strict achromatic nocturnal system — high-contrast bright off-white ink on pure `#000000`, zero chromatic accents, zero gradients, zero drop shadows.

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Void canvas | `bgCanvas` | `#000000` | Every slide background |
| Plate matte | `bgMatte` | `#000000` | Pure-black inner gap inside framed wide plates |
| Primary ink | `inkPrimary` | `#F5F4F0` | Display titles, cover subtitles, headings, body prose, quotes |
| Pure highlight ink | `inkBright` | `#FFFFFF` | SemiBold inline lead-ins and bridge emphasis |
| Secondary ink | `inkSecondary` | `#E4E2DC` | Quote attributions and portrait specimen subtitles (never dim gray) |
| Frame hairline | `borderHairline` | `rgba(255, 255, 255, 0.16)` | 1px outer matte border around wide framed plates |
| Specimen hairline | `borderSpecimen` | `rgba(255, 255, 255, 0.12)` | Subtle 1px edge on corner vignettes and portrait plates |
| Light plate paper | `platePaper` | `#F4F2EC` | Backing for black-ink copperplate engravings |
| Inverted plate ground | `plateDark` | `#050505` | Backing for dark-ground etchings and white-line woodcuts |

### Safe Expansion

- Keep the reading canvas `#000000` and all primary copy `#F5F4F0` / `#FFFFFF` at all times.
- When a portrait specimen features an editorial cover, archival print, or documentary plate, keep its tones strictly inside the crisp `0px`-radius rectangular frame — never tint text or borders.

## Grid, Margins & Spacing (`1080px` width)

- **Horizontal margin**: `92px` left and right (`896px` reading measure; ~8.5% per side).
- **Vertical framing**: Vertically center (`justifyContent: 'center'`) every slide with `96px` top/bottom safety padding (`120px` on `3:4` `1080×1440` slides) so top and bottom voids stay balanced.
- **Corner radius**: `0px` everywhere — sharp editorial plates, never rounded cards.
- **Wide plate matte**: `14px` pure-black matte between the engraving and its `1px solid rgba(255, 255, 255, 0.16)` outer hairline.
- **Paragraph rhythm**: `34–38px` between body paragraphs (`24–28px` between compact taxonomy rows), `44–48px` below lead headings, `60–68px` below hero/portrait plates.
