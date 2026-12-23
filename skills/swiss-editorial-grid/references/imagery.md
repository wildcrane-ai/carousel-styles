# Imagery & Visual Direction

Visual media carries all warmth and color in this system while typography and canvas stay strictly achromatic. Anchor generated or curated photography to [assets/style-board.webp](../assets/style-board.webp).

## Visual Asset Routes

### 1. Editorial 35mm Documentary & Direct-Flash Photography (Primary)
Used across `photo-cover`, `comparison-cover`, `numbered-step`, `dual-compare`, `multi-grid-showcase`, and `closing-cta` Variant B.
- **Look & feel**: Authentic 35mm film grain, candid lived-in environments, tactile materials (wood, ceramic, paper, fabric, brushed metal, glass, stone), natural window light or punchy 1990s direct camera flash with rich shadows.
- **Composition**: Leave a calm, darker or uncluttered pocket where white text sits (`mid-left` or `bottom-left` on covers; `bottom-left` corner on comparison & multi-grid cards).
- **Avoid**: Plastic glossy 3D renders, sterile white-background studio cutouts, generic corporate stock poses, neon glows, or text baked inside generated images.

### 2. Centered Focal Visual Stage (`numbered-step`)
Used in the middle band of `numbered-step` slides.
- **Content-first freedom**: Stage whatever single visual best illustrates the step—a crisp horizontal documentary photograph, an overhead object study, a clean editorial diagram, an illustration, or a light-background visual card/capture when relevant to the topic.
- **Optical framing rule**:
  - **Full-color photographs or rich artwork**: Keep the frame **flat, borderless, and shadow-free** (`rounded-[28px]`–`rounded-[32px]`), matching the rest of the gallery system.
  - **Light or white-background visuals**: Add a hairline `1px solid #E5E5E5` border and subtle ambient shadow (`0 20px 56px rgba(0,0,0,0.08)`) strictly so white edges separate cleanly from the `#FFFFFF` slide canvas.
- **Language alignment**: Any labels inside an authored diagram or visual graphic must match the carousel's language.

### 3. Atmospheric Soft-Focus Visual Tiles
Used in `tile-bleed-statement`.
- **Look & feel**: Staggered rows of `rounded-[24px]` rich color-field / softly blurred photographic tiles bleeding off the left and right canvas edges, carrying a tiny crisp white stroke icon and 1–2 word label at the bottom-left (`rgba(255,255,255,0.92)`) on fully visible interior tiles only. Build from softly blurred real photos (`filter: blur(...)` inside `overflow: hidden`) or rich tonal washes over photographic textures.

## Corner Captions on Photography

- Place captions directly over the bottom-left corner of the photo (`left: 28px`, `bottom: 24px` on large dual cards; `left: 18px`, `bottom: 14px` on compact 3-up tiles).
- **No opaque pills, no background chips, no box borders.**
- If the bottom-left corner of a photo is bright, apply a whisper-soft linear scrim (`linear-gradient(to top, rgba(0,0,0,0.44) 0%, transparent 36%)`) strictly across the bottom edge so white text stays effortless to read without visibly darkening the image.

## Reusable Aesthetic Prompt Template (Text-Free Plates)

When generating original plates for any topic, anchor to `assets/style-board.webp` and adapt this prompt structure:

```text
35mm editorial documentary photograph of [SUBJECT & ACTION], [AUTHENTIC ENVIRONMENT & TACTILE MATERIALS],
shot on medium-format or 35mm film with natural grain, [LIGHTING: warm afternoon window light / candid direct flash with rich shadows / crisp daylight],
authentic lived-in texture, honest color grading, clean uncluttered [bottom-left / mid-left] tonal pocket for typography legibility,
no text, no watermarks, no logos, no borders, no glossy 3D look.
```
