# EN-to-ZH Typography & Ratio Adaptation

Preserves the quiet literary contrast between warm editorial serif headlines and crisp geometric sans body text across English (`4:5`) and Chinese (`4:5` or `3:4`).

## Font Stacks

- **Display serif, stats & pull quotes**: `'Source Serif 4', 'Songti SC', 'Noto Serif SC', 'STSong', Georgia, serif`
  - Bundled `Source Serif 4` (SIL OFL 1.1) renders crisp Latin letters and figures; `Songti SC` / `Noto Serif SC` supplies matching hairline Song serifs for Chinese. Always use Regular (`400`) for display headlines—never heavy bold.
- **Body, kickers, columns & diagram labels**: `Inter, 'PingFang SC', 'Noto Sans SC', 'Hiragino Sans GB', system-ui, sans-serif`
  - Bundled `Inter` (SIL OFL 1.1) keeps Arabic numerals, units, and English tokens sharp beside `PingFang SC` / `Noto Sans SC`.

## Optical Scale, Weight & Tracking (EN → ZH)

Chinese ideographs carry more ink per em than Latin lowercase. Compensate optically so CJK headlines breathe:

| Slot | English (`4:5`) | Chinese (`4:5` / `3:4`) | Optical Adjustment |
| --- | --- | --- | --- |
| **Cover Hero Serif** | `136–144px`, `lh 1.08`, `ls -3px` | `132–148px`, `lh 1.12`, `ls +2px` | Positive tracking (`+2px`) opens Songti counters; weight `400` |
| **Editorial Stat Figure** | `144–164px`, `lh 1.0` | `136–160px`, `lh 1.0` | Pair `Source Serif 4` numerals with `32–36px` muted sans unit |
| **Page Serif Title / Quote** | `62–76px`, `lh 1.14`, `ls -1px` | `60–74px`, `lh 1.20–1.28`, `ls 0 to +1px` | Looser line-height prevents tall CJK lines from touching |
| **Kicker** | `22px`, weight `700`, `ls 2px`, uppercase | `22px`, weight `700`, `ls 2.5px` | Concise 3–6 Chinese characters (e.g., `恢复效率`, `隐形消耗`) |
| **Statement / Card Body** | `36–40px`, `lh 1.34` / `26px`, `lh 1.45` | `36–38px`, `lh 1.40` / `25–26px`, `lh 1.52` | Add `+0.06` to `+0.08` line-height for CJK clarity |
| **Diagram & Bar Labels** | `20–24px` (`Inter` 400/600) | `21–24px` (`PingFang SC` 400/600) | Keep matrix labels 3–6 characters so columns (`stepX ≥ 240px`) never collide |

## Mixed CJK / Latin & Line-Break Hygiene

- **Visual breathing spaces**: Place half-width spaces around numerals and Latin terms inside Chinese prose (e.g., `步行 15 分钟`, `恢复 68%`).
- **Corner brackets**: Prefer `「…」` over curly quotes `“…”` on Chinese editorial cards.
- **Semantic line breaks**: Break display titles intentionally into 2–4 balanced phrases, avoiding orphan single characters on the last line.
- **Marker ring clearance**: Because Chinese glyphs fill taller cap-height than lowercase Latin URLs, give `makeMarkerRingPoints` generous horizontal spread and a calm `ry: 28–34` so strokes frame the target without colliding with neighboring lines.

## Adapting `4:5` (`1080×1350`) to `3:4` (`1080×1440`)

When targeting Xiaohongshu's `3:4` canvas (`+90px` vertical height):

- Keep `72px` side margins and all font sizes identical—do not scale fonts up.
- Distribute the extra `+90px` as vertical air: shift cover titles `+25px` and bylines `+65px`; shift `watercolorBars` and `tileGrid` `y` / `originY` by `+25px` with `+10px` extra `rowStep` / `stepY` while keeping footers/legends pinned at `bottom: 70`.
