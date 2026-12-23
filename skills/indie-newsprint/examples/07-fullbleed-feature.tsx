import React from 'react';
import {
  BrushHighlight,
  CANVAS,
  COLORS,
  CondensedHeadline,
  DoubleRuleMasthead,
  DualCredits,
  FONTS,
  GRID,
  NewsprintPage,
  PhotoScrim,
} from '../primitives';

export const previewCanvas = CANVAS.ratio3x4;

export default function FullBleedFeatureSlide() {
  return (
    <NewsprintPage width={previewCanvas.width} height={previewCanvas.height} surface="photo">
      <img
        src="./photos/fullbleed-atrium.webp"
        alt="Warm timber multi-story public library atrium illuminated by tall clerestory windows"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          display: 'block',
        }}
      />
      <PhotoScrim anchor="top" />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: `${GRID.topY}px ${GRID.marginX}px ${GRID.bottomY}px`,
        }}
      >
        <DoubleRuleMasthead left="THE CIVIC FOLIO" right="CIVIC DESIGN" tone="light" boldRight />

        <div style={{ marginTop: 48 }}>
          <CondensedHeadline size={98} lineHeight={1.05} color={COLORS.white} align="left">
            <BrushHighlight accent="marigold">WARM TIMBER</BrushHighlight>
            <br />
            BUILT FOR EVERY
            <br />
            GENERATION
          </CondensedHeadline>
        </div>

        <p
          style={{
            marginTop: 22,
            maxWidth: 780,
            fontFamily: FONTS.sans.en,
            fontSize: 35,
            fontWeight: 400,
            lineHeight: 1.36,
            letterSpacing: '-0.01em',
            color: COLORS.white,
            textShadow: '0 2px 14px rgba(0, 0, 0, 0.55)',
          }}
        >
          Daylit timber atriums turn municipal space into civic pride under one open roof.
        </p>

        <div style={{ marginTop: 'auto' }}>
          <DualCredits
            tone="light"
            left="Field Study: Timber Branch Architecture"
            right="Image: Clerestory Reading Atrium"
          />
        </div>
      </div>
    </NewsprintPage>
  );
}
