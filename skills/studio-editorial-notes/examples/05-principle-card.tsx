import React from 'react';
import {
  CANVAS_PRESETS,
  EditorialNote,
  FONTS,
  PALETTE,
  ProgressLabel,
  SlideFrame,
  SlideTitle,
  SPACE,
  TYPE_SCALE,
} from '../primitives';

export const previewCanvas = CANVAS_PRESETS.portrait45;

export default function PrincipleCardSlide() {
  return (
    <SlideFrame
      padding={`134px ${SPACE.marginX}px ${SPACE.marginBottom}px`}
    >
      <ProgressLabel style={{ marginBottom: 34 }}>Principle 2/4</ProgressLabel>

      <SlideTitle size={90} style={{ marginBottom: 52, lineHeight: 1.07 }}>
        Design the trip around
        <br />
        sleep, not speed
      </SlideTitle>

      {/* Commanding 52px @ 600 black practice paragraph */}
      <p
        style={{
          margin: '0 0 46px',
          fontFamily: FONTS.sans,
          ...TYPE_SCALE.body,
          fontSize: 52,
          color: PALETTE.ink,
        }}
      >
        A 75-minute flight rarely takes 75 minutes. Once you add 4:30 AM taxis,
        security queues, and distant terminals, airspeed taxes your entire next day.
      </p>

      {/* Commanding 52px @ 600 vermilion insight paragraph */}
      <EditorialNote
        voice="sans"
        color={PALETTE.vermilion}
        style={{ fontSize: 52, lineHeight: 1.24 }}
      >
        Overnight rail aligns transit with biological rhythm. When movement happens
        inside the hours you already sleep, arriving downtown at 8 AM feels like
        time gained—not endured.
      </EditorialNote>
    </SlideFrame>
  );
}
