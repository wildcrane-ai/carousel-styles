import React from 'react';
import {
  CANVAS,
  ClosingRuleFooter,
  GRID,
  LeadInText,
  NewsprintPage,
  SerifHeadline,
  SingleRuleMasthead,
} from '../primitives';

export const previewCanvas = CANVAS.ratio3x4;

export default function EssayOpenerSlide() {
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
        <SingleRuleMasthead left="THE CIVIC FOLIO" right="THE ARGUMENT" />

        <div style={{ marginTop: 116, maxWidth: 800 }}>
          <LeadInText size={44}>
            Step outside your front door in almost any modern city, and simply sitting indoors
            requires a receipt.
          </LeadInText>
        </div>

        <div style={{ marginTop: 52 }}>
          <SerifHeadline size={96} lineHeight={1.04}>
            The public library is the last room with no price tag—
          </SerifHeadline>
        </div>

        <div style={{ marginTop: 'auto' }}>
          <ClosingRuleFooter />
        </div>
      </div>
    </NewsprintPage>
  );
}
