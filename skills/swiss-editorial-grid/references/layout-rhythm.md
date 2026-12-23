# Layout Repertoire, Swipe Rhythm & Soft Density

New carousels choose their **own page count and page-type sequence** to fit the narrative. Combine 5–12 slides freely; avoid locking unrelated topics into any fixed template count.

## Page-Type Repertoire (8 Types)

### 1. `photo-cover` — Full-Bleed Editorial Photo Cover
Full-bleed 35mm documentary photograph with clean natural contrast and no heavy opaque banner.
- **Variant A (Mid-Left Hook)**: Top-left white wordmark, mid-left large Regular white headline (`40%–66%` Y), bottom-left subtle `Swipe` / `右滑查看` cue.
- **Variant B (Bottom Two-Tone Hook)**: Top-left white wordmark, bottom-left 2-line headline where Line 1 is pure `#FFFFFF` and Line 2 is muted `rgba(255,255,255,0.78)`.

```text
Variant A                        Variant B
+--------------------------+     +--------------------------+
| Wordmark                 |     | Wordmark                 |
|                          |     |                          |
|  [ Full-bleed photo ]    |     |  [ Full-bleed photo ]    |
|                          |     |                          |
| Big Regular              |     |                          |
| Headline Here            |     |                          |
|                          |     | Line 1 Pure White        |
| Swipe                    |     | Line 2 Soft White 78%    |
+--------------------------+     +--------------------------+
```

### 2. `comparison-cover` — White-Canvas Split Comparison Cover
Pure `#FFFFFF` gallery cover for A-vs-B evaluations, contrasts, or before/after stories.
- Top 2-line tight Regular headline with muted `#737373` connector (`vs.` / `对比`).
- Two stacked horizontal large-radius (`44–48px`) flat photo cards below with clean white gutter.

```text
+--------------------------+
| Subject A                |
| vs. Subject B            |
| +----------------------+ |
| |   Photo Card A       | |
| +----------------------+ |
| +----------------------+ |
| |   Photo Card B       | |
| +----------------------+ |
+--------------------------+
```

### 3. `numbered-step` — Asymmetric Step + Centered Visual
Signature Swiss `27%` left-rail geometry for sequential steps, focal demonstrations, or key principles.
- Top row: zero-padded numeral (`01`) at left margin (`4%` X); step title aligned at `27%` X.
- Center stage: **one centered visual plate** suited to the topic—a documentary photograph, diagram, editorial artwork, object study, or light-background graphic. Keep full-bleed photos flat and borderless (`rounded-[28px]`); add a hairline `#E5E5E5` border and soft ambient shadow only when the visual itself sits on a white or near-white ground.
- Bottom block: 2–4 short lines of crisp Regular copy aligned to the **same `27%` X rail** as the step title.

```text
+--------------------------+
| 01    Step Title         |
|                          |
|   +------------------+   |
|   | Centered Visual  |   |
|   +------------------+   |
|                          |
|       Concise takeaway   |
|       aligned to 27% X.  |
+--------------------------+
```

### 4. `tile-bleed-statement` — Bleed Visual Strip + Asymmetric Statement
Atmospheric breather slide that resets the pace between dense pages.
- Top ~44%–48%: 2–3 staggered horizontal rows of soft-focus / atmospheric rounded tiles (`rounded-[24px]`, `gap: 16px`) bleeding off left & right edges. Place minimal bottom-left icon + short white tag only on fully visible interior tiles; leave edge-clipped outer tiles unlabeled so captions are never cropped.
- Middle: generous pure-white breathing void (`~18%–22%` canvas height).
- Bottom: 3–4 line Regular statement aligned to the `27%` X rail.

### 5. `dual-compare` — Numbered Dual Comparison
Pure `#FFFFFF` canvas with tiny top-left brand wordmark, large numbered header (`01 Topic`), and two large-radius flat photo cards (`44–48px`) with bare bottom-left white captions (no pill boxes).
- **Vertical split**: 2 tall side-by-side cards (`gap: 36px`) for portraits or vertical subjects.
- **Horizontal stack**: 2 wide stacked cards (`gap: 36px`) for scenes, landscapes, or wide frames.

### 6. `spec-breakdown` — Swiss Typographic Spec / Rationale Card
Pure `#FFFFFF` editorial text slide pairing with `dual-compare` or standing alone as a methodology breakdown.
- Top-left tiny wordmark + large `01 Topic` display header.
- 2–3 structured sections: muted gray (`#737373`) section label (`参数` / `方法` / `观察`) followed by clean left-aligned Regular `#0A0A0A` paragraphs with generous right and bottom whitespace.

### 7. `multi-grid-showcase` — Top-Split Header + 2+3 Visual Grid
Compact high-craft showcase for multi-angle, multi-scene, or multi-state visual proof.
- Top header split at `~45%` X: muted gray numbered tag (`01 场景名`) on left; 2–3 line crisp black explanation on right.
- Visual grid below (`gap: 16px`, `rounded-[28px]`): **2-up larger cards** on Row 1 (`~55%` grid height), **3-up narrower cards** on Row 2 (`~45%` grid height), each with a bare bottom-left white tag (`主视角` / `俯拍` / `特写` etc.).

### 8. `closing-cta` — Minimalist Closing / CTA
- **Variant A (Gallery Typographic)**: Pure `#FFFFFF`, tiny geometric monogram top-left, huge breathing space (`65%+` white), mid-left 3–4 line Regular summary, bottom-left 1–2 line CTA.
- **Variant B (Full-Bleed Photo Closer)**: Full-bleed atmospheric photograph with bottom-left white wordmark and 2-line white/two-tone Regular CTA.

## Swipe Cadence Principles

- **Open with visual tension**: Start with `photo-cover` (editorial hook) or `comparison-cover` (instant A/B contrast), never a dense text slide.
- **Alternate visual weight**: Follow dense multi-image pages (`dual-compare`, `multi-grid-showcase`) with airy white-space breathers (`spec-breakdown`, `numbered-step`, `tile-bleed-statement`) so the eye resets every 1–2 swipes.
- **Keep one thread of numbering**: Use zero-padded numerals (`01`, `02`, `03`) sequentially across numbered chapters; reset or omit on cover, breather, and closing slides.
- **Resolve quietly**: Close with `closing-cta` holding a single clear verdict and gentle action prompt—no loud banners, QR blocks, or badge clusters.

## Soft Density Compass (No Hard Word Caps)

Judge slide density by **visual balance and whitespace ratio**, never rigid character counters:
- **White-canvas step & statement slides (`numbered-step`, `tile-bleed-statement`, `closing-cta` A)**: Target `45%–70%` open white canvas; keep bottom text blocks compact enough to read in one glance (`2–4` crisp lines) without crowding the focal visual.
- **Editorial text slides (`spec-breakdown`)**: Target `35%–50%` open white space (especially along the right edge and bottom third); break prose into 1–2 short breathable paragraphs per section key.
- **Visual comparison & grid slides (`comparison-cover`, `dual-compare`, `multi-grid-showcase`)**: Let imagery occupy `65%–78%` of the frame; keep headers to a single crisp line (or 2 short lines in the `45%` split header) and card captions to concise 1–4 word identifiers.
- **Reject both extremes**: If copy wraps past 5–6 dense lines or pushes cards into cramped slivers, split into a second slide (e.g. pair `dual-compare` with `spec-breakdown`). Conversely, avoid empty filler slides with a single vague phrase unless serving as an intentional closing beat.
