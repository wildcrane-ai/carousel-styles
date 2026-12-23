import React from 'react';
import { SlideFrame } from '../primitives/SlideFrame';
import { BrutalCard } from '../primitives/BrutalCard';
import { ChecklistPanel } from '../primitives/DataModules';
import { DisplayHeading, Highlight } from '../primitives/Typography';
import { CANVAS, SPACE } from '../primitives/tokens';

export const previewCanvas = { width: CANVAS.width, height: CANVAS.height };

export default function Slide05Checklist() {
  return (
    <SlideFrame palette="ice" eyebrow="2026 SLEEP & HABITS REPORT">
      <div
        style={{
          position: 'absolute',
          top: 280,
          left: SPACE.marginX,
          right: SPACE.marginX,
        }}
      >
        <DisplayHeading size={66} lineHeight={1.26}>
          Four small swaps behind
          <br />
          the <Highlight palette="ice">10 p.m. analog reset</Highlight>
        </DisplayHeading>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 506,
          left: SPACE.cardMarginLeft,
          right: SPACE.cardMarginRight,
        }}
      >
        <BrutalCard palette="ice" padding="32px 48px">
          <ChecklistPanel
            items={[
              'Charge phones outside the bedroom',
              'Use a real analog alarm clock',
              'Switch to one warm bedside lamp',
              'Keep a paperback by the bed',
            ]}
          />
        </BrutalCard>
      </div>
    </SlideFrame>
  );
}
