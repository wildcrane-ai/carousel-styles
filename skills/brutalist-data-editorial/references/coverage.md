# Coverage & Boundaries

Verified via isolated blind subagent test on an unrelated cross-domain English topic (*2026 Analog Evening Report*, `4:5` `1080×1350`, 6 slides in a standalone cobalt/ice tonal pair) using only this Skill package.

## Verified Archetypes & Motifs (6 Slides)

| Archetype / Motif | Primary Primitive(s) | Example Slide | Primary Elements |
|---|---|---|---|
| Editorial Photo Cover | `SlideFrame`, `CoverPhotoBackdrop`, `CoverTitle` | [`01-cover.tsx`](../examples/01-cover.tsx) | Full-height (`100%`) continuous photo plate, smooth multi-stop bottom scrim, light sans kicker, ExtraBold all-caps title + tracked subtitle |
| Bottom-Anchored Statement Hook | `SlideFrame`, `DisplayHeading`, `Highlight` | [`02-statement.tsx`](../examples/02-statement.tsx) | Top-left tracked uppercase eyebrow, 60%+ solid upper whitespace, bottom-left Regular statement + tonal highlight strip |
| Big-Stat Halftone Pie Card (Flipped) | `SlideFrame`, `BrutalCard`, `HalftonePiePanel`, `DisplayHeading`, `Highlight` | [`03-big-stat-pie.tsx`](../examples/03-big-stat-pie.tsx) | Card-top / headline-bottom polarity flip, rounded gray inner plot box (`22px`), solid accent + halftone stipple pie, oversized centered percentage |
| Line-Chart Data Card | `SlideFrame`, `BrutalCard`, `LineChartPanel`, `DisplayHeading`, `Highlight` | [`04-line-chart.tsx`](../examples/04-line-chart.tsx) | Sharp borderless white card, heavy hard zero-blur offset shadow, closed 4-sided plot frame, dashed baseline, multi-series lines + end-value pills + square legend |
| Checklist Action Card | `SlideFrame`, `BrutalCard`, `ChecklistPanel`, `DisplayHeading`, `Highlight` | [`05-checklist.tsx`](../examples/05-checklist.tsx) | Sharp white card with hard offset shadow, break-out checkmark boxes, text-aligned dotted row dividers |
| Centered Closing CTA | `SlideFrame`, `DisplayHeading`, `ClosingSpotArt` | [`06-closing.tsx`](../examples/06-closing.tsx) | Eyebrow-free centered Regular prompt + 1-bit monochrome ink/halftone spot illustration (`multiply` blend) |

## Unverified Variants & Out-of-Scope Boundaries

- **Editorial Quote / Field-Note Card (`EditorialQuotePanel`) & Dark-Mode Noir/Charcoal Inversion (`noir` / `charcoal`)**: Implemented in `primitives/` and documented in [tokens.md](tokens.md) and [layout-rhythm.md](layout-rhythm.md); not directly exercised in the 6-slide cobalt/ice blind test.
- **Standard Big-Stat Pie orientation (headline-top / card-bottom) & `3:4` / `1:1` aspect ratios**: Supported via `SlideFrame` and `CANVAS` geometry adjustments; blind test verified the flipped card-top layout at `4:5` (`1080×1350`).
- **Motion / Animated Covers**: The core Skill covers static `4:5` editorial carousels. Motion video loops, kinetic text animations, and talking-head reels are out of scope unless extended separately.
- **Dense Multi-Table Dashboards**: Cards support one clean chart, one big-stat pie, or `3–5` concise checklist rows. Complex financial tables, multi-chart grids, or dense multi-paragraph essays break the medium-density editorial rhythm.
- **Non-Latin / CJK Script Mapping**: Current typography tokens are calibrated for English/Latin neo-grotesk stacks. CJK deployment requires dedicated weight/tracking calibration (e.g., Noto Sans SC / PingFang SC at `400–500` with relaxed `1.35` line-height).
- **Platform UI Screenshots**: Do not replicate social-network comment chrome, avatars, reaction counters, or app frames; translate qualitative evidence into the neutral `EditorialQuotePanel`.
