import React from 'react';
import {
  BracketBar,
  FocusStage,
  HairlineRow,
  MonoCanvas,
  SafeStage,
  SectionTitle,
  TopIndex,
} from '../primitives';

export const previewCanvas = { width: 1080, height: 1350 };

const TIERS = [
  { code: 'A', title: 'Minimal baseline', detail: 'Lowest setup cost, fastest verification', metric: '20%' },
  { code: 'B', title: 'Balanced default', detail: 'Highest leverage per hour with steady results', metric: '65%' },
  { code: 'C', title: 'Custom build', detail: 'Maximum control, longest iteration cycle', metric: '15%' },
];

export default function ExampleRatioFocus() {
  return (
    <MonoCanvas theme="light" aspect="4:5" loopSeconds={4} stillSeconds={2.0}>
      <TopIndex>02</TopIndex>
      <SafeStage top={198} bottom={204} gap={52} justify="center">
        <SectionTitle align="left" underlined size={66}>
          Pick the balanced tier first
        </SectionTitle>
        <FocusStage highlight={{ x: -16, y: 122, width: 992, height: 118, radius: 6 }} loopSeconds={4}>
          <div>
            {TIERS.map((item, idx) => (
              <HairlineRow
                key={item.code}
                theme="light"
                leading={item.code}
                title={item.title}
                detail={item.detail}
                trailing={item.metric}
                strongRule={idx === 0}
                borderTop
                paddingY={24}
              />
            ))}
          </div>
        </FocusStage>
      </SafeStage>
      <BracketBar label="Swipe" bottom={98} />
    </MonoCanvas>
  );
}
