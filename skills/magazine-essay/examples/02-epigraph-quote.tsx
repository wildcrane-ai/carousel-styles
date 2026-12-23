import React from 'react';
import {
  CANVAS,
  DisplayPunch,
  LAYOUT,
  PullQuoteMark,
  PullQuoteText,
  QuoteAttribution,
  SlideFrame,
  Underline,
} from '../primitives';

export const previewCanvas = CANVAS['4:5'];

export default function EpigraphQuoteSlide() {
  return (
    <SlideFrame ratio="4:5" tone="dark">
      <div
        style={{
          width: '100%',
          height: '100%',
          paddingTop: LAYOUT.topAnchor,
          paddingLeft: LAYOUT.railLeft,
          paddingRight: LAYOUT.railRight,
          paddingBottom: LAYOUT.bottomSafe,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <PullQuoteMark width={76} />

        <PullQuoteText style={{ marginTop: 40, maxWidth: 910 }}>
          Lowly, unpurposeful and random as they may appear,{' '}
          <Underline variant="display">sidewalk contacts</Underline> are the
          small change from which a city’s{' '}
          <DisplayPunch>wealth of public life</DisplayPunch> may{'\u00A0'}grow.
        </PullQuoteText>

        <QuoteAttribution
          name="Jane Jacobs"
          source="The Death and Life of Great American Cities (1961)"
          sourceItalic
          style={{ marginTop: LAYOUT.quoteToAttributionGap }}
        />
      </div>
    </SlideFrame>
  );
}
