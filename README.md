<h1 align="center">WildCrane Carousel Styles</h1>

<p align="center">
  <strong>Open-source Agent Style Skills for multi-slide carousels.</strong><br>
  Give your AI agent a curated visual style — turn ideas, notes, or articles into publish-ready static or animated carousels for any social platform, with no design or coding background required.
</p>

<p align="center">
  English · <a href="README.zh.md">简体中文</a>
</p>

<p align="center">
  <a href="#quick-start">Quick Start</a> ·
  <a href="#why-style-skills">Why Style Skills</a> ·
  <a href="#style-gallery">Style Gallery</a> ·
  <a href="#use-these-styles-in-wildcrane">WildCrane</a> ·
  <a href="#fonts--license">Fonts &amp; License</a>
</p>

---

## Quick Start

Works with **any Skill-compatible AI agent** — from everyday desktop agents like Claude Cowork and OpenClaw to Claude Code, Codex, Cursor, Windsurf, Antigravity, OpenCode, and more.

Install all styles:

```sh
npx skills add wildcrane-ai/carousel-styles
```

Or install a single self-contained style (for example, `kanso-editorial`):

```sh
npx skills add wildcrane-ai/carousel-styles --skill kanso-editorial
```

> Using a desktop or chat agent without a terminal (such as Claude Cowork or OpenClaw)? Import `wildcrane-ai/carousel-styles` (or any single folder under `skills/`) in your agent's Skills settings — or open any style directly in [WildCrane](https://wildcrane.ai/templates/carousels).

Then prompt your agent:

> Use the `kanso-editorial` skill to create a 6-slide carousel about how Tokyo train stations guide passenger flow, and export the slides as PNGs.

---

## Why Style Skills

Most carousel templates lock you into a fixed slide count and rigid placeholders, while raw image prompts struggle with clean typography and consistent multi-slide layouts. Each style in this repository is a **self-contained Agent Style Skill** powered by a real visual design system:

- **Real design craft under the hood**: Every skill combines concise visual art direction (`SKILL.md`), design references (`tokens`, `typography`, `layout-rhythm`, `imagery`), composable TSX layout primitives, and a verified multi-slide sample deck (`examples/`). Your agent adapts slide count, aspect ratio, layout rhythm, and languages to fit your topic.
- **Built for any Skill-compatible AI agent**: Based on the open Agent Skills format—usable by creators, writers, marketers, founders, designers, and engineers alike, without tying you to coding tools or a WildCrane account.
- **Standalone & zero font setup**: Installing a single style works out of the box. Open-source fonts load automatically from public CDNs with clean system fallbacks, and sample imagery is compressed WebP.
- **Open-source (MIT)**: Skills, TSX primitives, scripts, and sample decks are MIT-licensed; all referenced open-source font families are SIL OFL 1.1.

---

## Style Gallery

Click **Live Demo** on any style to browse full-resolution slide previews and looping motion clips on [wildcrane.ai/templates/carousels](https://wildcrane.ai/templates/carousels).

| Preview | Style | Best For | Links |
| --- | --- | --- | --- |
| <img src="https://api.wildcrane.ai/v1/catalog/kanso-editorial/media/3dfa2346-1432-480f-8473-8c5ff6a43f37/poster.webp" width="140" alt="Kanso editorial gallery carousel" /> | **Kanso Editorial**<br>Japanese spatial restraint (*ma*) meets Swiss neo-grotesk precision, crimson accents, upright vertical CJK seals, Bento galleries, and geometric diagrams. | Monographs, architecture, design essays, cultural explainers | [SKILL.md](skills/kanso-editorial/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/kanso-editorial) |
| <img src="https://api.wildcrane.ai/v1/catalog/dark-editorial-motion/media/b48165a4-1041-49ff-9efa-fcd0b2c51fcb/poster.webp" width="140" alt="Dark editorial motion carousel" /> | **Dark Editorial Motion**<br>Distressed charcoal paper, condensed serif lockups, ink-erosion dissolves, warm-peach marker wipes, dark bokeh plates, and typewriter prose. | Moody essays, film-grade stories, short-form motion slides | [SKILL.md](skills/dark-editorial-motion/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/dark-editorial-motion) |
| <img src="https://api.wildcrane.ai/v1/catalog/studio-editorial-notes/media/26b991c4-8271-4af6-b714-654308ca73e6/01-cover.webp" width="140" alt="Studio editorial notes carousel" /> | **Studio Editorial Notes**<br>Warm alabaster canvases, tight bold neo-grotesk headlines, pinned ice-blue selection highlights, vermilion notes, and floating collages. | Design critiques, product teardowns, before/after comparisons | [SKILL.md](skills/studio-editorial-notes/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/studio-editorial-notes) |
| <img src="https://api.wildcrane.ai/v1/catalog/brutalist-data-editorial/media/55a36b4b-ff9f-4961-ae6c-b6293dbf3745/poster.webp" width="140" alt="Brutalist data editorial carousel" /> | **Brutalist Data Editorial**<br>Flat monochromatic pop/noir canvases, tonal highlight strips, and borderless white data cards with hard offset shadows. | Trend reports, data journalism, research briefings | [SKILL.md](skills/brutalist-data-editorial/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/brutalist-data-editorial) |
| <img src="https://api.wildcrane.ai/v1/catalog/magazine-essay/media/a02a8bfe-4eb7-4035-8cc5-e2366769da5a/poster.webp" width="140" alt="Magazine essay carousel" /> | **Magazine Essay**<br>Warm archival paper alternating with pure-black pull quotes, literary serif prose, bold sans keywords, continuous underlines, and collage plates. | Cultural criticism, science features, literary explainers | [SKILL.md](skills/magazine-essay/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/magazine-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/contrast-issue-brief/media/e6c9a154-d60f-45d4-8a1b-bc0c30474132/poster.webp" width="140" alt="Contrast issue brief carousel" /> | **Contrast Issue Brief**<br>Matte `#0B0B0B` obsidian documentary canvases, torn-edge cover horizons, sky-wash causal lists, Signal Gold highlights, and 35mm photography. | Policy explainers, economic investigations, issue briefings | [SKILL.md](skills/contrast-issue-brief/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/contrast-issue-brief) |
| <img src="https://api.wildcrane.ai/v1/catalog/long-read/media/151aa6a5-ffab-46e6-a971-97c0b6eb69ad/poster.webp" width="140" alt="Long-read carousel" /> | **Long-Read Editorial**<br>Grained pale grey, white, and charcoal paper with running headers, dual-font typography, halftone cutouts, and highlight maps. | News briefings, op-ed essays, investigative dossiers | [SKILL.md](skills/long-read/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/long-read) |
| <img src="https://api.wildcrane.ai/v1/catalog/colorfield-essay/media/260f8d9b-891f-40d5-bff7-6bb7b8b6e7b5/poster.webp" width="140" alt="Colorfield essay carousel" /> | **Colorfield Essay**<br>Mid-century 2:1 matte color-field or inset monochrome covers paired with serene parchment prose slides and zero-CTA narrative closure. | Contemplative essays, personal reflections, humanities | [SKILL.md](skills/colorfield-essay/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/colorfield-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/indie-newsprint/media/206410dd-dfa3-4355-aeea-3e56bb873728/poster.webp" width="140" alt="Indie newsprint long-read" /> | **Indie Newsprint**<br>Grained retro-warm newsprint, Newsreader serif headlines, airy Inter prose, 2px ink-bordered cover modules, and circular photo medallions. | Indie magazines, long-form stories, thoughtful commentary | [SKILL.md](skills/indie-newsprint/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/indie-newsprint) |
| <img src="https://api.wildcrane.ai/v1/catalog/nocturnal-serif-essay/media/17747843-13c7-4891-97c8-e1d0e82bbcf6/poster.webp" width="140" alt="Nocturnal serif essay" /> | **Nocturnal Serif Essay**<br>Pure `#000000` dark canvases with EB Garamond typography, SemiBold lead-ins, italic pull quotes, and sparse monochrome copperplate engravings. | Deep essays, philosophy, nocturnal reading decks | [SKILL.md](skills/nocturnal-serif-essay/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/nocturnal-serif-essay) |
| <img src="https://api.wildcrane.ai/v1/catalog/diagram-cheatsheet/media/280d864a-4a03-4e0c-ae26-0ebe11986052/cover.webp" width="140" alt="Diagram cheatsheet" /> | **Diagram Cheatsheet**<br>High-density light engineering grid with emerald header bars, semantic panels, dashed subsystem frames, radial hubs, and sequence lifelines. | System architecture, workflow cheatsheets, engineering guides | [SKILL.md](skills/diagram-cheatsheet/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/diagram-cheatsheet) |
| <img src="https://api.wildcrane.ai/v1/catalog/swiss-editorial-grid/media/f07c4739-6a53-46ab-b23c-43ce05158348/cover.webp" width="140" alt="Swiss editorial grid" /> | **Swiss Editorial Grid**<br>Pure white gallery canvases, Regular-weight neo-grotesk type, asymmetric 27% alignment rails, and large-radius flat photographic frames. | Visual guides, structured comparisons, step-by-step lists | [SKILL.md](skills/swiss-editorial-grid/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/swiss-editorial-grid) |
| <img src="https://api.wildcrane.ai/v1/catalog/docu-story-split/media/22ae739b-0d3c-485d-8e15-2c70df3de16e/cover.webp" width="140" alt="Documentary story split" /> | **Documentary Story Split**<br>Dark-vignetted full-bleed cover into crisp upper visual stage + pure-black cinema subtitle bar with crimson/emerald semantic restraint. | Case studies, founder stories, documentary breakdowns | [SKILL.md](skills/docu-story-split/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/docu-story-split) |
| <img src="https://api.wildcrane.ai/v1/catalog/warm-explainer/media/2db1704a-086c-4bb1-b746-0e8208cddfb1/cover.webp" width="140" alt="Warm animated explainer" /> | **Warm Animated Explainer**<br>Warm archival paper, serif titles, self-drawing clay felt-marker strokes, soft cards, and watercolor/dashed data motion loops. | Science & finance explainers, data stories, hand-crafted loops | [SKILL.md](skills/warm-explainer/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/warm-explainer) |
| <img src="https://api.wildcrane.ai/v1/catalog/mono-howto/media/e1385b0d-d63d-4782-8417-0d56fd519b20/cover.webp" width="140" alt="Monochrome how-to carousel" /> | **Monochrome How-To**<br>High-contrast black-and-white Swiss minimal layout with single-weight Inter Tight, 3px rule dividers, and restrained orange focus loops. | Tutorials, product checklists, ratio comparisons, FAQs | [SKILL.md](skills/mono-howto/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/mono-howto) |
| <img src="https://api.wildcrane.ai/v1/catalog/taped-paper-editorial/media/9db457df-5317-4328-ae7e-71ecf561c526/poster.webp" width="140" alt="Taped paper editorial carousel" /> | **Taped Paper Editorial**<br>Atmospheric macro covers, alternating speckled tinted and cream paper spreads, slim progress bars, halo-ring lists, torn deckle edges, and frosted-tape Polaroids. | Step-by-step guides, lifestyle rituals, editorial how-tos, moodboards | [SKILL.md](skills/taped-paper-editorial/SKILL.md)<br>[Live Demo](https://wildcrane.ai/templates/carousels/taped-paper-editorial) |

---

## Use These Styles in WildCrane

Skills teach your agent how to design a carousel. A **WildCrane Studio** defines how you and your agent work together on every post—running on the local AI agent subscriptions you already use (such as Claude Code, Codex, Antigravity, OpenCode, or Grok Build).

- **Calibrate to your brand once, reuse every post**: Adapt any style here to your brand colors, typography, logo, and voice, save that brand baseline for future posts, and adapt one launch across platforms (such as Instagram, LinkedIn, TikTok Photo Mode, and Threads) with a ready-to-use publishing pack.
- **See real drafts, refine in chat across devices**: Start a task at your desk, inspect real rendered previews, chat to fine-tune details from desktop, tablet, or phone, or share previews with teammates.
- **Distill your own styles**: Bring 1–3 benchmark carousels into **Carousel Style Clone** to distill their typography, grid, and visual craft into your own reusable Style Skill.

Explore all styles and free Studios at [wildcrane.ai/templates/carousels](https://wildcrane.ai/templates/carousels).

---

## Fonts & License

- **Automatic web fonts**: Large `.woff2` binaries are not committed to this repository. Each skill loads its SIL OFL open-source fonts automatically from public CDNs (Google Fonts / jsDelivr Fontsource) with clean system fallback stacks.
- **Skills, TSX primitives, scripts, and sample decks**: [MIT License](LICENSE).
- **Referenced open-source fonts**: SIL Open Font License 1.1 across all referenced font families. See [NOTICE](NOTICE) for full font attributions.

<details>
<summary>Offline font cache &amp; local rendering (advanced / contributors)</summary>

If you need deterministic offline rendering or want to batch-render sample decks locally from a cloned copy of this repository:

```sh
npm install
npm run fetch-fonts                                              # optional: cache CDN fonts into gitignored .font-cache/
npm run render -- --slides skills/kanso-editorial/examples --out out/kanso
```

Animated MP4 styles (`dark-editorial-motion`, `warm-explainer`, `mono-howto`) include a motion renderer inside `skills/<name>/scripts/` (requires `ffmpeg`).

</details>
