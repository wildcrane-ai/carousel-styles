import React from 'react';
import {
  DisplayCoverTitle,
  GalleryFrame,
  MuseumPlateGrid,
  VerticalCjkColumn,
} from '../primitives';

export const previewCanvas = { width: 1080, height: 1440 };

export default function CoverQuietAcoustics() {
  return (
    <GalleryFrame background="pure">
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            paddingTop: 96,
            paddingBottom: 48,
          }}
        >
          <div style={{ maxWidth: 790 }}>
            <DisplayCoverTitle
              kicker="The Architecture of"
              hero={
                <>
                  Quiet
                  <br />
                  Acoustics
                </>
              }
              subtitle="How quiet spaces sculpt sound"
              kickerSize={32}
              heroSize={132}
              subtitleSize={34}
              alignSubtitle="left"
            />
          </div>

          <VerticalCjkColumn
            text="建築音響學"
            variant="editorial"
            fontSize={28}
            style={{ marginTop: 8 }}
          />
        </div>

        <MuseumPlateGrid
          height={760}
          items={[
            {
              src: './assets/plate-timber-hall.webp',
              alt: 'Minimalist sunlit Japanese cedar slatted corridor with linear shadows across stone floor',
              objectPosition: 'center center',
            },
          ]}
        />
      </div>
    </GalleryFrame>
  );
}
