import React from 'react';
import {
  EditorialBody,
  GalleryFrame,
  GalleryHeading,
  KANSO_COLORS,
  KANSO_FONTS,
  ProportionGridDiagram,
} from '../primitives';

export const previewCanvas = { width: 1080, height: 1440 };

export default function RoomProportionsSlide() {
  return (
    <GalleryFrame
      background="warm"
      showGrid
      gridCellSize={90}
      gridTone="neutral"
      indexLabel="02 / PROPORTION"
      indexTone="crimson"
      cornerTag="比例"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          paddingTop: 36,
        }}
      >
        <GalleryHeading fontSize={86}>Broken Symmetry</GalleryHeading>
        <EditorialBody
          fontSize={27}
          maxWidth={700}
          paragraphs={[
            'Cubic rooms trap low frequencies into stubborn standing waves where length, width, and height reinforce identical resonant peaks. Serene acoustic chambers break that symmetry with irrational proportions—dispersing pressure nodes cleanly across the plan.',
          ]}
        />

        <div style={{ marginTop: 'auto', paddingBottom: 16 }}>
          <ProportionGridDiagram
            columns={10}
            rows={5}
            width={952}
            height={440}
            accentCols={[3, 7]}
            accentRows={[2, 4]}
            highlightCells={[
              { col: 0, row: 0, fill: KANSO_COLORS.inkPrimary },
              { col: 3, row: 1, fill: KANSO_COLORS.accentCrimson },
              { col: 4, row: 2, fill: KANSO_COLORS.inkPrimary },
              { col: 7, row: 2, fill: KANSO_COLORS.inkPrimary },
              { col: 8, row: 4, fill: KANSO_COLORS.accentCrimson },
            ]}
          />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 20,
              fontFamily: KANSO_FONTS.sans,
              fontWeight: 500,
              fontSize: 16,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: KANSO_COLORS.inkSecondary,
            }}
          >
            <span>1 : 1.4 : 1.9 — Non-Harmonic Ratio</span>
            <span>Dispersed Standing Nodes</span>
          </div>
        </div>
      </div>
    </GalleryFrame>
  );
}
