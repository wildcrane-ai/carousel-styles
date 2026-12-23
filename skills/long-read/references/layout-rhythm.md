# Layout & Rhythm

Design every deck to serve its essay, briefing, or dossier—never force a fixed slide order or mechanical mid-sentence pagination. Most carousels land between **5 and 10 slides**, alternating dense prose with visual anchors and high-whitespace breathers.

## Compositional Repertoire

Pick one primary navigation track per deck (`CornerTag`, wrapped `RunningHeader` + `swipeArrow`, or inline `Title //` `RunningHeader`) and mix complementary archetypes freely:

### Openings
- **Centered Statement Cover**: Pale grey or crisp white paper, ~80% open whitespace, vertically centered 2–3 line tight bold `Headline` (`variant="cover"`) with a small wide-tracked `Masthead` (single brand or `BRAND × PARTNER`) directly underneath.
- **Tagged Editorial Cover**: Crisp white paper, top-left `CornerTag`, upper-third left-aligned `Headline`, deliberate massive lower whitespace (~55–60% untouched paper), bottom-right `BrandFooter`.
- **Full-Bleed Documentary Photo Cover**: Edge-to-edge photograph with `PhotoBackdrop` dark scrim and optional tiny `topCredit`, vertically centered white `Headline` (`variant="photo"`) + concise bold subtitle, centered white `BrandFooter` at bottom.

### Op-Ed Essay Pages (Wrapped `RunningHeader` + `BrandFooter swipeArrow`)
- **Vertically Centered Op-Ed Prose**: Pale grey paper (`grey`), compact wrapped `RunningHeader` top-left, prose block vertically centered in the generous open frame. Mix standard paragraphs with mid-slide bold thesis lines (`<strong>` or `Headline variant="statement"`), italic reflective paragraphs (`Prose italicEn` in EN; bold upright in ZH), and bold-italic section kickers (`Subhead italicEn`).
- **Embedded Pull-Quote Essay**: Vertically centered unit combining a short 3–4 line narrative lead-in directly above an oversized `PullQuote variant="inline"` (`66px` EN / `54px` ZH) that anchors the page.
- **Investigative Question List**: Short narrative intro paragraph followed by a tightly indented `BulletList dense` of analytical questions, finishing with an italic `kicker` (e.g., *"Most importantly..."*) and one bold-italic `closingItem`.
- **Anaphora / Escalation Beat**: Three to four short single-sentence rhythmic paragraphs building directly into a larger bold-and-italic closing statement (`Headline variant="statement"`).

### Investigative Feature & Dossier Pages (Inline `Title //` `RunningHeader` + Optional `serif` Prose)
- **Halftone Cutout Opener / Breather**: Crisp white or pale grey paper (with optional faint diagonal `watermarkSrc`), inline `Title //` `RunningHeader`, unboxed monochrome `HalftonePlate` floating cleanly across the upper half (`mix-blend-mode: multiply`), followed by editorial serif intro (`Prose serif`) and a tight bold sans conclusion (`Headline variant="statement"` or bold `Prose`).
- **Bullet-Free Bold-Lead Archive List**: Tight bold sans `Headline` followed by `DossierEntryList` (4–6 concise chronological or case entries where bold serif titles open each paragraph—zero bullet dots, zero boxes).
- **Structured Dossier Entry**: Repeatable case-file layout pairing a bold sans entry `Headline`, a full-width `1px` `0px`-radius `HairlineMetaStrip` (e.g., `Subject:` or `Case:` in bold-italic serif), and 2–3 stacked `DossierSection` blocks (tight bold sans mini-headings over `Prose serif`).
- **Monochrome Highlight Map Slide**: Editorial serif setup paragraph, bold sans statistical headline (`44–48px`), unboxed `EditorialMapPlate` (light-grey base geography with solid `#111110` highlighted regions and tiny white inverted codes), and a short serif takeaway line above the footer.

### Briefing & Analytical Pages (Classic `CornerTag` or `SeriesKicker`)
- **Long-Form Briefing**: Pale grey or white paper, `CornerTag`, bold `Headline`, `Prose` with inline `<strong>` anchors and `BulletList`, protected `BrandFooter` + optional uppercase `source`.
- **Hairline Breakdown**: `CornerTag`, concise `Headline`, and 3–4 `BreakdownRow` entries separated solely by `1px` print hairlines (`01` / `02` / `03`). Zero boxed cards.
- **Two-Column Editorial Comparison**: `CornerTag`, `Headline`, and `ComparisonColumns` contrasting two perspectives across row-aligned monochrome hairlines.
- **Editorial Photo Split**: Full-bleed `0px`-seam `PhotoSplitPanel` occupying ~45–55% top or bottom half, paired with `SeriesKicker` + `Headline` + tight paragraph on grained paper.

### Closings
- **Dark-Scrim Documentary Statement Closing**: Full-bleed moody photograph (`PhotoBackdrop` with optional `topCredit`), vertically centered white closing manifesto (`Headline variant="statement"` or stacked bold paragraphs), centered white `BrandFooter`.
- **Dark Charcoal Closing Quote**: Matte charcoal speckled paper (`charcoal`), deep horizontal margins (`192px`), vertically centered off-white `PullQuote` + right-aligned attribution, subtle bottom-right `BrandFooter`.
- **Takeaway & Source Closing**: Crisp white or pale grey paper, 1–3 stacked bold closing takeaways (or a final `HalftonePlate` + bold sans thesis + muted attribution), bottom-right `BrandFooter`.

## Paper Cadence & Soft Density Compass

- **Consistent deck chrome**: Do not mix `CornerTag` and `RunningHeader` arbitrarily on consecutive interior slides; keep header coordinates locked so swiping feels like turning pages of a printed monograph.
- **Protected footer floor**: Leave at least `172px` (`4:5`) or `184px` (`3:4`) clear at the bottom so body copy stops `>=40px` above `BrandFooter` and `source`.
- **Focal contrast**: Keep at most **3 type scales** per slide. In dual-font decks, reserve bold sans strictly for headlines, key conclusions, and section labels, and serif strictly for narrative prose, metadata strips, and captions.
- **Breathing ratio**: Covers and quote breathers hold **55–80% open paper**; vertically centered op-eds hold **35–50% open paper**; dense briefings and dossiers hold **25–38% open paper**. Split overflowing points across slides rather than shrinking body sizes.
