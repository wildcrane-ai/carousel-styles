# Layout & Rhythm

## Compositional Philosophy

Treat each carousel like chapters torn from a pocket hardcover printed in crisp white ink on black rag paper. Every slide is **vertically centered** (`justifyContent: 'center'`) inside generous outer margins (`92px` left/right, `≥96px` top/bottom safety), producing a balanced `896px` reading column where top and bottom voids stay roughly equal (`T ≈ B`) regardless of slide density.

## Slide Archetypes

Choose only the archetypes your argument requires; vary consecutive slides so reading stays effortless:

1. **Hero Plate Cover**: Wide monochrome copperplate engraving framed in a `14px` black matte + thin `1px` outer hairline (`height: 600–624px`), above a commanding 2-line display title (`92–102px`) and a bright `#F5F4F0` 2-line subtitle (`40–44px`). Whole stack vertically centered.
2. **Pure-Type Multi-Paragraph Essay**: Left-aligned 1–2 line lead heading (`56–60px`) followed by 3–4 full reading paragraphs (`40–42px`, tight `1.38` leading). Optionally set the final bridge paragraph in **SemiBold (`600`)** `#FFFFFF` to launch the next section.
3. **Chapter Plate + Prose**: Wide framed monochrome engraving (`height: 440–480px`) above a medium lead heading (`50–56px`) and 2–3 crisp paragraphs (`39–41px`) to reset tempo mid-deck.
4. **Corner Specimen + Structured Breakdown**: Left-aligned 2-line heading (`56–60px`, ~62% width) paired top-right with a compact `230×230px` square dark-ground engraving/woodcut, above either:
   - a framing sentence + hanging-indent numbered steps (`1. 2. 3.`) + synthesis paragraph, or
   - 5–8 compact **Bold lead-in.** analytical rows (`37px`).
5. **Bold-Lead-In Prose Breakdown**: Pure-type slide combining a lead heading (`58px`), a short framing paragraph, 3–5 **Bold term.** explanations, and a closing takeaway line.
6. **Portrait Specimen + Commentary**: Top-left full-bleed vertical plate (`330×496px`, no white border) alongside a bottom-aligned right metadata block (large `74–92px` serif title + *italic* `39px` origin/creator + `30px` context line), followed by 3 full-width essay paragraphs (`39–40px`).
7. **Italic Pull-Quote / Aphorism Breather**: Vertically centered single passage on empty black space — either a large *italic* quotation (`62–66px`) with a crisp upright attribution (`30–32px`, `#E4E2DC`) below, or a single upright aphorism (`60–64px`).
8. **Synthesis Closing**: Top-right `230×230px` dark-ground engraving + heading (`56–58px`) + 5–6 **Bold lead-in.** recap lines (`37px`) + one larger closing reflection (`44–46px`). Completes the essay inside the deck with zero external CTA.

## Swipe Cadence & Density

- **Vertical balance first**: Always center the content column vertically (`NocturnalCanvas` default `align="center"`). Never pin short slides to the top edge leaving an empty bottom void.
- **Text-to-plate balance**: Keep **55–70%** of slides pure type. Never place heavy wide plates on more than two consecutive slides.
- **Readable density**: Multi-paragraph reading slides hold ~80–135 words comfortably at `40–42px` across 3–4 paragraphs; taxonomy/recap slides hold 5–8 single-sentence lead-ins at `37px`; breather slides drop to 18–45 words for air.
- **No fixed page count**: Let the topic dictate length (typically 7–14 slides for a full essay, 4–6 slides for a concise manifesto).
- **Zero chrome**: Never add swipe arrows, slide counters (`03/10`), progress bars, or recurring handle footers.
