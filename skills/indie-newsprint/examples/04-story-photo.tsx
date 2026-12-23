import React from 'react';
import {
  CANVAS,
  COLORS,
  DoubleRuleMasthead,
  DualCredits,
  FONTS,
  GRID,
  NewsprintPage,
  PhotoFrame,
  SerifHeadline,
} from '../primitives';

export const previewCanvas = CANVAS.ratio3x4;

export default function StoryPhotoSlide() {
  return (
    <NewsprintPage width={previewCanvas.width} height={previewCanvas.height} surface="newsprint">
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: `${GRID.topY}px ${GRID.marginX}px ${GRID.bottomY}px`,
        }}
      >
        <DoubleRuleMasthead left="THE CIVIC FOLIO" right="ARCHITECTURE" boldRight />

        <div style={{ marginTop: 52 }}>
          <SerifHeadline size={80} lineHeight={1.05}>
            Oak tables and high windows give ordinary days civic dignity
          </SerifHeadline>
        </div>

        <p
          style={{
            marginTop: 26,
            fontFamily: FONTS.sans.en,
            fontSize: 35,
            fontWeight: 400,
            lineHeight: 1.36,
            letterSpacing: '-0.01em',
            color: COLORS.inkBody,
          }}
        >
          Generous ceilings, warm timber, and brass reading lamps signal that every visitor belongs
          here—never on borrowed time.
        </p>

        <div style={{ marginTop: 38 }}>
          <PhotoFrame
            src="./photos/reading-hall.webp"
            alt="Grand oak public library reading hall with tall arched windows and brass lamps"
            height={552}
            bordered={false}
            objectPosition="center 58%"
          />
        </div>

        <div style={{ marginTop: 'auto' }}>
          <DualCredits
            left="Source: Civic Commons Field Study"
            right="Image: Municipal Oak Reading Hall"
          />
        </div>
      </div>
    </NewsprintPage>
  );
}
