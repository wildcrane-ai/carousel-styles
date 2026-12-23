import { EssaySlide, PAPER } from '../primitives';

export const previewCanvas = { width: 1080, height: 1350 };

export default function Premise() {
  return (
    <EssaySlide
      ratio="4:5"
      paper={PAPER.parchment}
      body="Modern planning treats every street as a corridor with one job—move faster, buy something, keep walking. Yet the neighborhoods people love depend on small, unscripted pockets that never hurry anyone along."
    />
  );
}
