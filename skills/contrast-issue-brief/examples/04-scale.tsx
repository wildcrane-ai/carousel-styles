import React from 'react';
import {
  BodyParagraph,
  GoldSpan,
  LeadHeading,
  PrecisionBarLedger,
  RATIO_3_4,
  SlideFrame,
} from '../primitives';

export const previewCanvas = RATIO_3_4;

export default function Slide04Scale() {
  return (
    <SlideFrame tone="pureBlack" paddingTop={114} paddingBottom={104}>
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 32,
          }}
        >
          <BodyParagraph size={36} align="center" style={{ maxWidth: 880 }}>
            After water, sand and gravel are the{' '}
            <GoldSpan>most extracted solid resource</GoldSpan> on Earth—yet almost no global
            framework tracks total output.
          </BodyParagraph>

          <LeadHeading size={56} align="center" style={{ maxWidth: 920 }}>
            Global extraction hits <GoldSpan>50 billion tons</GoldSpan> a year—over triple all
            fossil fuels.
          </LeadHeading>
        </div>

        <PrecisionBarLedger
          items={[
            {
              label: 'Sand & gravel extracted annually',
              valueLabel: '50B tons',
              percent: 100,
              highlight: true,
              note: '80%+ flows directly into concrete, mortar, and asphalt',
            },
            {
              label: 'Natural river replenishment rate',
              valueLabel: '17–25B tons',
              percent: 42,
              note: 'Extraction outpaces natural river renewal by 2–3×',
            },
            {
              label: 'Global fossil fuels extracted',
              valueLabel: '~15B tons',
              percent: 30,
              note: 'Coal, crude oil, and natural gas combined each year',
            },
          ]}
        />

        <BodyParagraph
          size={34}
          align="center"
          style={{ maxWidth: 880, marginLeft: 'auto', marginRight: 'auto' }}
        >
          More than 80% of mined sand is locked permanently into urban concrete and asphalt—never
          returning to rivers.
        </BodyParagraph>
      </div>
    </SlideFrame>
  );
}
