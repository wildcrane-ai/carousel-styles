import React from 'react';
import {
  Byline,
  CANVAS,
  COLORS,
  CoverBold,
  CoverDeck,
  CoverTitle,
  LAYOUT,
  SlideFrame,
} from '../primitives';

const coverPlate = './assets/cover-collage.webp';

export const previewCanvas = CANVAS['4:5'];

export default function CoverSlide() {
  return (
    <SlideFrame ratio="4:5" tone="color" backgroundColor={COLORS.coverTones.slate}>
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            width: '100%',
            height: 850,
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            WebkitMaskImage:
              'linear-gradient(to bottom, #000 0%, #000 80%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, #000 0%, #000 80%, transparent 100%)',
          }}
        >
          <img
            src={coverPlate}
            alt="Vintage copperplate engraving collage of a cobblestone colonnade street"
            style={{
              display: 'block',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 48%',
              transform: 'scale(1.36)',
            }}
          />
        </div>

        <div
          style={{
            paddingLeft: LAYOUT.railLeft,
            paddingRight: LAYOUT.railRight,
            paddingBottom: 82,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <CoverTitle>
            Why ancient cities
            <br />
            were built for <CoverBold>walking</CoverBold>
          </CoverTitle>

          <CoverDeck style={{ marginTop: 34, maxWidth: 680 }}>
            And what vanishes from civic life when streets become traffic conduits.
          </CoverDeck>

          <Byline author="Clara Hendricks" style={{ marginTop: 30 }} />
        </div>
      </div>
    </SlideFrame>
  );
}
