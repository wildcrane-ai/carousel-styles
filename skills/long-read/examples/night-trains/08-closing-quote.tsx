import React from 'react';
import {
  PaperPage,
  PullQuote,
  BrandFooter,
  CANVAS,
  GRID,
} from '../../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function Slide08ClosingQuote() {
  return (
    <PaperPage width={1080} height={1350} paper="charcoal" lang="en">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: `0 ${GRID.quotePadX}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <PullQuote
          variant="dark"
          lang="en"
          quote="“A night train works only when a continent treats midnight tracks as public infrastructure—not spare hours left behind by freight.”"
          by="— meridian. · European Transit Desk"
          byAlign="right"
        />
      </div>
      <BrandFooter
        brand="meridian."
        dark
        lang="en"
        bottom={GRID.padBottom4x5}
      />
    </PaperPage>
  );
}
