import React from 'react';
import { SlideFrame } from '../primitives/SlideFrame';
import { DisplayHeading, Highlight } from '../primitives/Typography';
import { CANVAS, SPACE } from '../primitives/tokens';

export const previewCanvas = { width: CANVAS.width, height: CANVAS.height };

export default function Slide02Statement() {
  return (
    <SlideFrame palette="cobalt" eyebrow="2026 SLEEP & HABITS REPORT">
      <div
        style={{
          position: 'absolute',
          left: SPACE.marginX,
          right: SPACE.marginX,
          bottom: 108,
        }}
      >
        <DisplayHeading
          size={64}
          lineHeight={1.26}
          style={{ letterSpacing: '-0.02em' }}
        >
          After a decade of midnight scrolling, urban adults are ending revenge
          bedtime with a strict{' '}
          <Highlight palette="cobalt">analog curfew.</Highlight>
        </DisplayHeading>
      </div>
    </SlideFrame>
  );
}
