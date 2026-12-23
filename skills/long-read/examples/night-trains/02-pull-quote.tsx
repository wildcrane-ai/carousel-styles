import React from 'react';
import {
  PaperPage,
  RunningHeader,
  Prose,
  PullQuote,
  BrandFooter,
  CANVAS,
  GRID,
} from '../../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function Slide02PullQuote() {
  return (
    <PaperPage width={1080} height={1350} paper="grey" lang="en">
      <div
        style={{
          position: 'absolute',
          top: GRID.padTop4x5,
          left: GRID.padX,
        }}
      >
        <RunningHeader
          title="Why Europe’s Night Trains Are Fighting for Track Space"
          variant="wrapped"
          lang="en"
        />
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: `${GRID.padTop4x5 + 90}px ${GRID.padX}px ${GRID.footerReserve4x5}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <Prose lang="en" style={{ maxWidth: 820 }}>
          Across Western Europe, sleeper berths sell out weeks ahead of departure—yet operators
          still shelve new routes before a single locomotive leaves the yard.
        </Prose>
        <PullQuote
          variant="inline"
          lang="en"
          quote="“You can buy the carriages, sell every berth, and still have nowhere left on the rails at midnight.”"
          by="— Cross-border timetable planner, Basel"
          byAlign="right"
          style={{ marginTop: 46 }}
        />
      </div>
      <BrandFooter
        brand="meridian."
        swipeArrow
        lang="en"
        bottom={GRID.padBottom4x5}
      />
    </PaperPage>
  );
}
