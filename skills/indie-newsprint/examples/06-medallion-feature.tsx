import React from 'react';
import {
  CANVAS,
  CircularMedallion,
  COLORS,
  DoubleRuleMasthead,
  DualCredits,
  FONTS,
  GRID,
  NewsprintPage,
  PhotoFrame,
  SansHeadline,
} from '../primitives';

export const previewCanvas = CANVAS.ratio3x4;

export default function MedallionFeatureSlide() {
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
        <DoubleRuleMasthead left="THE CIVIC FOLIO" right="NEIGHBORHOOD CRAFT" boldRight />

        <div style={{ position: 'relative', marginTop: 30, paddingTop: 148 }}>
          <PhotoFrame
            src="./photos/workshop-wide.webp"
            alt="Neighbors mending garments, furniture, and small appliances together around timber library workbenches"
            height={476}
            bordered={false}
            objectPosition="center 36%"
          />
          <CircularMedallion
            src="./photos/detail-medallion.webp"
            alt="Close-up of hands hand-stitching a linen book spine at a wooden bench"
            size={310}
            objectPosition="center center"
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              zIndex: 2,
            }}
          />
        </div>

        <div style={{ marginTop: 44 }}>
          <SansHeadline size={62} lineHeight={1.06}>
            Public benches turn borrowing into shared craft
          </SansHeadline>
        </div>

        <p
          style={{
            marginTop: 22,
            fontFamily: FONTS.sans.en,
            fontSize: 35,
            fontWeight: 400,
            lineHeight: 1.38,
            letterSpacing: '-0.01em',
            color: COLORS.inkBody,
          }}
        >
          From sewing tables and hand-stitched book repair to tool lending libraries, branch
          workbenches help neighbors mend what they own together.
        </p>

        <div style={{ marginTop: 'auto' }}>
          <DualCredits
            left="Source: Branch Repair & Tool Commons"
            right="Inset: Hand-stitched book spine repair"
          />
        </div>
      </div>
    </NewsprintPage>
  );
}
