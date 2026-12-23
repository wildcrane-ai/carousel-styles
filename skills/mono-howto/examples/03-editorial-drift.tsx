import React from 'react';
import {
  BodyText,
  BracketBar,
  MediaPlate,
  MonoCanvas,
  SafeStage,
  SectionTitle,
  SplitColumns,
  TopIndex,
} from '../primitives';

export const previewCanvas = { width: 1080, height: 1350 };

export default function ExampleEditorialDrift() {
  return (
    <MonoCanvas theme="dark" aspect="4:5" loopSeconds={8} stillSeconds={4.0}>
      <TopIndex>03</TopIndex>
      <SafeStage top={206} bottom={200} gap={48} justify="center">
        <SplitColumns
          theme="dark"
          gap={40}
          left={
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28, justifyContent: 'center', height: '100%' }}>
              <SectionTitle align="left" underlined size={56}>
                Let stills breathe
              </SectionTitle>
              <BodyText theme="dark" muted align="left" size={38}>
                A subtle 8 s drift adds quiet depth to any monochrome frame without distracting from the copy.
              </BodyText>
            </div>
          }
          right={
            <MediaPlate
              width="100%"
              height={620}
              drift
              driftSeconds={8}
              placeholderLabel="Editorial still photo with 8 s sinusoidal drift"
            />
          }
        />
      </SafeStage>
      <BracketBar label="Swipe" bottom={98} />
    </MonoCanvas>
  );
}
