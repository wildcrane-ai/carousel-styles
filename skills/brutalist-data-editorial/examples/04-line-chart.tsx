import React from 'react';
import { SlideFrame } from '../primitives/SlideFrame';
import { BrutalCard } from '../primitives/BrutalCard';
import { LineChartPanel } from '../primitives/DataModules';
import { DisplayHeading, Highlight } from '../primitives/Typography';
import { CANVAS, SPACE } from '../primitives/tokens';

export const previewCanvas = { width: CANVAS.width, height: CANVAS.height };

export default function Slide04LineChart() {
  return (
    <SlideFrame palette="cobalt" eyebrow="2026 SLEEP & HABITS REPORT">
      <div
        style={{
          position: 'absolute',
          top: 170,
          left: SPACE.marginX,
          right: SPACE.marginX,
        }}
      >
        <DisplayHeading size={64} lineHeight={1.26}>
          Offline evening rituals surged
          <br />
          as <Highlight palette="cobalt">late-night scrolling</Highlight> fell
        </DisplayHeading>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 424,
          left: SPACE.cardMarginLeft,
          right: SPACE.cardMarginRight,
        }}
      >
        <BrutalCard
          palette="cobalt"
          shadowPreset="heavy"
          padding="36px 44px 30px"
        >
          <LineChartPanel
            title="Weeknight evening habit adoption"
            subtitle="Indexed change vs. 2024 baseline (2021–2026)"
            xLabels={['2021', '2022', '2023', '2024', '2025', '2026']}
            yTicks={[-50, 0, 50, 100, 150, 200, 250, 300]}
            yFormat={(v) => (v > 0 ? `+${v}%` : `${v}%`)}
            yAxisLabel="% vs. 2024"
            baselineValue={0}
            series={[
              {
                label: 'Analog alarm clocks',
                color: '#2D6CDF',
                values: [-42, -30, -18, 0, 138, 285],
                endLabel: '+285%',
              },
              {
                label: 'Print book clubs',
                color: '#9B6CF6',
                values: [-28, -20, -11, 0, 88, 192],
                endLabel: '+192%',
              },
              {
                label: 'Evening walks',
                color: '#22A06B',
                values: [-14, -9, -5, 0, 40, 84],
                endLabel: '+84%',
              },
              {
                label: 'Late-night scrolling',
                color: '#F25C6E',
                values: [22, 18, 9, 0, -19, -38],
                endLabel: '-38%',
              },
            ]}
            source="Source: Urban Sleep & Habits Panel (2021–2026), weekday routines across 14 metro areas."
          />
        </BrutalCard>
      </div>
    </SlideFrame>
  );
}
