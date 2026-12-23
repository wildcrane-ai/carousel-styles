# Typography

Three distinct print voices give `indie-newsprint` its broadsheet authority while keeping long paragraphs effortless to read at phone scale. All three Latin families are bundled locally as SIL OFL 1.1 `.woff2` files in `primitives/fonts/`.

## Font Stacks & Roles

- **Editorial Serif (`Newsreader`, 400–700 normal & italic)**: Primary headline voice on newsprint essays, feature stories, framed cover deck statements, and numbered takeaway headings.
- **Reading Sans (`Inter`, 400–700)**: Multi-paragraph body prose, lead-in statements, masthead running heads, dual bottom credits, and alternate bold sans headlines on photo-top medallion pages.
- **Condensed Display (`Barlow Condensed`, 700–800 uppercase)**: Modular cover headline boxes and full-bleed photo feature headlines. Never use for body paragraphs.

## Optical Scale (1080px Canvas, English)

| Role | Family | Size | Weight | Line Height | Tracking | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| Essay opener display | `Newsreader` | `92–104px` | `700` | `1.04` | `-0.025em` | Oversized left-aligned thesis, 2–3 short lines (`~8–12` words) |
| Framed cover headline | `Barlow Condensed` | `94–108px` | `800` | `0.94` | `-0.01em` | Centered all-caps filling white `FramedBox`, 2 lines |
| Full-bleed headline | `Barlow Condensed` | `92–104px` | `800` | `0.95` (`1.04` with brush) | `-0.01em` | All-caps over scrim; relax line-height to `1.04–1.06` with `BrushHighlight` |
| Story + photo headline | `Newsreader` | `76–84px` | `700` | `1.05` | `-0.024em` | Bold 2–4 short lines (`~8–13` words) above photo deck |
| Essay headline | `Newsreader` | `70–78px` | `700` | `1.06–1.08` | `-0.022em` | 2–3 short lines (`~7–12` words); use `<em>` italic (`700 italic`) on 1–2 contrast phrases |
| Medallion sans headline | `Inter` | `60–66px` | `700` | `1.06` | `-0.026em` | Bold sans on photo-top medallion slides for voice contrast |
| Cover deck statement | `Newsreader` | `54–62px` | `400` + `700` | `1.18` | `-0.014em` | Centered inside accent `FramedBox` (2–3 lines); bold key phrase |
| Essay lead-in | `Inter` | `42–46px` | `400` | `1.34` | `-0.012em` | 2–3 unhurried lines (`~12–18` words) perched above `EssayOpener` headline |
| Reading prose (`ProseBlock`) | `Inter` | `38–42px` | `400` (`600` inline) | `1.38–1.42` | `-0.01em` | Left-aligned; `34–38px` paragraph gap; yields `38–46` chars/line on `872px` column |
| Story / closing detail | `Inter` | `34–38px` | `400` | `1.34–1.38` | `-0.01em` | Concise 2–3 lines beneath story headlines or `StructuredList` headings |
| Takeaway heading (`StructuredList`) | `Newsreader` | `38–42px` | `700` | `1.14` | `-0.018em` | Paired with `42–46px` bold serif index numbers |
| Masthead labels | `Inter` | `21–22px` | `500` / `700` | `1.1` | `+0.03–0.04em` | Uppercase; publication left, section right |
| Dual micro-credits | `Inter` | `17px` | `400` | `1.3` | `0` | Bottom edge beneath photos (`Source:` / `Image:`) |

## Mobile Readability & Airiness Rules

- **Hard size floor**: Never drop readable body, summary, or takeaway copy below `34px` on a `1080px` canvas (`38–42px` is the target for pure-text `NewsprintEssay` prose). Only mastheads (`21–22px`) and photo credits (`17px`) sit smaller.
- **Edit copy, never shrink type**: If a headline wraps past 3–4 lines or prose crowds the footer, tighten the wording rather than shrinking the font size.
- **Italic serif contrast**: Inside `NewsprintEssay` headlines, italicize 1–2 key contrast terms (`<em>real progress</em>, not <em>quick fixes</em>`) instead of adding colored pills.
- **Breathable paragraph cadence**: Keep essay paragraphs to 3–4 mobile lines (`~22–34` words each) separated by `34–38px` vertical gaps, with `52–68px` of open newsprint between the headline and the first paragraph. Use inline `<strong>` sparingly (at most once per slide).

## Optional Chinese (`lang="zh"`) Adaptation

- **Optical font pairing**: Map `Newsreader` headlines to `Source Han Serif SC` / `Songti SC` (`600–700`), `Inter` prose to `PingFang SC` / `Noto Sans CJK SC` (`400`, bold `600`), and `Barlow Condensed` to heavy condensed Hei (`700–800`).
- **CJK scale & emphasis**: Set CJK essay body to `36–40px` with `1.56–1.62` line-height and headline line-height to `1.20–1.24`; replace italic serif emphasis with crisp quotation marks (`「…」`) or a subtle underline rule.
- **Native ratio**: Keep `3:4` (`1080×1440`) as default for Xiaohongshu CJK decks.
