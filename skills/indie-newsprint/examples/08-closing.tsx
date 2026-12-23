import React from 'react';
import {
  ACCENTS,
  CANVAS,
  ClosingRuleFooter,
  DoubleRuleMasthead,
  FramedBox,
  GRID,
  NewsprintPage,
  SerifHeadline,
  StructuredList,
} from '../primitives';

export const previewCanvas = CANVAS.ratio3x4;

export default function ClosingSlide() {
  const accent = ACCENTS.marigold;

  return (
    <NewsprintPage width={previewCanvas.width} height={previewCanvas.height} surface="warmStock">
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: `${GRID.topY}px ${GRID.marginX}px ${GRID.bottomY}px`,
        }}
      >
        <DoubleRuleMasthead left="THE CIVIC FOLIO" right="CIVIC PRINCIPLES" boldRight />

        <div style={{ marginTop: 46 }}>
          <FramedBox bg={accent.bg} padding="28px 34px">
            <SerifHeadline size={58} lineHeight={1.08} color={accent.ink}>
              Three rules to keep public commons alive
            </SerifHeadline>
          </FramedBox>
        </div>

        <div style={{ marginTop: 44 }}>
          <StructuredList
            items={[
              {
                index: '01',
                heading: 'Defend zero-cost entry',
                detail:
                  'Keep seats, warmth, power, and quiet open to every neighbor without cards or purchases.',
              },
              {
                index: '02',
                heading: 'Design for acoustic layers',
                detail:
                  'Pair lively ground-floor workshops and children’s rooms with timber-baffled reading halls upstairs.',
              },
              {
                index: '03',
                heading: 'Fund craft alongside books',
                detail:
                  'Stock repair benches, sewing tools, and desks so neighbors practice stewardship together.',
              },
            ]}
          />
        </div>

        <div style={{ marginTop: 'auto' }}>
          <ClosingRuleFooter note="END OF FEATURE" />
        </div>
      </div>
    </NewsprintPage>
  );
}
