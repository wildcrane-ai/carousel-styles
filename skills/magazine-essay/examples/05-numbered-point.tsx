import React from 'react';
import {
  CANVAS,
  InlineBold,
  LAYOUT,
  NumberedHeading,
  Prose,
  SlideFrame,
  VignettePlate,
} from '../primitives';

const streetVignette = './assets/street-vignette.webp';

export const previewCanvas = CANVAS['4:5'];

export default function NumberedPointSlide() {
  return (
    <SlideFrame ratio="4:5" tone="paper">
      <div
        style={{
          width: '100%',
          height: '100%',
          paddingTop: 128,
          paddingLeft: LAYOUT.railLeft,
          paddingRight: LAYOUT.railRight,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div>
          <NumberedHeading index={1} title="Street Acoustics" />

          <Prose
            maxWidth={900}
            style={{ marginTop: LAYOUT.headingToProseGap }}
          >
            Narrow stone lanes acted as open-air chambers. Footsteps, market
            calls, and rain on cobbles echoed within{' '}
            <InlineBold>human vocal range</InlineBold>, turning strangers into
            familiar neighbors before a word was spoken.
          </Prose>
        </div>

        <VignettePlate
          src={streetVignette}
          alt="Vintage copperplate engraving collage of an arched stone piazza doorway"
          width={1260}
          maxWidth={1260}
          maxHeight={945}
          align="center"
          blendMultiply
          brightenPaper
          style={{
            width: 1260,
            marginLeft: -170,
            marginTop: -84,
          }}
        />
      </div>
    </SlideFrame>
  );
}
