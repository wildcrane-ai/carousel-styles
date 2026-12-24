# Typography

The voice of this style is **calm, editorial, and unhurried**—driven by a clean, friendly geometric grotesque sans-serif rendered primarily at **Regular (`400`)** and **Medium (`500`)** weights rather than heavy bold display type.

## Bundled Offline Font Stack

All weights are bundled directly in `primitives/fonts/` and loaded automatically via `primitives/fonts.css` (imported by `primitives/index.ts`). Every referenced weight has its own real `.woff2` file (both `latin` and `latin-ext` subsets, SIL Open Font License):

- **Primary family**: `'DM Sans', sans-serif`
  - `400` normal — `dm-sans-400-normal-latin.woff2` (+ `latin-ext`)
  - `500` normal — `dm-sans-500-normal-latin.woff2` (+ `latin-ext`)
  - `600` normal — `dm-sans-600-normal-latin.woff2` (+ `latin-ext`)
  - `700` normal — `dm-sans-700-normal-latin.woff2` (+ `latin-ext`)
  - `400` italic — `dm-sans-400-italic-latin.woff2` (+ `latin-ext`)

Never reference system fonts (`Helvetica`, `Arial`, `Inter` without bundling) or unbundled weights.

## Type Scale (`1080 × 1350`)

| Role | Size | Weight | Line Height | Tracking | Case & Notes |
| --- | --- | --- | --- | --- | --- |
| Cover Display Title | `110–116px` | `500` | `1.05` | `-0.028em` | Sentence case, 3–4 short stacked lines, pure `#FFFFFF` |
| Interior Display Headline | `94–102px` | `500` (`400` optional on cream) | `1.05` | `-0.028em` | Sentence case, 1–3 lines; calm editorial presence, never ultra-bold |
| Optional Sub-Kicker | `30px` | `400` | `1.30` | `-0.01em` | Parenthetical qualifier directly under headline (e.g. `(before you think you need one)`) |
| Stage Kicker | `31–32px` | `500` | `1.20` | `+0.012em` | Uppercase with ellipsis or concise chapter label (e.g. `PHASE ONE...`, `IN THE MORNING...`) |
| Lead Paragraph | `37–39px` | `400` | `1.36` | `-0.012em` | 2–3 calm lines, max width `860px` (`520px` on right-framed print slides) |
| Bullet Item | `35–37px` | `400` | `1.32` | `-0.012em` | Short actionable lines (1–3 lines each), aligned to halo-dot vertical center |
| Bottom Takeaway (Slide 6 archetype) | `36–38px` | `400` | `1.36` | `-0.012em` | Full-width 2-line closing reflection beneath semicircle-timeline zone |

## Optical Rules

- **Never shout with `700`/`800` headlines**: The defining editorial calm of this style comes from letting scale (`86–106px`) and negative tracking (`-0.026em`) carry hierarchy while keeping stroke weight light and open (`400`–`500`). Reserve `600`/`700` strictly for rare inline emphasis if needed.
- **Balanced rag**: Break display headlines intentionally (`\n` or natural max-width) so no single short orphan word sits alone on the final line.
- **Clean punctuation**: Use proper typographic apostrophes (`’`), en/em dashes (`—`), and crisp ellipsis (`...` matching the quiet editorial kicker convention).
- **Optional CJK adaptation**: If adapted to Chinese/Japanese decks, pair `'DM Sans'` with a clean neo-grotesque CJK font (`Noto Sans SC` / `Source Han Sans` at `400` and `500` weights bundled locally in `primitives/fonts/`), keeping headline weight at `400`–`500` and tracking near `0em` to preserve the exact same airy rhythm.
