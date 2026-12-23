import { CoverSlide, NestedArches, PAPER, PIGMENT } from '../primitives';

export const previewCanvas = { width: 1080, height: 1350 };

export default function Cover() {
  return (
    <CoverSlide
      mode="colorfield"
      ratio="4:5"
      paper={PAPER.parchment}
      artwork={
        <NestedArches
          ground={PIGMENT.botanicalOlive}
          outer={PIGMENT.claySand}
          inner={PIGMENT.ochreSun}
          accent={PIGMENT.oxblood}
        />
      }
      title="Why Good Cities Need Unplanned Corners"
    />
  );
}
