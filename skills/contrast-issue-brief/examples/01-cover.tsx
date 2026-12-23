import React from 'react';
import {
  CoverSubdeck,
  CoverTitle,
  GoldSpan,
  PALETTE,
  RATIO_3_4,
  SlideFrame,
  TornEdgeCoverPhoto,
} from '../primitives';

export const previewCanvas = RATIO_3_4;

export default function Slide01Cover() {
  return (
    <SlideFrame tone="obsidian" flush>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '124px 72px 44px 72px',
          gap: 34,
          boxSizing: 'border-box',
        }}
      >
        <CoverTitle size={78}>
          Why the World
          <br />
          Is Running Out of
          <br />
          <GoldSpan>Construction Sand</GoldSpan>
        </CoverTitle>

        <CoverSubdeck size={36}>
          Deserts cover a fifth of Earth’s land, yet humanity is exhausting the angular sand that
          builds our cities, glass, and microchips.
        </CoverSubdeck>
      </div>

      <TornEdgeCoverPhoto
        src="./plate-cover.webp"
        alt="Industrial sand-dredging barge scooping wet sediment beside eroded riverbanks"
        height={756}
        objectPosition="center 52%"
        ground={PALETTE.obsidian}
      />
    </SlideFrame>
  );
}
