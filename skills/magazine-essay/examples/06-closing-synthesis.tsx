import React from 'react';
import {
  CANVAS,
  DisplayLead,
  DisplayPunch,
  InlineBold,
  LAYOUT,
  Prose,
  SlideFrame,
  Underline,
} from '../primitives';

export const previewCanvas = CANVAS['4:5'];

export default function ClosingSynthesisSlide() {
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
        <Prose maxWidth={905}>
          <Underline>
            Ancient builders never shaped a city to impress from an aerial map.
          </Underline>{' '}
          Every corner, threshold, and shaded stoop was proportioned to{' '}
          <InlineBold>the measure of an unhurried walk</InlineBold>—because
          civic trust is built at eye level.
        </Prose>

        <DisplayLead style={{ marginTop: LAYOUT.proseToDisplayGap, maxWidth: 900 }}>
          To reclaim the city is not to retreat into nostalgia, but to rebuild
          streets{' '}
          <DisplayPunch>
            worth{'\u00A0'}lingering{'\u00A0'}in.
          </DisplayPunch>
        </DisplayLead>
      </div>
    </SlideFrame>
  );
}
