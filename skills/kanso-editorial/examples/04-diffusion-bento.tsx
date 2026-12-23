import React from 'react';
import {
  BentoTile,
  EditorialBody,
  GalleryBento,
  GalleryFrame,
  GalleryHeading,
  KANSO_COLORS,
  SpecimenCard,
} from '../primitives';

export const previewCanvas = { width: 1080, height: 1440 };

export default function DiffusionBentoSlide() {
  return (
    <GalleryFrame background="pure" indexLabel="#03" indexTone="ink" cornerTag="擴散">
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          paddingTop: 20,
        }}
      >
        <GalleryHeading fontSize={88}>Sculpted Diffusion</GalleryHeading>
        <EditorialBody
          fontSize={27}
          maxWidth={820}
          paragraphs={[
            'True acoustic calm is never sterile silence. Slatted cedar walls, charred timber grooves, and porous volcanic basalt scatter sharp reflections into an even field—preserving natural presence while erasing metallic flutter echo.',
          ]}
        />

        <div style={{ marginTop: 56 }}>
          <GalleryBento columns="1.05fr 1.15fr 0.9fr" rows="1.06fr 1fr" height={780}>
            <BentoTile
              gridColumn="1 / 2"
              gridRow="1 / 3"
              src="./assets/plate-dark-charred-slats.webp"
              alt="Macro charred cedar timber slats beside porous dark volcanic basalt"
              objectPosition="48% 50%"
              backgroundColor={KANSO_COLORS.surfaceCharcoal}
            />

            <BentoTile
              gridColumn="2 / 4"
              gridRow="1 / 2"
              src="./assets/plate-timber-hall.webp"
              alt="Sunlit slatted cedar wall casting rhythmic daylight strips across gallery stone"
              objectPosition="32% 58%"
            />

            <BentoTile
              gridColumn="2 / 3"
              gridRow="2 / 3"
              backgroundColor={KANSO_COLORS.surfaceCharcoal}
            >
              <SpecimenCard
                tone="dark"
                eyebrow="SCATTERING"
                glyph="0.82"
                title="Diffusive Index"
                detail="Timber rib dispersion across 500–2000 Hz"
              />
            </BentoTile>

            <BentoTile
              gridColumn="3 / 4"
              gridRow="2 / 3"
              backgroundColor={KANSO_COLORS.surfaceMuted}
            >
              <SpecimenCard
                tone="light"
                eyebrow="SURFACE"
                glyph="散"
                glyphCjk
                title="Even Field"
                detail="Zero harsh focal slap-back"
              />
            </BentoTile>
          </GalleryBento>
        </div>
      </div>
    </GalleryFrame>
  );
}
