import React from 'react';
import {
  PaperPage,
  RunningHeader,
  Prose,
  BulletList,
  BrandFooter,
  CANVAS,
  GRID,
} from '../../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function Slide03Questions() {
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
          padding: `${GRID.padTop4x5 + 96}px ${GRID.padX}px ${GRID.footerReserve4x5}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <Prose lang="en">
          If public demand is no longer the barrier, why do overnight timetables keep shrinking
          just when Europe’s climate targets depend on them most?
        </Prose>
        <BulletList
          dense
          lang="en"
          style={{ marginTop: 32 }}
          gap={14}
          items={[
            'Why do cross-border sleepers pay up to four separate national track-access tariffs on a single 900-kilometre run?',
            'Who wins when a midnight passenger slot collides with a priority intermodal freight convoy—or an unscheduled repair window?',
            'How did Europe let its specialized couchette and sleeper-carriage factories stand idle for two decades?',
            'Can open-access challengers survive when every spare locomotive needs five national signaling systems?',
          ]}
          kicker="Most importantly..."
          closingItem="Was the European night train priced out by budget aviation—or quietly squeezed off its own tracks?"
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
