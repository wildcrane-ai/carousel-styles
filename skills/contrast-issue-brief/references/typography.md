# Typography

Typography drives authority and pace through **one tight-tracked neo-grotesque typeface**, **large mobile-first reading sizes**, and **bold-vs-regular weight alternation**—never serif mix-ins, uppercase monospace chrome, or decorative boxes.

## Font Stack

- **Universal Primary Sans**: `'Helvetica Neue', 'Inter', 'Noto Sans CJK SC', 'PingFang SC', 'Hiragino Sans GB', sans-serif`
- **Strictly Forbidden**: Serif display headlines, monospace micro-labels, uppercase pill tags, or `01 / 06` slide counters.

## Optical Scale (1080px Canvas)

| Role | Size (3:4) | Size (4:5) | Weight | Line-Height | Tracking | Alignment |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Cover Headline | `72–78px` | `64–70px` | `700` | `1.06` | `-0.032em` | Centered |
| Cover Subdeck | `35–38px` | `31–34px` | `400` | `1.34` | `-0.012em` | Centered (`max-w: 860px`) |
| Interior Bold Headline / Lead | `54–60px` | `48–54px` | `700` | `1.12` | `-0.028em` | Left (or Centered on pure-black stat & closing) |
| Bold Thesis / Synthesis Block | `46–52px` | `40–46px` | `700` | `1.18` | `-0.025em` | Left (or Centered on closing) |
| Primary Reading Body | `35–38px` | `31–34px` | `400` | `1.34` | `-0.012em` | Left (or Centered on stat/closing) |
| Arrow List Item (`→`) | `36–38px` | `32–34px` | `600` | `1.30` | `-0.018em` | Left, hanging indent |
| Bottom Takeaway Line | `32–34px` | `28–30px` | `400` | `1.35` | `-0.01em` | Left |
| Precision Stat / Ledger Label | `24–28px` | `22–26px` | `500 / 700` | `1.25` | `-0.01em` | Left / tabular-nums |
| Quiet Source Citation | `18–20px` | `17–19px` | `400` | `1.40` | `0em` | Centered or Left, muted |

## Inline Emphasis & Alignment Craft

- **Signal Gold (`#F5C419`) Restraint**: Highlight only **2–6 pivotal words, one key figure (`80%`, `50 billion tons`), or one opening synthesis clause (`And existing rules aren't slowing it down:`)** per slide. Keep Signal Gold under 20% of the slide's text.
- **Weight Alternation (Regular → Bold or Bold → Regular)**: Pair a `400` weight contextual paragraph directly with a `700` weight thesis paragraph (no bullets, no border boxes, no rules between them) so the reader's eye locks immediately onto the argument.
- **Arrow List Hanging Indent**: Render `→` in a fixed `42px` flex column beside the text block (`gap: 14px`) so wrapped lines align cleanly under the first letter of the sentence—never under the arrow.
- **Zero Highlight Boxes**: Never wrap words in colored background strips (`backgroundColor: '#F6DC6B'`) or outline pills. Color the ink itself (`#F5C419`) on dark grounds.

## Cross-Script Mapping (EN → ZH)

When producing Chinese (`zh`) or mixed EN/ZH decks:

- **Optical weight**: Step bold headlines from `700` to `600` (`SemiBold`) and regular body at `400`, keeping Signal Gold emphasis at `600` so dense CJK strokes stay sharp against `#0B0B0B`.
- **Tracking & line-height**: Relax headline tracking to `-0.01em` (`0em` for body) and open body line-height to `1.52–1.60`.
- **Line length & numerals**: Keep Chinese body lines within `18–25` characters at `35–38px` (`936px` inner width), add subtle spacing around embedded Latin/numbers, and apply `fontVariantNumeric: 'tabular-nums'` to all statistics.
