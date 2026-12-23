<h1 align="center">WildCrane Carousel Styles</h1>

<p align="center">
  <strong>15 open-source Agent Style Skills for Instagram (4:5) &amp; Xiaohongshu (3:4) carousels.</strong><br>
  Drop-in design systems with composable TSX primitives, visual art direction, and working examples — works with Claude Code, Codex, Cursor, Antigravity, OpenCode, or any coding agent.
</p>

<p align="center">
  English · <a href="README.zh.md">简体中文</a>
</p>

<p align="center">
  <a href="#style-gallery">Style Gallery</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#fonts--local-rendering">Fonts &amp; Rendering</a> ·
  <a href="#use-these-styles-in-wildcrane">WildCrane</a> ·
  <a href="#license">License</a>
</p>

---

## Why Style Skills (Not Rigid Templates)

Most carousel templates lock you into a fixed slide count and rigid placeholders. Each style in this repository is a **self-contained Agent Style Skill**: a concise visual grammar (`SKILL.md`), design references (`tokens`, `typography`, `layout-rhythm`, `imagery`), composable TSX primitives, and a verified multi-slide sample deck (`examples/`). Your coding agent adapts slide count, layout archetypes, and bilingual typography to any topic.

- **Lightweight (~5–6 MB total)**: Open-source fonts load from public CDNs by default (no `.woff2` blobs committed), and sample photography is compressed WebP.
- **Self-contained per skill**: Installing a single skill works standalone without cloning the whole repository or logging into WildCrane.
- **MIT licensed**: Skills, TSX primitives, scripts, and examples are MIT-licensed; all 15 referenced font families are SIL OFL 1.1.

---

## Quick Start

### Option 1: Install as Agent Skills (recommended)

Install all 15 styles:

```sh
npx skills add wildcrane-ai/carousel-styles
```

Or install a single self-contained style (for example, `kanso-editorial`):

```sh
npx skills add wildcrane-ai/carousel-styles --skill kanso-editorial
```

Then prompt your coding agent:

> Use the `kanso-editorial` skill to create a 6-slide 3:4 carousel about how Tokyo train stations guide passenger flow, and render the slides to PNG.

### Option 2: Clone the repo with the built-in local renderer

```sh
git clone https://github.com/wildcrane-ai/carousel-styles.git
cd carousel-styles
npm install
```

Render any TSX slide directory (including any style's `examples/`) to PNGs:

```sh
npm run render -- --slides skills/kanso-editorial/examples --out out/kanso
```

---

## Style Gallery

Click **Live Demo** on any style to browse full-resolution slide previews and looping motion clips on [wildcrane.ai/templates/carousels](https://wildcrane.ai/templates/carousels).

| Preview | Style | Ratio & Mode | Best For | Links |
| --- | --- | --- | --- | --- |
| <img src="https://api.wildcrane.ai/v1/catalog/kanso-editorial/media/3dfa2346-1432-480f-8473-8c5ff6a43f37/poster.webp" width="140" alt="Kanso editorial gallery carousel" /> | **Kanso Editorial**<br>Japanese spatial restraint (*ma*) meets Swiss neo-grotesk precision, crimson accents, upright vertical CJK seals, Bento galleries, and geometric diagrams. | `3:4` · `4:5`<br>Static · EN/ZH/JP | Monographs, architecture, design essays, cultural explainers | [SKILL.md](skills/kanso-editorial/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/kanso-editorial) |
| <img src="https://api.wildcrane.ai/v1/catalog/dark-editorial-motion/media/b48165a4-1041-49ff-9efa-fcd0b2c51fcb/poster.webp" width="140" alt="Dark editorial motion carousel" /> | **Dark Editorial Motion**<br>Distressed charcoal paper, condensed serif lockups, ink-erosion dissolves, warm-peach marker wipes, dark bokeh plates, and typewriter prose. | `4:5`<br>**Animated MP4** · EN/ZH | Moody essays, film-grade stories, short-form motion slides | [SKILL.md](skills/dark-editorial-motion/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/dark-editorial-motion) |
| <img src="https://api.wildcrane.ai/v1/catalog/studio-editorial-notes/media/26b991c4-8271-4af6-b714-654308ca73e6/01-cover.webp" width="140" alt="Studio editorial notes carousel" /> | **Studio Editorial Notes**<br>Warm alabaster canvases, tight bold neo-grotesk headlines, pinned ice-blue selection highlights, vermilion notes, and floating collages. | `4:5` · `3:4` · `1:1`<br>Static · EN | Design critiques, product teardowns, before/after comparisons | [SKILL.md](skills/studio-editorial-notes/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/studio-editorial-notes) |
| <img src="https://api.wildcrane.ai/v1/catalog/brutalist-data-editorial/media/55a36b4b-ff9f-4961-ae6c-b6293dbf3745/poster.webp" width="140" alt="Brutalist data editorial carousel" /> | **Brutalist Data Editorial**<br>Flat monochromatic pop/noir canvases, tonal highlight strips, and borderless white data cards with hard offset shadows. | `4:5`<br>Static · EN | Trend reports, data journalism, research briefings | [SKILL.md](skills/brutalist-data-editorial/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/brutalist-data-editorial) |
| <img src="https://api.wildcrane.ai/v1/catalog/magazine-essay/media/a02a8bfe-4eb7-4035-8cc5-e2366769da5a/poster.webp" width="140" alt="Magazine essay carousel" /> | **Magazine Essay**<br>Warm archival paper alternating with pure-black pull quotes, literary serif prose, bold sans keywords, continuous underlines, and collage plates. | `4:5` · `3:4`<br>Static · EN/ZH | Cultural criticism, science features, literary explainers | [SKILL.md](skills/magazine-essay/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/magazine-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/contrast-issue-brief/media/e6c9a154-d60f-45d4-8a1b-bc0c30474132/poster.webp" width="140" alt="Contrast issue brief carousel" /> | **Contrast Issue Brief**<br>Matte `#0B0B0B` obsidian documentary canvases, torn-edge cover horizons, sky-wash causal lists, Signal Gold highlights, and 35mm photography. | `3:4` · `4:5`<br>Static · EN/ZH | Policy explainers, economic investigations, issue briefings | [SKILL.md](skills/contrast-issue-brief/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/contrast-issue-brief) |
| <img src="https://api.wildcrane.ai/v1/catalog/long-read/media/151aa6a5-ffab-46e6-a971-97c0b6eb69ad/poster.webp" width="140" alt="Long-read carousel" /> | **Long-Read Editorial**<br>Grained pale grey, white, and charcoal paper with running headers, dual-font typography, halftone cutouts, and highlight maps. | `4:5` · `3:4`<br>Static · EN/ZH | News briefings, op-ed essays, investigative dossiers | [SKILL.md](skills/long-read/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/long-read) |
| <img src="https://api.wildcrane.ai/v1/catalog/colorfield-essay/media/260f8d9b-891f-40d5-bff7-6bb7b8b6e7b5/poster.webp" width="140" alt="Colorfield essay carousel" /> | **Colorfield Essay**<br>Mid-century 2:1 matte color-field or inset monochrome covers paired with serene parchment prose slides and zero-CTA narrative closure. | `4:5` · `3:4`<br>Static · EN/ZH | Contemplative essays, personal reflections, humanities | [SKILL.md](skills/colorfield-essay/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/colorfield-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/indie-newsprint/media/206410dd-dfa3-4355-aeea-3e56bb873728/poster.webp" width="140" alt="Indie newsprint long-read" /> | **Indie Newsprint**<br>Grained retro-warm newsprint, Newsreader serif headlines, airy Inter prose, 2px ink-bordered cover modules, and circular photo medallions. | `3:4` · `4:5`<br>Static · EN/ZH | Indie magazines, long-form stories, thoughtful commentary | [SKILL.md](skills/indie-newsprint/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/indie-newsprint) |
| <img src="https://api.wildcrane.ai/v1/catalog/nocturnal-serif-essay/media/17747843-13c7-4891-97c8-e1d0e82bbcf6/poster.webp" width="140" alt="Nocturnal serif essay" /> | **Nocturnal Serif Essay**<br>Pure `#000000` dark canvases with EB Garamond typography, SemiBold lead-ins, italic pull quotes, and sparse monochrome copperplate engravings. | `4:5` · `3:4`<br>Static · EN/ZH | Deep essays, philosophy, nocturnal reading decks | [SKILL.md](skills/nocturnal-serif-essay/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/nocturnal-serif-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/diagram-cheatsheet/media/280d864a-4a03-4e0c-ae26-0ebe11986052/cover.webp" width="140" alt="Diagram cheatsheet" /> | **Diagram Cheatsheet**<br>High-density light engineering grid with emerald header bars, semantic panels, dashed subsystem frames, radial hubs, and sequence lifelines. | `4:5` · `3:4`<br>Static · EN/ZH | System architecture, workflow cheatsheets, engineering guides | [SKILL.md](skills/diagram-cheatsheet/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/diagram-cheatsheet) |
| <img src="https://api.wildcrane.ai/v1/catalog/swiss-editorial-grid/media/f07c4739-6a53-46ab-b23c-43ce05158348/cover.webp" width="140" alt="Swiss editorial grid" /> | **Swiss Editorial Grid**<br>Pure white gallery canvases, Regular-weight neo-grotesk type, asymmetric 27% alignment rails, and large-radius flat photographic frames. | `4:5` · `3:4`<br>Static · EN/ZH | Visual guides, structured comparisons, step-by-step lists | [SKILL.md](skills/swiss-editorial-grid/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/swiss-editorial-grid) |
| <img src="https://api.wildcrane.ai/v1/catalog/docu-story-split/media/22ae739b-0d3c-485d-8e15-2c70df3de16e/cover.webp" width="140" alt="Documentary story split" /> | **Documentary Story Split**<br>Dark-vignetted full-bleed cover into crisp upper visual stage + pure-black cinema subtitle bar with crimson/emerald semantic restraint. | `1:1` · `4:5` · `3:4`<br>Static · EN | Case studies, founder stories, documentary breakdowns | [SKILL.md](skills/docu-story-split/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/docu-story-split) |
| <img src="https://api.wildcrane.ai/v1/catalog/warm-explainer/media/2db1704a-086c-4bb1-b746-0e8208cddfb1/cover.webp" width="140" alt="Warm animated explainer" /> | **Warm Animated Explainer**<br>Warm archival paper, serif titles, self-drawing clay felt-marker strokes, soft cards, and watercolor/dashed data motion loops. | `4:5` · `3:4`<br>**Animated MP4** · EN/ZH | Science & finance explainers, data stories, hand-crafted loops | [SKILL.md](skills/warm-explainer/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/warm-explainer) |
| <img src="https://api.wildcrane.ai/v1/catalog/mono-howto/media/e1385b0d-d63d-4782-8417-0d56fd519b20/cover.webp" width="140" alt="Monochrome how-to carousel" /> | **Monochrome How-To**<br>High-contrast black-and-white Swiss minimal layout with single-weight Inter Tight, 3px rule dividers, and restrained orange focus loops. | `4:5` · `3:4`<br>**Animated MP4** · EN | Tutorials, product checklists, ratio comparisons, FAQs | [SKILL.md](skills/mono-howto/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/mono-howto) |

---

## Fonts & Local Rendering

To keep clones and skill installs fast, large `.woff2` font binaries are not committed to this repository:

- **Default (online)**: Each skill loads its SIL OFL open-source fonts from public CDNs (Google Fonts / jsDelivr Fontsource, plus full-table Source Han Sans CJK retaining `vert`/`vrt2` tables for `kanso-editorial`) with clean system sans/serif fallback stacks.
- **Optional offline cache (cloned repo)**: Run `npm run fetch-fonts` (or `npm run fetch-fonts -- --skill <name>`) to download `.woff2` files into gitignored `.font-cache/`. `npm run render` automatically intercepts matching font URLs from `.font-cache/` for deterministic offline renders without modifying tracked skill files.
- **Local export (cloned repo)**:
  - Static PNGs (any style): `npm run render -- --slides <dir> --out <out-dir>` (uses local `esbuild` + `react` + headless Chromium).
  - Animated MP4 loops (`dark-editorial-motion`, `warm-explainer`, `mono-howto`): run each style's bundled motion renderer inside `skills/<name>/scripts/` (requires `ffmpeg`).

---

## Use These Styles in WildCrane

Skills teach your agent how to design a carousel. A **WildCrane Studio** defines how you and your agent work together on every post—running on the local coding agent subscriptions you already use.

- **Calibrate to your brand once, reuse every post**: Adapt any style here to your brand colors, typography, logo, and voice, save that brand baseline for future posts, and adapt one launch across Instagram (`4:5`), Xiaohongshu (`3:4`), TikTok Photo Mode, and LinkedIn with a ready-to-use publishing pack.
- **See real drafts, refine in chat across devices**: Start a task at your desk, inspect real rendered previews, chat to fine-tune details from desktop, tablet, or phone, or share previews with teammates.
- **Distill your own styles**: Bring 1–3 benchmark carousels into **Carousel Style Clone** to distill their typography, grid, and visual craft into your own reusable Style Skill.

Explore all 15 styles and free Studios at [wildcrane.ai/templates/carousels](https://wildcrane.ai/templates/carousels).

---

## License

- **Skills, TSX primitives, scripts, and sample decks**: [MIT License](LICENSE).
- **Open-source fonts referenced via CDN / prefetch**: SIL Open Font License 1.1 across all 15 font families (Inter, Inter Tight, Source Serif 4, Source Han Sans, Noto Sans / Noto Sans SC / Noto Serif SC, IBM Plex Sans, IBM Plex Serif, IBM Plex Mono, Barlow Condensed, Plus Jakarta Sans, Newsreader, EB Garamond, Playfair Display, Caveat, La Belle Aurore). See [NOTICE](NOTICE) for full font attributions.
