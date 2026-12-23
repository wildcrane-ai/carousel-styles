import React from 'react';
import { SlideFrame } from '../primitives/SlideFrame';
import { CoverPhotoBackdrop } from '../primitives/Media';
import { CoverTitle } from '../primitives/Typography';
import { CANVAS } from '../primitives/tokens';

export const previewCanvas = { width: CANVAS.width, height: CANVAS.height };

export default function Slide01Cover() {
  return (
    <SlideFrame palette="cobalt">
      <CoverPhotoBackdrop
        src="./assets/cover-plate.webp"
        alt="Vintage glowing analog alarm clock surrounded by coiled charging cables across a continuous textured cobalt-blue linen surface"
        objectPosition="center center"
        scrimOpacity={0.78}
      />
      <CoverTitle
        kicker="FIELD STUDY"
        title={
          <>
            2026: THE YEAR OF
            <br />
            THE ANALOG EVENING
          </>
        }
        subtitle="URBAN SLEEP & HABITS REPORT"
      />
    </SlideFrame>
  );
}
