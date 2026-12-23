# Typography

Bundled offline SIL OFL 1.1 fonts ship inside `primitives/fontFaces.ts` and mount automatically via `SlideFrame`. Every `fontWeight` referenced in `TYPE_SCALE` is explicitly bundled—never reference an unbundled weight that silently falls back.

## Bundled Font Stack & Voices

- **Primary Sans (`Inter`)**: Bundled weights `400`, `400 italic`, `500`, **`600`**, `600 italic`, **`700`**, `800`. Carries all headlines (`700`), Principle-card paragraphs and cover subheads (`600`), numbered ledger rows (`500`), and italic asides (`400 italic`).
- **Editorial Mono (`IBM Plex Mono`)**: Bundled weights `500`, **`600`**, **`700`**. Carries vermilion kickers (`600`), superscript `01/02/03` ledger indices (`700`), and bold vermilion commentary blocks (`700`).
- **Weight discipline**: Use crisp **`700` (Bold)** for headlines rather than heavy `800`, and **`600` (SemiBold)** for Principle-card prose, progress labels, cover subheads, and framing statements so body copy holds strong visual parity with the headline.

## Mobile-First Optical Scale (`1080×1350`)

| Role | Family | Size | Weight | Line Height | Tracking |
|---|---|---|---|---|---|
| **Cover display (2 wide lines)** | Inter | `108–116px` | `700` | `1.12` | `-0.04em` |
| **Cover vermilion subhead** | Inter | `56–60px` | `600` | `1.16` | `-0.025em` |
| **Slide headline** | Inter | `94–106px` | `700` | `1.06` | `-0.036em` |
| **Progress label (`Principle 2/4`)** | Inter | `48–52px` | `600` | `1.16` | `-0.022em` |
| **Comparison heading** | Inter | `46–50px` | `700` | `1.12` | `-0.025em` |
| **Numbered list item** | Inter | `64–70px` | `500` | `1.14` | `-0.026em` |
| **Principle prose & vermilion insight** | Inter | `50–54px` | `600` | `1.24` | `-0.02em` |
| **Framing statement** | Inter | `48–54px` | `600` | `1.18` | `-0.024em` |
| **Italic aside** | Inter Italic | `42–46px` | `400` | `1.28` | `-0.015em` |
| **Mono kicker** | IBM Plex Mono | `36–38px` | `600` | `1.22` | `-0.014em` |
| **Mono commentary** | IBM Plex Mono | `40–44px` | `700` | `1.28` | `-0.016em` |
| **Superscript index (`01`)** | IBM Plex Mono | `30–34px` | `700` | `1.00` | `+0.01em` |
| **Semantic pill badge** | Inter | `23–26px` | `700` | `1.00` | `+0.05em` (uppercase) |
| **Source / caption** | Inter | `26–28px` | `500` | `1.30` | `-0.01em` |

## Highlight & Selection Pin Craft

- **Signature `<SelectionHighlight>` (Covers & Closings)**:
  - Sharp `0px`-radius `#C5DDF8` fill framed by `4.5px` `#0870F4` vertical stems with `18px` solid circles at the top-left start and bottom-right end.
  - On 2-line covers, apply it asymmetrically across the turning phrase—e.g., line 1 `Why <SelectionHighlight endHandle={false}>night trains</SelectionHighlight>` and line 2 `<SelectionHighlight startHandle={false}>beat short</SelectionHighlight> flights`—rather than wrapping an entire bottom line symmetrically.
  - On Closing slides, wrap a concise 2–3 word focus phrase on the final line with both pins (`startHandle={true}` and `endHandle={true}`).
- **Plain `<Highlight>` (Interior asides)**: Use sharp `#C5DDF8` without handles on italic asides (`ItalicAside highlight`) so the pin motif stays iconic to covers and closings.
- **Line-height safety**: Keep `lineHeight: 1.12–1.14` on `<SelectionHighlight>` headlines so adjacent highlight boxes leave a crisp ~4–6px alabaster hairline gap and descenders (`y`, `p`, `g`) clear cleanly.

## Cross-Script Adaptation (Optional CJK)

When adapting this system to Chinese or mixed Latin/CJK copy:
- Append `'PingFang SC', 'Noto Sans SC', 'Hiragino Sans GB'` after `'Inter'`.
- Relax display tracking from `-0.04em` to `-0.01em` (`0em` for body) and raise line-height by `+0.08` (`1.20` display, `1.34` body).
- Keep Latin numerals (`01`, `02`) and short tags in `IBM Plex Mono` for crisp cross-script anchoring.
