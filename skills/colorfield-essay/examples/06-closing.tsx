import { EssaySlide, PAPER } from '../primitives';

export const previewCanvas = { width: 1080, height: 1350 };

export default function Closing() {
  return (
    <EssaySlide
      ratio="4:5"
      paper={PAPER.parchment}
      closing
      body="A generous city never finishes designing every inch; it leaves quiet margins where everyday life can take root."
    />
  );
}
