import React from 'react';
import { SlideFrame } from '../primitives/SlideFrame';
import { DisplayHeading } from '../primitives/Typography';
import { ClosingSpotArt } from '../primitives/Media';
import { CANVAS } from '../primitives/tokens';

export const previewCanvas = { width: CANVAS.width, height: CANVAS.height };

export default function Slide06Closing() {
  return (
    <SlideFrame palette="cobalt">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          paddingLeft: 80,
          paddingRight: 80,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 60,
        }}
      >
        <DisplayHeading
          size={62}
          lineHeight={1.24}
          align="center"
          style={{
            letterSpacing: '-0.02em',
            maxWidth: 920,
            textWrap: 'balance',
          }}
        >
          Could you trade your midnight scroll for a real alarm clock?
        </DisplayHeading>

        <ClosingSpotArt
          src="./assets/closing-spot.webp"
          alt="Monochrome ink and halftone stipple illustration of a vintage twin-bell analog alarm clock"
          width={420}
        />
      </div>
    </SlideFrame>
  );
}
