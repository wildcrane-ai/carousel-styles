import React from 'react';
import {
  EditorialBody,
  GalleryFrame,
  MuseumPlateGrid,
  PlateHeading,
} from '../primitives';

export const previewCanvas = { width: 1080, height: 1440 };

export default function PorousAbsorptionSlide() {
  return (
    <GalleryFrame background="pure" cornerTag="吸音">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <MuseumPlateGrid
          height={770}
          items={[
            {
              src: './assets/plate-porous-felt-wood.webp',
              alt: 'Fluted Japanese cypress panel beside folded unbleached wool felt on pale gallery stone',
              objectPosition: 'center center',
            },
          ]}
        />

        <div style={{ marginTop: 52 }}>
          <PlateHeading fontSize={50}>Soft Matter Traps Energy</PlateHeading>
          <EditorialBody
            fontSize={27}
            maxWidth={860}
            paragraphs={[
              'Hard plaster reflects sound waves intact, turning everyday speech and footsteps into metallic glare. Open-cell wool felt and grooved cypress interrupt that bounce right at the surface.',
              'As airborne pressure slips into microscopic pores and narrow timber flutes, gentle friction turns acoustic motion into imperceptible warmth—calming a room without deadening its breath.',
            ]}
          />
        </div>
      </div>
    </GalleryFrame>
  );
}
