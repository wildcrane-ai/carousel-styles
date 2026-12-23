import { EssaySlide, PAPER, PIGMENT, QuietEmblem } from '../primitives';

export const previewCanvas = { width: 1080, height: 1350 };

export default function Turn() {
  return (
    <EssaySlide
      ratio="4:5"
      paper={PAPER.warmOat}
      motif={
        <QuietEmblem
          width={200}
          height={110}
          primary={PIGMENT.botanicalOlive}
          secondary={PIGMENT.claySand}
          accent={PIGMENT.ochreSun}
        />
      }
      body="Efficiency can build a city that functions smoothly on a map, where every route is straight and every corner is accounted for."
      hairline
      secondaryBody="It takes a little leftover room—shaded, slightly irregular, and unclaimed—to turn a collection of addresses into a place people belong."
    />
  );
}
