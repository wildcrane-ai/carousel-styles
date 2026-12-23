import React from 'react';
import {
  ArrowList,
  GoldSpan,
  LeadHeading,
  RATIO_3_4,
  SkyWashBackdrop,
  SlideFrame,
} from '../primitives';

export const previewCanvas = RATIO_3_4;

export default function Slide03Drivers() {
  return (
    <SlideFrame
      tone="obsidian"
      paddingTop={94}
      paddingBottom={72}
      backdrop={
        <SkyWashBackdrop
          src="./plate-sky.webp"
          alt="Coastal urban construction cranes along an eroded riverfront at dusk"
          objectPosition="center bottom"
        />
      }
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 40,
        }}
      >
        <LeadHeading size={58} overPhoto>
          Three forces driving
          <br />
          <GoldSpan>unchecked extraction:</GoldSpan>
        </LeadHeading>

        <ArrowList
          size={36}
          rowGap={32}
          overPhoto
          items={[
            'Rapid coastal urbanization fueling massive concrete demand and land reclamation.',
            'Fragmented river-bed licensing with overlapping rules and weak field enforcement.',
            'Cheap illicit dredging networks stripping waterways at night to undercut legal supply.',
          ]}
        />
      </div>
    </SlideFrame>
  );
}
