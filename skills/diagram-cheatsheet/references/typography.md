# Typography

## Offline-Safe Font Stacks

- **Display & UI Sans**: `"SF Pro Display", "Inter", "Plus Jakarta Sans", "Helvetica Neue", "PingFang SC", "Noto Sans CJK SC", system-ui, sans-serif`
- **Technical / Code / Metric Mono**: `"SF Mono", "JetBrains Mono", "Menlo", "Consolas", ui-monospace, monospace`

## Optical Scale & Hierarchy (`1080×1350`)

| Level | Size | Weight | Line Height | Tracking | Usage |
| --- | --- | --- | --- | --- | --- |
| Cover headline | `52–58px` | `800` | `1.08` | `-0.03em` | Slide 1 primary title with emerald bar |
| Inner slide title | `38–44px` | `800` | `1.12` | `-0.025em` | Top header bar title (`1` line preferred) |
| Panel header / tab | `21–24px` | `700` | `1.2` | `-0.015em` | Colored header bands, ink-bordered tabs, notched box titles |
| Node / sub-box title | `17–19px` | `700` | `1.25` | `-0.01em` | Primary schematic nodes, numbered card headings |
| Diagram label / pill | `15–17px` | `600` | `1.25` | `0em` | Pill chips, step labels, arrow annotations |
| Compact explanation | `15–16px` | `500` | `1.38` | `0em` | 1–2 line concise descriptions inside cards or tables |
| Micro annotation / footer | `13–14px` | `600` | `1.25` | `0.02em` | Axis labels, legend keys, series index (`02 / 07`) |

## Legibility Guardrails

- **Hard mobile floor**: Never render essential labels smaller than `13px` on a `1080px` canvas (`15px+` for body descriptions).
- **Single-line pills & headers**: Keep colored header tabs and node pills short enough to stay on one crisp line; wrap only body callouts (`2` lines max per bullet).
- **Numeric alignment**: Apply `fontVariantNumeric: "tabular-nums"` to step numbers, metrics, ratios, and table cells.
- **Inline contrast**: Pair `700` bold keyword anchors with `500` regular explanations inside dense bullets so skimmers read structure in 2 seconds.

## Cross-Script Mapping (EN ↔ ZH)

- **CJK optical weight**: Drop CJK titles one weight step (`700` instead of `800`) and loosen tracking from `-0.025em` to `0.01em` so dense Chinese glyphs stay open and crisp.
- **Line-height lift**: Increase CJK compact explanation line-height from `1.38` to `1.52` and keep card headers to `4–8` Chinese characters.
- **Mixed-script rhythm**: Add subtle visual breathing (`gap: 4px` or thin space) around Latin acronyms, metrics, and badges inside Chinese text, and prefer `3:4 (1080×1440)` when dense Chinese explanations need extra vertical air.
