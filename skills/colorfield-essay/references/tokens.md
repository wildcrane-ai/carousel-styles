# Design Tokens

All colors are **flat, ungrained, matte architectural pigments**—warm paper grounds paired with soft charcoal-espresso ink and low-chroma mid-century gouache tones.

## Matte Paper Surfaces (Body & Cover Grounds)

| Token | Hex | Role |
| --- | --- | --- |
| `paper.parchment` | `#F4EADE` | Canonical default warm parchment canvas (body slides & cover title band) |
| `paper.sandBlush` | `#E5D0BF` | Warm dusty sand-blush full-deck canvas (especially strong with monochrome covers) |
| `paper.warmOat` | `#EBE0D2` | Quiet adjacent paper step for subtle chapter turns |
| `paper.sageMist` | `#DDE3D7` | Soft desaturated sage paper for calm contemplative themes |
| `paper.slateLinen` | `#DEE4E6` | Pale cool linen paper for architectural or analytical essays |

## Ink Tokens

| Token | Hex | Role |
| --- | --- | --- |
| `ink.primary` | `#2F2C2D` | Universal primary text ink on light matte papers (deep warm charcoal-espresso; never `#000000`) |
| `ink.muted` | `#635D5A` | Optional quiet annotation or hairline rule base |
| `ink.hairline` | `rgba(47, 44, 45, 0.34)` | Subtle `1px` centered divider on two-beat reflection slides |
| `ink.inverted` | `#F4EADE` | Warm parchment ink when using an optional deep matte pigment turn slide |

## Matte Gouache Cover Pigments

Use 2–4 harmonized tones from this low-chroma mineral palette for cover geometry or a rare deep turning-point slide:

| Token | Hex | Mood / Pairing |
| --- | --- | --- |
| `pigment.oxblood` | `#8D3332` | Deep terracotta-oxblood primary ground (pairs with sand, rose, ochre, slate) |
| `pigment.slateBlue` | `#AEC2CB` | Dusty horizon blue-grey (pairs with oxblood, ochre sun, parchment) |
| `pigment.ochreSun` | `#E8CF8E` | Muted warm ochre disc / light accent |
| `pigment.claySand` | `#D9C0AE` | Warm clay bar / mid-tone band |
| `pigment.dustyMauve` | `#C6A4A8` | Muted dusty mauve band |
| `pigment.paleRose` | `#DBC1C1` | Pale rose-stone band |
| `pigment.botanicalOlive` | `#4B5E4E` | Safe expansion — deep muted botanical green |
| `pigment.prussianSlate` | `#4A6373` | Safe expansion — quiet deep slate blue |
| `pigment.burntOchre` | `#B87846` | Safe expansion — muted terracotta ochre |
| `pigment.mutedPlum` | `#6E4B5A` | Safe expansion — deep desaturated plum |

## Safe Palette Expansion Rules

- Keep saturation muted (HSL saturation generally `15%–48%`) and avoid neon, pure primary RGB, or synthetic gradients.
- Every text/background pair must exceed **7:1 contrast** for long-form reading comfort (`#2F2C2D` on `#F4EADE` is ~12.1:1; `#2F2C2D` on `#E5D0BF` is ~9.5:1).

## Grid, Spacing & Geometry

| Metric | 4:5 (`1080×1350`) | 3:4 (`1080×1440`) |
| --- | --- | --- |
| Cover upper visual stage | `1080×900` (`66.7%`) | `1080×940` (`65.3%`) |
| Cover lower title band | `1080×450` (`33.3%`) | `1080×500` (`34.7%`) |
| Cover inset plate margins (top / sides) | `112px` top, `112px` left/right | `120px` top, `112px` left/right |
| Body prose max-width | `780px` (`72.2%`, range `756–820px`) | `780px` (`72.2%`) |
| Closing prose max-width | `730px` (`67.6%`) | `730px` (`67.6%`) |
| Safe vertical padding (body slides) | `>= 220px` top & bottom | `>= 250px` top & bottom |
| Border radius | `0px` everywhere | `0px` everywhere |
| Shadows & borders | `none` (optional `1px × 56px` hairline divider only) | `none` |
