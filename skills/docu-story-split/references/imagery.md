# Imagery & Constructed Graphic Direction

This design system derives its credibility from **documentary authenticity**: candid 35mm photography combined with restrained, high-legibility constructed graphics — never glossy stock imagery, cartoonish clip-art, or cluttered infographic walls.

## Photographic Mood Anchor

Use [../assets/style-board.webp](../assets/style-board.webp) as the lighting, grain, and color-grade reference whenever generating original photo plates. Match its 35mm natural ambient light, grounded everyday textures, shallow depth of field, and rich natural shadows.

## Two Visual Asset Routes

### 1. Text-Free Documentary Photography Plates (`CoverSlide`, `PhotoStage`, `PhotoComparisonStage`)

Source real photographs or generate **strictly text-free** plates fitting the topic's physical world:

- **Cover Focal Frame**: Candid 35mm medium close-up of the subject (person, workshop, storefront, craft object, or lived-in scene) in natural light. **Framing rule**: place faces or primary visual anchors cleanly in the **upper 10%–52%** of the canvas so the lower display headline rests over natural shadow/foreground without colliding with key detail.
- **Process / Behind-the-Scenes Candid**: Unposed everyday working environment with natural side light and authentic imperfections (tools, dust, steam, natural clutter, worn tables).
- **Tactile Detail Close-Up**: Shallow-depth-of-field macro photograph of real hands interacting with physical craft, materials, tools, printed ledgers, or lived spaces.
- **Quiet Closing Frame**: Moody warm-dark indoor or dusk documentary frame signaling stillness and reflection at the end of the story.
- **Upper-stage `3:2` crop discipline**: Even when photo plates are generated at `1:1`, the upper `PhotoStage` crops to roughly `3:2` (`1080 × ~680–730px`). Always set `objectPosition` intentionally (e.g., `center 24%–32%` for portraits to protect headroom; `center 55%` for tabletop/hands close-ups).

#### Reusable Photo Generation Prompt Template

> `[Shot type: candid 35mm documentary portrait / behind-the-scenes work scene / shallow-DOF macro hands-in-action close-up / moody dusk documentary scene] of [topic-specific subject & realistic physical setting], shot on 35mm cinema lens, natural unposed ambient light, shallow depth of field, authentic lived-in textures, subtle film grain, slightly muted warm-neutral documentary color grade, deep natural shadows, zero stock-photo gloss, strictly no text, no letters, no Chinese characters, no numbers, no signage, no logos, no UI overlays, no watermarks. Match the documentary lighting and photographic realism of assets/style-board.png.`

*(For Cover plates, append: `Primary focal subject positioned cleanly in the upper half of the square frame, leaving darker uncluttered foreground/torso in the lower half for headline legibility.`)*

### 2. Domain-Agnostic Constructed Visual Stages (`StageCraft.tsx`)

Never bake small text or charts into AI-generated images. Render structured documentary visuals crisply in TSX using the domain-agnostic craft primitives:

- **Comparisons (`SplitComparisonCard`, `PhotoComparisonStage`)**: Contrast two eras, states, or choices cleanly side by side. Keep column labels bold, scan-friendly, and anchored in neutral ink + at most one semantic accent (`#F43336` for friction or `#3ECF8E` for improvement — never mix both on the same slide if the caption already carries the opposite tone; follow the slide's single-accent discipline).
- **Annotated Breakdowns & Data Bars (`StudioStage variant="neutral"` + `DocumentaryDataBar` + `InkAnnotation`)**: Pair the signature studio-gray vertical sweep (`#EEEEEE → #7D7D7D`) with crisp horizontal data bars or a `FramedCard (tone="raw")`, accented by a thick hand-drawn black curved arrow pointing directly to the decisive number or anomaly.
- **Chronological Timelines (`StudioStage variant="skySlate" | "tealSlate" | "stoneSlate"` + `FramedCard tone="polished"` + `DocumentaryTimeline`)**: Present multi-month milestones or turning points inside the signature `22px`-rounded floating white card over an atmospheric gradient backdrop. Keep nodes concise (3–4 phases max) with generous vertical whitespace.
- **Archival / Close-Up Surface Focus (`OpticalMacroLens`)**: Wrap any clean document excerpt, receipt, floor plan, logbook entry, or ledger in `OpticalMacroLens` to impart subtle optical scanlines and peripheral depth-of-field vignette while keeping the focal claim razor-sharp in the center.
- **Quiet Typographic / Stat Breathers (`QuoteStage`)**: Use sparingly when a single stark metric or factual turning point carries more weight in pure typography than in a photo.
