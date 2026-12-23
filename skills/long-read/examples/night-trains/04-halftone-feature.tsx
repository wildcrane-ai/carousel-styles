import React from 'react';
import {
  PaperPage,
  RunningHeader,
  HalftonePlate,
  Prose,
  Headline,
  BrandFooter,
  CANVAS,
  GRID,
} from '../../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function Slide04HalftoneFeature() {
  return (
    <PaperPage width={1080} height={1350} paper="white" lang="en">
      <div
        style={{
          padding: `${GRID.padTop4x5}px ${GRID.padX}px ${GRID.footerReserve4x5}px`,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <RunningHeader
          title="Night Trains & Track Space"
          variant="inline"
          lang="en"
        />
        <HalftonePlate
          src="./media/halftone-station.webp"
          alt="Monochrome halftone engraving of a grand arched European railway station facade"
          height={430}
          style={{ marginTop: 42 }}
        />
        <Prose serif lang="en" style={{ marginTop: 36 }}>
          Between 2019 and 2025, overnight rail patronage across Western and Central Europe nearly
          doubled as travelers sought low-carbon alternatives to short-haul flights. Behind the
          revived timetables, however, sits an invisible constraint:{' '}
          <strong>nocturnal track capacity</strong> has long been claimed by freight corridors and
          deferred maintenance works.
        </Prose>
        <Headline variant="statement" lang="en" style={{ marginTop: 28 }}>
          The night-rail revival is not a demand story. It is a fight for track space after dark.
        </Headline>
      </div>
      <BrandFooter
        partner="TRANSIT LAB"
        brand="meridian."
        lang="en"
        bottom={GRID.padBottom4x5}
      />
    </PaperPage>
  );
}
