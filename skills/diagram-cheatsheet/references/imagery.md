# Diagram & Visual Craft

This style is **100% vector-and-typography driven**—it does not rely on stock photography or AI-generated raster scenes. Every slide's visual authority comes from crisp geometric schematics, consistent stroke weights, and color-coded spatial grouping.

## Node & Container Grammar

- **Color-Header Panel**: Full-width solid semantic header bar (`height: 44–50px`, white bold text) seamlessly joined to a pastel-tinted body with a `1.5px` matching border (`borderRadius: 18px`, `overflow: hidden`).
- **Dashed Subsystem Box**: `2px dashed` rounded container (`borderRadius: 14px`) in white or soft tint, either holding grouped sub-nodes or topped by an overlapping ink-bordered colored pill tab (`2px solid #181E27`).
- **Notched Section Box**: Thick solid dark rounded frame (`2.5px solid #181E27`, white fill) with the numbered title (`1. Intake`) breaking cleanly across the top border via a matching `#FFFFFF` mask background.
- **Concept Pill Chip**: Rounded rectangle (`borderRadius: 10px`, `1.5px` colored border, soft pastel fill, deep semantic ink) representing discrete entities, phases, or rules.
- **Step Badge**: Crisp circle (`28–34px` diameter, solid semantic fill or white with `2.5px` blue border, tabular bold numeral) placed directly on connectors, card tops, or sequence arrows.

## Connectors & Flow Arrows

- **Stroke consistency**: Use `2px–2.5px` dashed SVG paths (`strokeDasharray="6 5"` for neutral inner flows, `strokeDasharray="8 6"` for radial hub spokes) with crisp filled triangular arrowheads (`7×7` or `8×8`).
- **Clean routing**: Route connectors orthogonally (90° elbows with subtle `10px` corner bends), straight axis-aligned, or gentle quadratic Bezier arcs. Never cross arrows through text labels.
- **SVG label clearance**: Inside raw `<svg>` micro-diagrams, give pill/box `<rect>` widths generous horizontal padding (`>= 18px` per side) or compose text-heavy sequence rows and trade-off cells in HTML/Flex so labels never clip or crowd strokes.
- **Explicit directionality**: Every connector has a clear arrowhead; bidirectional flows use two parallel opposite arrows (emerald forward on top, coral return below) with short inline labels.

## Micro-Diagram Vocabulary (Domain-Agnostic)

Build rich visual variety across cards using pure geometric primitives:
- **Layered Stack**: 3–4 dashed horizontal strips linked downward by tiny arrows.
- **Fan-Out / Distribution**: One top hub node branching orthogonally into 3–5 parallel nodes.
- **Pub-Sub / Broker Flow**: Left producer → dashed central queue/channel box with small item glyphs → right consumers.
- **Concentric Rings**: 3–4 nested semantic circles showing core-to-outer layers with crisp labels.
- **Radial Donut Hub**: 4–6 equal colored SVG arc segments around a clean white center circle with bold central title.
- **Sequence Lifelines**: Vertical dashed actor tracks (`3px dashed`) bridged by numbered horizontal request/response arrows.
- **Mini Bar / Meter / Checklist**: Crisp rounded check-circles, horizontal proportion bars, or color-coded status dots inside compact cards.

## Icon Treatment

- **Flat outlined pastel-filled icons**: Use clean 2px dark-stroke (`#181E27`) vector icons (`react-icons/fi` or minimal inline SVG) backed by soft pastel circle/rounded-square chips matching the card's semantic hue.
- **Strip brand & domain lock-in**: Never paste third-party corporate logos or software UI screenshots unless explicitly illustrating those exact products; use universal geometric symbols (layers, arrows, shields, nodes, clocks, sliders, rings, folders).
