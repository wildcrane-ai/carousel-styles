import React from 'react';
import {
  CANVAS,
  COLORS,
  InlineBold,
  LAYOUT,
  Prose,
  SlideFrame,
  SplitBand,
} from '../primitives';

const darkCorridor = './assets/dark-corridor.webp';

export const previewCanvas = CANVAS['4:5'];

export default function DarkSplitSlide() {
  return (
    <SlideFrame ratio="4:5" tone="paper">
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            height: 648,
            backgroundColor: COLORS.paper,
            paddingTop: 128,
            paddingLeft: LAYOUT.railLeft,
            paddingRight: LAYOUT.railRight,
            paddingBottom: 48,
          }}
        >
          <Prose maxWidth={910}>
            When asphalt widens for speed, the street loses its acoustic
            intimacy. Conversation retreats indoors, doorways turn defensive,
            and <InlineBold>the slow friction of accidental encounter</InlineBold>{' '}
            vanishes—leaving a corridor engineered for throughput rather than
            presence.
          </Prose>
        </div>

        <SplitBand
          src={darkCorridor}
          alt="Grainy nocturnal monochrome stone arcade with a solitary walking silhouette"
          height={702}
          backgroundColor={COLORS.darkPlate}
          objectPosition="center center"
        />
      </div>
    </SlideFrame>
  );
}
