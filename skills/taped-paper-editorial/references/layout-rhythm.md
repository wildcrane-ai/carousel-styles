# Layout & Rhythm

This system reads like a calm, tactile printed editorial guide. Every deck pairs one atmospheric macro cover with a rhythmic sequence of alternating tinted-paper and warm-cream-paper interior spreads.

## Deck Cadence & Structure

- **Unbound slide count & shuffled sequence**: Build `5–8` slides based on the topic's natural chapters, phases, or principles. Pick interior archetypes below by **each slide's content beat** rather than walking the catalog in a fixed order—never follow a canned slide-by-slide recipe, and never repeat the same archetype on consecutive slides.
- **Strict light/dark paper alternation**: After Slide 1 (full-bleed macro cover), alternate every interior slide between a **Tinted Matte Paper** archetype (white ink) and a **Warm Speckled Cream Paper** archetype (`#F5F1E8`, deep accent ink). Rotate across 2–3 harmonious tinted tones within the deck's colorway.
- **Progressive completion**: Advance `<ProgressBar step={i} total={interiorCount} />` evenly from slide 2 to the final slide (`100%` fill on the closer). Any tinted or cream archetype can serve as the closing slide—a deck does not need to end on one fixed layout.
- **Soft density balance**: Keep one clear idea per slide—a 2–5 word kicker, a 3–8 word display headline, a concise 2–3 line lead paragraph, and 2–3 scannable bullets (typically 1–2 lines each). Avoid walls of prose or hollow slides without a photographic anchor.

## Cover Archetype

### Atmospheric Macro Cover (`cover-macro`)
- **Canvas**: Full-bleed shallow-DOF macro photograph matching the deck's color family.
- **Copy lockup**: Bottom-left quadrant (`left: 98px`, `bottom: 92px`, max width `840px`), 3–4 short lines of crisp white `500`-weight display type (`114px`, `lineHeight: 1.05`) followed directly by a flush-left minimalist white right arrow (`→`).
- **Discipline**: No kicker, no subtitle, no top progress bar, no dark overlay box—use only a gentle bottom-left radial scrim (`scrimStrength: 0.16–0.24`) if the photo is bright.

## Tinted-Paper Interior Repertoire (White Ink)

Choose freely from these tinted-paper spreads whenever the alternating cadence lands on a tinted slide:

### Semicircle Photo Cutout + Connected Vertical Timeline (`semicircle-timeline`)
- **Best for**: Ordered steps, timed stages, or cause-and-effect progressions (works early, mid-deck, or as a memorable closer).
- **Zones**: Top progress bar → kicker + large 2–3 line display headline → middle band pairing a **left-facing D-shaped semicircle photo cutout** (`~220 × 420px`, crisp flat vertical right edge, borderless) with a **connected vertical halo-dot timeline** (2–3 items linked dot-center to dot-center by a `1.5px` stem) → full-width 2-line closing takeaway paragraph pinned near the bottom margin (`bottom: 84px`).

### Right-Edge Framed Print (`right-framed-print`)
- **Best for**: Focused checklist or principle slides with one strong portrait/vertical focal subject.
- **Zones**: Top progress bar → kicker + display headline → left-weighted editorial column (`width: ~510px`) carrying both lead paragraph and 2–3 halo-dot bullets, balanced by a subtly tilted (`-4°` to `-6°`) vertical white-bordered photo print anchored into the right margin.

### Bottom-Right Taped Polaroid (`taped-corner-right`)
- **Best for**: Narrative lead + 2–3 crisp takeaways anchored by an intimate corner print.
- **Zones**: Top progress bar → kicker + display headline → full-width 2–3 line lead paragraph → lower split with 2–3 halo-dot bullets on the left (`width: ~455px`) and a tilted white-bordered photo print (`rotate: -8°` to `-11°`) secured with frosted scotch tape bleeding naturally past the bottom-right corner (`-24px` to `-48px`).

## Warm-Cream Interior Repertoire (Deep Accent Ink)

Choose freely from these warm speckled-cream spreads whenever the alternating cadence lands on a cream slide:

### Closing / Full-Width Dual Overlapping Taped Prints (`dual-bottom-prints`)
- **Best for**: High-clarity summaries, key habits, or closing slides where copy spans full width above a rich photographic base.
- **Zones**: Top progress bar → kicker + display headline → full-width lead paragraph → 2–3 full-width halo-dot bullets in the upper/mid canvas → two overlapping oppositely-tilted white-bordered photo prints (`-5°` and `+7°`) bleeding off the bottom edge, with frosted scotch tape securing the lead print.

### Bottom-Left Taped Polaroid + Torn Deckle Edge (`taped-corner-left-torn`)
- **Best for**: Practical technique slides with an optional parenthetical sub-kicker and warm paper tactility.
- **Zones**: Top progress bar → kicker + display headline (+ optional `SubKicker`) → full-width lead paragraph → lower split with a tilted (`-7°` to `-10°`) taped white-bordered print bleeding off the bottom-left corner (`width: ~410px`) and 2–3 halo-dot bullets aligned cleanly in the right column (`left: ~440px`), finished with `tornBottom` (`56px` deckle paper strip).

### Indented Editorial + Bottom-Left Dual Prints (`indented-dual-prints`)
- **Best for**: Mid-deck visual pacing shifts that break the left-column rhythm.
- **Zones**: Top progress bar → kicker + full-width display headline (2–3 lines) → lead paragraph and 2 halo-dot bullets indented into the center-right zone (`marginLeft: ~164px`, `width: ~700px`), opening a lower-left diagonal pocket for two overlapping oppositely-angled prints bleeding gently off the bottom-left corner.

## Spatial Safety Rules

- **Zero text-over-photo collisions**: Keep at least `32px` clear air between bullet copy and the white border or frosted tape of any tilted print.
- **Consistent horizontal spine**: Align the progress bar, kicker, headline, and full-width paragraphs to the exact `98px` left margin across every interior slide so swiping feels mechanically locked.
- **Natural edge bleed**: Let corner and bottom-edge prints bleed intentionally past the canvas frame (`-20px` to `-55px`) rather than floating timidly inside the edge.
