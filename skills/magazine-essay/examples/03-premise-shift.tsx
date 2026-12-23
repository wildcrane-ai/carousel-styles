import React from 'react';
import {
  CANVAS,
  DisplayLead,
  DisplayPunch,
  LAYOUT,
  Prose,
  SlideFrame,
  Underline,
} from '../primitives';

export const previewCanvas = CANVAS['4:5'];

export default function PremiseShiftSlide() {
  return (
    <SlideFrame ratio="4:5" tone="paper">
      <div
        style={{
          width: '100%',
          height: '100%',
          paddingTop: 136,
          paddingLeft: LAYOUT.railLeft,
          paddingRight: LAYOUT.railRight,
        }}
      >
        <Prose maxWidth={900}>
          For five thousand years, from Pompeii to Kyoto,{' '}
          <Underline>
            every street width was calibrated to the human stride and the carry
            of an unamplified voice.
          </Underline>{' '}
          Even grand avenues bent around fountains and shade.
        </Prose>

        <DisplayLead style={{ marginTop: LAYOUT.proseToDisplayGap, maxWidth: 910 }}>
          What happens to civic memory when streets become{' '}
          <DisplayPunch style={{ whiteSpace: 'nowrap' }}>
            single-purpose chutes?
          </DisplayPunch>
        </DisplayLead>
      </div>
    </SlideFrame>
  );
}
