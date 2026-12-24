---
name: indie-newsprint
description: Tactile independent broadsheet and retro-warm editorial magazine carousel style — newsprint paper grain, double-rule and single-rule mastheads, bold editorial serif headlines with italic contrast, multi-paragraph humanist sans reading prose, sharp ink-bordered print cover boxes with one retro accent swatch, overlapping circular photo medallions, and self-contained long-form arcs at 3:4 (1080×1440) and 4:5 (1080×1350). 复古暖调独立杂志、新闻纸长文图文、以文为主图为辅、站内写透长图文、双横线报头、衬线斜体强调、圆形画中画配图。
---

# indie-newsprint — Independent Broadsheet Long-Form Carousel

A transferable, **text-first, visuals-as-support** carousel design system modeled on independent print broadsheets and warm retro magazines. It combines tactile newsprint paper (`#EBEAE7`), classic bold-and-italic serif headlines (`Newsreader`), multi-paragraph humanist sans reading prose (`Inter`), tight condensed display caps (`Barlow Condensed`), sharp `2px` ink-bordered print cover modules with one thematic accent swatch, and selective documentary photography (including overlapping circular medallions).

## Positioning & Boundaries

- **Text-first priority**: Written prose carries the argument. At least 60–75% of the deck's visual area stays open newsprint and crisp typography; photography appears selectively as a supporting anchor, never a crutch.
- **Self-contained editorial arc**: Deliver the complete thesis, evidence, nuance, and closing synthesis inside the slides—never truncate into "Read more at link in bio" teasers, newsletter promo stickers, or fake browser chrome.
- **Supported ratios**: `3:4` (`1080×1440`, default portrait for Instagram and Xiaohongshu) and `4:5` (`1080×1350`).
- **Static print craft**: Deterministic PNG stills with zero animation chrome, gradients over flat boxes, or rounded UI pills.

## Core Style Rules

- **Signature mastheads**: Top every slide at `y: 96px` within the `872px` inner print column (`104px` side margins) using `DoubleRuleMasthead` (cover, story+photo, full-bleed) or `SingleRuleMasthead` (text-only essay pages). Switch cleanly to white rules and text over full-bleed photos.
- **Three editorial voices (oversized & airy)**: Pair large bold/italic `Newsreader` serif headlines (`70–104px`) with generous left-aligned `Inter` reading prose (`38–42px` on essays; never below `34px` for readable body/list copy), and reserve heavy uppercase `Barlow Condensed` (`94–106px`) for modular cover boxes and rare full-bleed photo features. Keep paragraphs short and breathable (`2–3` paragraphs, `~70–95` words per essay slide) so mobile reading feels effortless, never cramped.
- **Sharp print geometry**: Use strictly `0px` corner radius and `2px solid #181715` borders on boxed cover panels and framed photos; the only curved shape allowed is the `2px`-ink-bordered `CircularMedallion` photo inset.
- **One thematic accent per deck**: Select a single swatch from `ACCENTS` (`marigold`, `tangerine`, `forest`, `sky`, `terracotta`, `sage`) for the cover deck box, optional brush highlight, or closing header bar—never scatter multiple competing colors across slides.
- **Quiet closing punctuation**: Anchor text-only essays and closings with `ClosingRuleFooter` (horizontal rule + small geometric colophon mark); anchor photo stories with `DualCredits` (`Source:` left, `Image:` / `Note:` right).

## Workflow

1. **Choose a self-contained arc**: Select 6–10 slides from [Layout & rhythm](references/layout-rhythm.md), alternating dense newsprint essays with framed photo stories or medallions so the deck reads like a complete print feature.
2. **Copy `primitives/` locally**: Copy `primitives/` (including `fonts.css`) beside your `.tsx` slide files so offline renderers resolve all imports locally.
3. **Author runnable `.tsx` slides**: Export `export const previewCanvas = CANVAS.ratio3x4` (or `CANVAS.ratio4x5`) and compose `<NewsprintPage>` with masthead, typography, and media primitives. Store local text-free photos beside slides (e.g., `./photos/...`).
4. **Render & audit**: Export PNG stills with `node render-slides.mjs <slide-dir>` and verify newsprint texture visibility, tight serif leading, generous paragraph rhythm, zero footer collision, and strict self-contained completion.

## Bundled References

- [Layout & rhythm](references/layout-rhythm.md) — Composable page archetypes, text-first pacing, and soft density rules.
- [Design tokens](references/tokens.md) — Paper surfaces, ink hierarchy, retro accent swatches, and print grid metrics.
- [Typography](references/typography.md) — Three-voice Latin type system plus optional EN-to-ZH optical mapping.
- [Imagery](references/imagery.md) — Documentary photography treatment, medallion crops, scrims, and avoid list.
- [Coverage](references/coverage.md) — Verified slide archetypes, examples index, and known boundaries.
- `primitives/` — Self-contained TSX components (`tokens.ts`, `textures.ts`, `NewsprintPage.tsx`, `chrome.tsx`, `typography.tsx`, `media.tsx`, `fonts.css`, SIL OFL 1.1 `Newsreader`, `Barlow Condensed`, and `Inter` `.woff2` files).

## Live Demo & WildCrane Studio

- **Live demo**: [Indie Newsprint on WildCrane](https://wildcrane.ai/templates/carousels/indie-newsprint).
- **Use in WildCrane**: Works standalone with any Skill-compatible AI agent; in WildCrane you can calibrate this style to your brand baseline, adapt across channels, and refine real previews in chat from desktop or phone.
