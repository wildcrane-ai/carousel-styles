import { EssaySlide, PAPER } from '../primitives';

export const previewCanvas = { width: 1080, height: 1350 };

export default function PointOne() {
  return (
    <EssaySlide
      ratio="4:5"
      paper={PAPER.parchment}
      index="1."
      body="An odd bench under a plane tree or a low stone ledge outside a bakery lowers the cost of lingering. You need no ticket or appointment—only a quiet moment to share the afternoon light."
    />
  );
}
