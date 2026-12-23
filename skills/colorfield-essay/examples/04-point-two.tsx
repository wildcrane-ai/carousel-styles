import { EssaySlide, PAPER } from '../primitives';

export const previewCanvas = { width: 1080, height: 1350 };

export default function PointTwo() {
  return (
    <EssaySlide
      ratio="4:5"
      paper={PAPER.parchment}
      index="2."
      body="An accidental courtyard or recessed doorway lets strangers become familiar faces. When a street offers soft edges to pause without blocking the flow, passing nods grow into quiet mutual care."
    />
  );
}
