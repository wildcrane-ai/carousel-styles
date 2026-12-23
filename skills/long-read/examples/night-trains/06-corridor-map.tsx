import React from 'react';
import {
  PaperPage,
  RunningHeader,
  Prose,
  Headline,
  EditorialMapPlate,
  BrandFooter,
  CANVAS,
  GRID,
} from '../../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function Slide06CorridorMap() {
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
        <Prose serif lang="en" style={{ marginTop: 42 }}>
          Rather than a unified continental grid, Europe’s surviving sleeper network depends on a
          tight six-nation spine—where every frontier still triggers fresh track tolls, traction
          voltages, and national signaling rules.
        </Prose>
        <Headline variant="statement" lang="en" style={{ marginTop: 22 }}>
          6 core states carry over 78% of Europe’s cross-border night trains.
        </Headline>
        <EditorialMapPlate
          src="./media/europe-corridors-map.webp"
          alt="Minimal monochrome highlight map of Western and Central Europe showing France, Germany, Austria, Switzerland, Italy, and the Netherlands in black"
          height={445}
          lang="en"
          style={{ marginTop: 26 }}
          caption="Core spine (black): France, Germany, Austria, Switzerland, Italy, and the Netherlands. Outside these six networks, fragmented access fees and sparse night depots leave entire capitals disconnected after dark."
        />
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
