import React from 'react';
import {
  AtmosphericBackdrop,
  BodyParagraph,
  GoldSpan,
  LeadHeading,
  RATIO_3_4,
  SlideFrame,
  ThesisBlock,
} from '../primitives';

export const previewCanvas = RATIO_3_4;

export default function Slide05Fallout() {
  return (
    <SlideFrame
      tone="obsidian"
      paddingTop={156}
      paddingBottom={148}
      backdrop={
        <AtmosphericBackdrop
          src="./plate-cover.webp"
          alt="Monochrome backdrop of river sand dredging and eroded banks"
          objectPosition="center center"
        />
      }
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <LeadHeading size={60} overPhoto>
          Strip the riverbed, and the <GoldSpan>entire delta unravels.</GoldSpan>
        </LeadHeading>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          <BodyParagraph size={38} overPhoto>
            Intensive dredging drops riverbeds by meters—scouring out bridge piers, collapsing
            unstable banks, and starving downstream river deltas of the silt that keeps coastal
            cities above rising seas.
          </BodyParagraph>

          <BodyParagraph size={38} overPhoto>
            As sunken channels draw ocean tides miles inland, saltwater contaminates coastal
            farmland and freshwater wells while sediment plumes wipe out local fisheries.
          </BodyParagraph>
        </div>

        <ThesisBlock size={48} overPhoto>
          <GoldSpan>Cheap sand today</GoldSpan> leaves behind a staggering bill in sinking bridges,
          eroding deltas, and ruined farmland.
        </ThesisBlock>
      </div>
    </SlideFrame>
  );
}
