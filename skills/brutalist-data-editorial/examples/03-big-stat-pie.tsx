import React from 'react';
import { SlideFrame } from '../primitives/SlideFrame';
import { BrutalCard } from '../primitives/BrutalCard';
import { HalftonePiePanel } from '../primitives/DataModules';
import { DisplayHeading, Highlight } from '../primitives/Typography';
import { CANVAS, SPACE } from '../primitives/tokens';

export const previewCanvas = { width: CANVAS.width, height: CANVAS.height };

export default function Slide03BigStatPie() {
  return (
    <SlideFrame palette="ice" eyebrow="2026 SLEEP & HABITS REPORT">
      <div
        style={{
          position: 'absolute',
          top: 124,
          left: SPACE.cardMarginLeft,
          right: SPACE.cardMarginRight,
        }}
      >
        <BrutalCard
          palette="ice"
          padding="36px 40px 36px"
          style={{ height: 792 }}
        >
          <HalftonePiePanel
            palette="ice"
            percentage={71}
            caption="Urban adults who now keep phones outside the bedroom on weeknights"
            source="2026 URBAN SLEEP PANEL · N=4,200"
          />
        </BrutalCard>
      </div>

      <div
        style={{
          position: 'absolute',
          left: SPACE.marginX,
          right: SPACE.marginX,
          bottom: 84,
        }}
      >
        <DisplayHeading size={62} lineHeight={1.26}>
          Reclaiming an extra hour of deep sleep starts by{' '}
          <Highlight palette="ice">charging in the hallway.</Highlight>
        </DisplayHeading>
      </div>
    </SlideFrame>
  );
}
