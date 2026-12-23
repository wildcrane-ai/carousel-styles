# Imagery & Data Craft

## 1. Conceptual Editorial Cover Photography

Covers rely on **real or generated editorial photography** — never hand-coded SVG scenes, stock clip art, or flat vector illustrations.

- **Visual direction**: High-concept surreal or pop-editorial studio/environmental photography using a single unmistakable physical metaphor for the topic (e.g., an object held against a bold color backdrop, dramatic overhead geometry, theatrical lighting, subtle 35mm film grain).
- **Palette tie-in**: Anchor the photo's dominant environment or backdrop hue to the deck's tonal family (or high-contrast black-and-white for the `noir` theme).
- **Safe full-bleed composition**: The photograph must fill `100%` of the `4:5` canvas height (`inset: 0; width: 100%; height: 100%; object-fit: cover`) as one **continuous scene extending seamlessly past the bottom edge** — never use a horizontal table edge, studio plinth drop-off, letterbox crop, or solid black band across the lower third that visually cuts off the photo. Keep the primary focal subject inside the upper `15%–68%` while continuing natural environmental texture through the bottom `32%`.
- **Text-free plates**: Always generate or select plates with **zero embedded text, logos, or watermarks**. All typography renders in TSX on top of the plate.
- **Smooth gradient scrim**: Overlay a gentle multi-stop eased bottom-up fade spanning the lower `~52%` (`rgba(0,0,0,0.78)` at `0%` → `0.59` at `18%` → `0.34` at `38%` → `0.12` at `62%` → `0.03` at `82%` → `0` at `100%`) so the photograph softly darkens into legible contrast with zero harsh seam or heavy black slab.
- **Reusable Cover Prompt Template**:
  > `Editorial magazine cover photography, 4:5 vertical portrait, surreal minimalist visual metaphor of <CONCEPTUAL_SUBJECT>, shot from a subtle high-angle 3/4 editorial perspective on 35mm film with subtle grain, rich studio lighting, dominant <PALETTE_COLOR> continuous environment extending seamlessly to all four borders with zero horizontal table cutoff, shelf cliff, or solid black bottom band, focal subject positioned in upper two-thirds with continuous atmospheric scene texture filling the full lower third, ultra clean composition, zero text, zero letters, zero logos, zero watermarks.`

## 2. Closing Spot Illustration (1-Bit Ink + Halftone Stipple)

The closing CTA slide pairs a centered 2-line question with a single compact **monochrome ink line-art + halftone stipple spot illustration** (`~360–440px` wide) depicting a clean object tied to the deck's topic (never reuse unrelated mascots).

- **Style**: Bold hand-inked black outlines (`3–5px` feel) with coarse 1-bit halftone stipple shading and a subtle flat shadow offset, risograph print feel.
- **Plate generation**: Generate as a clean black-ink illustration on a pure `#FFFFFF` background (zero text) and composite with `mix-blend-mode: multiply` over any light/pop canvas (`coral`, `lavender`, `lilac`, `amber`, `mint`, `cobalt`). On a pure-black `noir` canvas, generate white-ink-on-pure-black (`#000000`) and composite with `mix-blend-mode: screen` (or invert a black-on-white plate via `filter: invert(1)` + `mix-blend-mode: screen`).
- **Reusable Closing Art Prompt Template**:
  > `Minimalist 1-bit monochrome ink spot illustration of <SINGLE_TOPIC_OBJECT>, bold clean black ink outlines with vintage halftone stipple dot shading, risograph editorial zine style, isolated centered on pure solid #FFFFFF white background, crisp edges, zero gray wash background, zero text, zero letters, zero frame.`

## 3. Data Visualization & Card Craft

Charts, pies, and checklists are **native vector/DOM data modules** inside sharp white cards:

- **Line Charts (`LineChartPanel`)**:
  - 4-sided closed crisp plot rectangle (`1px solid #4A4A4A`).
  - Faint horizontal gridlines (`#E5E7EB`); emphasize baseline (`0%` or starting index) with `2px dashed #6B7280`.
  - Series strokes `4.5px` (`strokeLinejoin="round"`, `strokeLinecap="round"`).
  - End-of-line data callouts: compact white-fill micro-pill (`1.5px solid <seriesColor>`, `4px` radius) positioned cleanly beside the final vertex without overlapping adjacent callouts.
  - Bottom horizontal legend using `16×16px` crisp solid squares + `18px` Regular labels; single-line muted `Source:` footnote at bottom-left.
- **Solid Halftone Pie (`HalftonePiePanel`)**:
  - Solid filled pie (not a hollow donut): primary percentage sector filled with the palette's saturated `accent`, remaining sector filled with a fine crisp uniform SVG halftone dot pattern (`#1F2937` dots on `#FFFFFF`).
  - Centered oversized `176px` SemiBold percentage (`#0A0A0A`) resting directly over the center of the pie.
  - Enclosed inside a `1.5px solid #B3B3B3` rounded inner window (`border-radius: 22px`) below a `[30×30px solid accent square] + 2-line 34px caption` header.
- **Checklists (`ChecklistPanel`)**:
  - Each item uses a `34×34px` sharp hollow `3.4px solid #0A0A0A` box with a bold checkmark whose right tail breaks cleanly outside the top-right corner of the box.
  - Row separators are `1.5px dotted #444444` aligned to the text column left edge (stopping short of the checkbox column); keep items concise (`4–6` words) so `37px` type stays crisp single-line.
