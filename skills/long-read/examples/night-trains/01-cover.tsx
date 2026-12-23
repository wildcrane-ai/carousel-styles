import React from 'react';
import {
  PaperPage,
  PhotoBackdrop,
  Headline,
  BrandFooter,
  CANVAS,
  COLORS,
  GRID,
  TYPE_SCALE,
} from '../../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function Slide01Cover() {
  const sub = TYPE_SCALE.en.photoSubtitle;

  return (
    <PaperPage width={1080} height={1350} paper="charcoal" lang="en">
      <PhotoBackdrop
        src="./media/cover-night-train.webp"
        alt="European overnight sleeper train waiting along a misty railway platform at dusk"
        topCredit="Photo: Archive / Western Corridor Dispatch"
        lang="en"
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          padding: `0 ${GRID.padX}px`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Headline
          variant="photo"
          lang="en"
          align="center"
          style={{ maxWidth: 868, color: COLORS.paperInk }}
        >
          Why Europe’s Night Trains
          <br />
          Are Fighting for Track Space
        </Headline>
        <p
          style={{
            marginTop: 38,
            maxWidth: 740,
            textAlign: 'center',
            fontSize: sub.fontSize,
            lineHeight: sub.lineHeight,
            letterSpacing: sub.letterSpacing,
            fontWeight: sub.fontWeight,
            color: COLORS.paperMuted,
          }}
        >
          Passengers returned in record numbers. The rail network was never built to let them sleep.
        </p>
      </div>
      <BrandFooter
        brand="meridian."
        align="center"
        dark
        lang="en"
        bottom={GRID.padBottom4x5}
      />
    </PaperPage>
  );
}
