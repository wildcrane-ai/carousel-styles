import React from 'react';
import {
  CANVAS,
  ClosingRuleFooter,
  GRID,
  NewsprintPage,
  ProseBlock,
  SerifHeadline,
  SingleRuleMasthead,
} from '../primitives';

export const previewCanvas = CANVAS.ratio3x4;

export default function EssayNuanceSlide() {
  return (
    <NewsprintPage width={previewCanvas.width} height={previewCanvas.height} surface="newsprint">
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: `${GRID.topY}px ${GRID.marginX}px ${GRID.bottomY}px`,
        }}
      >
        <SingleRuleMasthead left="THE CIVIC FOLIO" right="ESSAY · 02" />

        <div style={{ marginTop: 68 }}>
          <SerifHeadline size={74} lineHeight={1.06}>
            Great libraries choreograph <em style={{ fontStyle: 'italic' }}>shared quiet</em>, not{' '}
            <em style={{ fontStyle: 'italic' }}>strict silence</em>
          </SerifHeadline>
        </div>

        <div style={{ marginTop: 58 }}>
          <ProseBlock
            size={40}
            gap={36}
            paragraphs={[
              'A thriving neighborhood branch is rarely hushed from wall to wall. Toddlers sing near the front doors, teens trade notes by the windows, and elders read the morning papers.',
              <>
                Thoughtful <strong style={{ fontWeight: 600 }}>acoustic zoning</strong> lets those
                worlds coexist. Entry lobbies absorb greetings and chatter, while timber baffles and
                deep stacks soften upper galleries into calm.
              </>,
              'Instead of policing neighbors with stern signs, good floor plans guide everyone gently from sociable buzz to deep focus.',
            ]}
          />
        </div>

        <div style={{ marginTop: 'auto' }}>
          <ClosingRuleFooter />
        </div>
      </div>
    </NewsprintPage>
  );
}
