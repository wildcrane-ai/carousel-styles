# Layout & Rhythm

All dimensions assume the primary `1080×1350` (`4:5`) canvas with `72px` standard horizontal margins (cards span `924–952px` wide, inset slightly left so the `+16px` right offset shadow balances optical centering).

## Compositional Repertoire

Pick and combine archetypes to match the narrative arc of each topic; never lock into a fixed page count or clone a reference deck's sequence verbatim.

### 1. Editorial Photo Cover
- **Structure**: Continuous full-bleed photograph filling `100%` of the frame height edge-to-edge (no horizontal table cliff, crop seam, or solid black footer band). A smooth multi-stop bottom-up gradient scrim fades softly over the lower `~52%` so the photo remains subtly visible beneath the text.
- **Type block**: Centered in the bottom `22%` (`y ≈ 960–1250px`), stacked vertically: optional light wide-tracked sans kicker → 2-line ExtraBold all-caps title → wide-tracked all-caps subtitle.
- **Focal discipline**: Keep the photographic subject in the upper `15%–68%` while continuing natural environmental scene texture all the way to the bottom edge.

### 2. Bottom-Anchored Statement Hook
- **Structure**: Top-left monospace eyebrow (`x=72px, y=56px`). The upper `55%–68%` of the canvas is **pure uninterrupted solid color**.
- **Type block**: Left-aligned `56–62px` Regular statement anchored to the bottom `24%–32%` (`bottom: 96–112px`), 2–4 crisp lines, ending with a tonal highlight strip on the decisive phrase.
- **Role**: Creates dramatic breathing room and downward visual pull before or between heavy data cards.

### 3. Line-Chart Data Card
- **Structure**: Top-left eyebrow (`y=56px`) → 2-line left-aligned `64–68px` Regular headline with 1 highlighted keyword/phrase (`y ≈ 180–340px`) → sharp white card with hard offset shadow (`y ≈ 430–1130px`, height `620–700px`) → `~180–220px` bottom breathing room.
- **Role**: Trend, trajectory, or multi-series comparison backed by crisp axes, dashed baseline, end-of-line value badges, and square legend swatches.

### 4. Big-Stat Pie Card (Standard & Flipped)
- **Standard (Headline Top / Card Bottom)**: Eyebrow (`y=56px`) → 2–3 line `56–64px` headline with tonal highlight (`y ≈ 148–340px`) → tall white card (`y ≈ 430–1240px`, height `~780–810px`) containing a color-swatch caption header + rounded inner gray frame (`border-radius: 22px`) holding a solid theme-color + halftone-stipple pie with a massive centered numeral (`76%`, `68%`).
- **Flipped (Card Top / Headline Bottom)**: Eyebrow (`y=56px`) → tall white card immediately below eyebrow (`y ≈ 124–930px`) → 2–3 line headline anchored below (`y ≈ 1010–1240px`) with tonal highlight.
- **Role**: Reversing headline/card polarity across a deck breaks visual monotony and alternates "claim → proof" with "shock stat → synthesis."

### 5. Checklist Action / Factor Card
- **Structure**: Eyebrow (`y=56px`) → vertically balanced mid-canvas block: 1–2 line `64–66px` lead-in headline (`y ≈ 280–420px`) → compact white card (`y ≈ 470–1020px`, height `~540–580px`) listing `3–4` concise single-line items (`4–6` words each at `37px`) separated by text-aligned dotted rules, each led by a sharp hollow checkbox with a bold break-out checkmark. Leave `~280–330px` breathing room at bottom—never crowd the card near the top eyebrow.
- **Role**: Turns data findings into concise drivers or actionable moves, lightening cognitive load between charts.

### 6. Editorial Field-Note / Quote Card
- **Structure**: Eyebrow (`y=56px`) → 2-line commentary headline (`y ≈ 180–340px`) → sharp white card (`height ≈ 620–680px`) holding a clean role kicker, optional `2–3` minimal inline status tags, and a well-spaced typographic excerpt.
- **Role**: Pairs qualitative human evidence with quantitative charts without importing platform-specific social UI chrome.

### 7. Centered Closing CTA
- **Structure**: **Omit the top-left eyebrow** to signal closure. Vertically center a balanced 2-line centered `60–64px` Regular question or takeaway prompt (`max-width: 920px`, `text-wrap: balance`; avoid narrow `max-width` paired with manual `<br />` that creates single-word orphan lines), followed `56–64px` below by a centered monochrome ink + halftone spot illustration (`~380–440px` wide). Leave `~30%–35%` solid margin top and bottom.

## Swipe Cadence & Density Rules

- **Sparse–Dense Alternation**: Never stack more than two dense data cards in a row without either flipping card/caption polarity, shifting surface value (saturated ↔ tinted or black ↔ charcoal), or inserting a bottom-anchored Statement Hook or Checklist Card.
- **One focal beat per slide**: Keep each headline to `1–3` concise lines (`~6–18` words) and each card to one primary dataset or `3–5` short points. Avoid walls of body prose or empty hollow slides.
- **Unbound deck length**: Let the topic dictate length—typically `4–8` slides (`Cover → Narrative/Data rhythm → Closing CTA`).
