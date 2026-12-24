# Imagery & Photographic Art Direction

Photography is a structural pillar of this style—never replace photographic plates with flat SVG drawings, geometric stand-ins, or generic icon grids.

## Two Photographic Roles

### 1. Atmospheric Macro Cover Plate (1 plate)
- **Subject**: Tactile, abstract, shallow-depth-of-field macro photography aligned to the topic and the deck's tinted colorway (e.g., suspended clear water droplets, translucent botanical petals, backlit ceramic glaze, refracted morning light through ribbed glass, woven linen macro, espresso crema swirls).
- **Composition**: Soft luminous falloff with an open, slightly quieter **bottom-left quadrant** so crisp white `106px` display typography reads effortlessly without heavy scrims.
- **Lighting**: Natural diffused daylight, silky optical bokeh, zero text, zero logos, zero harsh studio outlines.

### 2. Editorial Interior Prints (2–3 plates, reused cleanly via varied framing)
- **Subject**: Warm, sunlit, candid human moments, hands-at-work, natural materials, or quiet everyday tabletop still lifes filmed on 35mm medium-format editorial stock.
- **Color Harmony**: Soft natural warm skin/wood/linen tones with gentle contrast that pop warmly against cool tinted paper (`#7397B1`, `#699798`, `#597096`) and harmonize effortlessly with warm cream paper (`#F5F1E8`) and deep plum (`#3F2F48`).
- **Framing Discipline**:
  - **Taped Polaroid prints**: `16px` crisp white matte frame, tilted `-11°` to `+7°`, cropped tightly onto an expressive focal subject (warm sunlit portrait, hands working, coffee cup, ceramic object, sunlit leaves), bleeding intentionally off a slide edge.
  - **Semicircle D-cutout**: Borderless left-facing semicircle (`borderRadius: "9999px 0 0 9999px"`), framing a centered luminous focal subject with clean contrast along the curved left arc.
  - **Dual overlapping prints**: Two differently cropped prints tilted in opposing directions (e.g. `-5°` left + `+6°` right) with a slight depth overlap at the bottom edge so they feel pinned onto a studio moodboard.

## 3-Plate Generation Budget Strategy

Standard blind-testing and production runs stay crisp and varied within **3 text-free plates** (AI image generation at `3:4` for portrait plates, since `3:4` crops cleanly into `4:5` via `object-fit: cover`; or genuine CC-licensed editorial photography cropped to `1080 × 1350` if image generation is unavailable):
1. **`assets/cover-macro.webp`** (`4:5` portrait) — Atmospheric macro cover plate matching the deck's colorway.
2. **`assets/editorial-01.webp`** (`4:5` or `1:1`) — Warm sunlit candid editorial scene #1 (used across primary Polaroid prints and crops).
3. **`assets/editorial-02.webp`** (`4:5` or `1:1`) — Complementary warm tactile still-life or sunlit human detail #2 (paired with plate #1 in dual overlapping print spreads and the semicircle cutout, using distinct `objectPosition` and zoom crops so no two slides look repetitive).

Pass images to TSX components as plain relative string URLs (e.g. `src="./assets/editorial-01.webp"`). Never ES-import `.png`/`.jpg` assets.

## Reusable Prompt Templates

- **Cover macro plate**:
  > Ultra-clean editorial macro photography of [tactile natural subject: e.g. translucent botanical petals / morning light refracting through rippled glass / fine ceramic glaze / water droplets on cool stone], harmonious [deck colorway: e.g. muted slate blue and silver mist / deep plum and soft blush], extreme shallow depth of field, dreamy natural daylight, quiet uncluttered bottom-left area for white typography, fine 35mm film grain, strictly no text, no watermark, no logos.
- **Warm editorial interior plate**:
  > Sunlit 35mm editorial lifestyle photograph of [topic-relevant candid scene or tactile hands/still life], warm golden natural daylight, soft organic shadows, authentic lived-in texture, Kinfolk and Cereal magazine aesthetic, clean composition that crops cleanly into tight portrait or semicircle frames, strictly no text, no signage, no logos, no UI.
