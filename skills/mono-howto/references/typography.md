# English Typography

`mono-howto` derives its crisp Swiss tension from a single-weight, tightly tracked neo-grotesque sans-serif set at generous display scale with generous pure black or pure white negative space.

## Font stack & optical weight

- **Primary stack**: `"Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif`.
- **Bundled variable font**: `primitives/fonts/inter-tight-latin.woff2` (SIL OFL 1.1) ships inside `primitives/` so offline renders and deterministic Chrome exports match identically.
- **Strict single optical weight**: Set `font-weight: 430` across headlines, body copy, indices, and footers. **Never use bold (`600` or `700`)** — establish visual hierarchy purely through scale, `#000000`/`#FFFFFF` vs. neutral grey contrast, `3px` underlines, `3px` rules, and open void.

## Scale, leading & tracking (`1080px` canvas width)

| Tier | Token (`TYPE_SCALE`) | Size | Leading | Tracking | Typical role |
| --- | --- | --- | --- | --- | --- |
| Display | `display` | `84px` | `1.07` | `-0.025em` | Cover hooks, full-bleed `DistributedLine`, hero thesis headlines |
| Headline | `headline` | `72px` | `1.08` | `-0.025em` | Closing statements, prominent section statements, large Q&A headings |
| Standard | `standard` | `60px` | `1.10` | `-0.025em` | `TopIndex` (`01`, `FAQ`), `SectionTitle`, `BracketBar` (`( Swipe )`) |
| Body / Row | `body` | `42px` | `1.24` | `-0.015em` | Editorial statements, structured `HairlineRow` titles, `MonoBar` labels (scale up to `54–60px` on pure typographic Q&A/breather slides so type commands the canvas) |
| Label | `label` | `30px` | `1.25` | `-0.005em` | Row details, timestamps, leading codes, subtle captions |
| Footnote | `footnote` | `24px` | `1.30` | `0` | Quiet qualification note below `BracketBar` |

## Edge-to-edge justified display lines (`DistributedLine`)

A signature Swiss motif on full-bleed photographic covers and bold closings is justifying words edge-to-edge across the active measure (`left: 80–84px`, `right: 80–84px`), separated by a crisp `3px` horizontal rule:

- Pass a short 3–5 word English phrase as `content="Three layers that fix"` and `DistributedLine` distributes each word evenly across the full width (`justify-content: space-between`).
- Pass an explicit `string[]` (`content={['Layer', 'three', 'warm', 'lamps']}` or `['Comment', '“LIGHT”']`) whenever you want exact grouping around punctuation or multi-word units.
- Keep each line concise so inter-word spacing feels architectural rather than stretched or collided.

## Underlines, brackets & punctuation

- **Underlines (`Underline`)**: `3px` solid thickness at `text-underline-offset: 9px` (`text-decoration-skip-ink: auto`) so descenders (`g`, `p`, `y`) remain clean while emphasis feels machined.
- **Bracket footers (`BracketBar`)**: Flank short cues with spaced parentheses — `(   Swipe   )` (`minWidth: 420`), `(   Swipe to learn more   )` (`minWidth: 640`), or full-width `(   Comment "GUIDE"   )` (`fullWidth`).
- **Typographic punctuation**: Use real en-dashes for ranges (`2700K–3000K`), em-dashes without extra clutter, multiplication signs (`3.4×`), and clean quotes (`“ ”` or `" "`).
- **Optical line balance**: Break multi-line headlines manually at semantic phrase boundaries so no single short word orphans on the last line.

## `4:5` → `3:4` vertical adaptation

When setting `aspect="3:4"` (`1080×1440`):
- Keep type sizes and media proportions identical to `4:5`.
- Absorb the extra `+90px` into vertical void around `SafeStage` and between sections so the slide feels taller and calmer.
