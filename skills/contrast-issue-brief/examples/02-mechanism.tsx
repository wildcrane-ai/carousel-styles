import React from 'react';
import {
  BodyParagraph,
  DocumentaryPlate,
  GoldSpan,
  LeadHeading,
  RATIO_3_4,
  SlideFrame,
  ThesisBlock,
} from '../primitives';

export const previewCanvas = RATIO_3_4;

export default function Slide02Mechanism() {
  return (
    <SlideFrame tone="obsidian" paddingTop={104} paddingBottom={90}>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <LeadHeading size={58}>Desert sand is useless for concrete.</LeadHeading>
          <BodyParagraph size={37}>
            Wind polishes desert dunes into smooth, round grains that slip apart instead of locking
            into cement. Cities, glass, and silicon chips depend on sharp, angular sand—carved by
            water over millennia in riverbeds, lakes, and coastlines.
          </BodyParagraph>
        </div>

        <DocumentaryPlate
          src="./plate-field.webp"
          alt="Raw angular river sand stockpiles beside concrete formwork on a wet construction site"
          height={525}
          objectPosition="center 62%"
        />

        <ThesisBlock size={47}>
          <GoldSpan>We mine 50 billion tons annually</GoldSpan>—pulling aggregate from waterways far
          faster than natural erosion can ever replace it.
        </ThesisBlock>
      </div>
    </SlideFrame>
  );
}
