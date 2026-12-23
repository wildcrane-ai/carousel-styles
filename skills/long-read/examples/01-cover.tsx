import React from 'react';
import {
  PaperPage,
  Headline,
  Masthead,
  CANVAS,
  GRID,
} from '../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function CenteredCoverExample() {
  return (
    <PaperPage width={1080} height={1350} paper="grey" lang="en">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: `0 ${GRID.padX}px`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Headline variant="cover" lang="en" align="center" style={{ maxWidth: 880 }}>
          Why Public Libraries Outlast
          <br />
          Every Digital Platform
        </Headline>
        <Masthead text="FIELD NOTES" lang="en" style={{ marginTop: 22 }} />
      </div>
    </PaperPage>
  );
}
