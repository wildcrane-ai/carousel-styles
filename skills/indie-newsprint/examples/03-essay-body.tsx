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

export default function EssayBodySlide() {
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
        <SingleRuleMasthead left="THE CIVIC FOLIO" right="ESSAY · 01" />

        <div style={{ marginTop: 68 }}>
          <SerifHeadline size={74} lineHeight={1.06}>
            Cities need <em style={{ fontStyle: 'italic' }}>unpaid shelter</em>, not{' '}
            <em style={{ fontStyle: 'italic' }}>faster errands</em>
          </SerifHeadline>
        </div>

        <div style={{ marginTop: 58 }}>
          <ProseBlock
            size={40}
            gap={36}
            paragraphs={[
              'Sociologist Ray Oldenburg called them “third places”: informal civic rooms between home and work where neighbors cross paths without an agenda or a cover charge.',
              <>
                Today, cafés quietly clock your stay by the cup, and plazas empty in rain or heat.{' '}
                <strong style={{ fontWeight: 600 }}>Only the branch library</strong> welcomes a
                student, a retiree, and a job-seeker on equal footing.
              </>,
              'That daily mix does quiet civic work. Sharing a warm table with strangers softens urban isolation long before anyone speaks a word.',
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
