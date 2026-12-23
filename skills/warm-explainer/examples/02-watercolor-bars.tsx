import React from 'react';
import {
  WarmPage,
  KickerHeader,
  EditorialFooter,
  COLORS,
  CANVAS,
} from '../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function WatercolorBarsExample() {
  return (
    <WarmPage
      width={1080}
      height={1350}
      ruled
      loop={9}
      stillAt={5.0}
      scene={{
        layers: [
          {
            type: 'watercolorBars',
            x: 72,
            y: 410,
            maxWidth: 680,
            barHeight: 54,
            rowStep: 170,
            maxValue: 100,
            items: [
              { label: 'Passive scrolling', value: 18, valueLabel: '18%', color: COLORS.watercolor.stone },
              { label: 'Short coffee break', value: 44, valueLabel: '44%', color: COLORS.watercolor.sky },
              { label: '15-min outdoor walk', value: 82, valueLabel: '82%', color: COLORS.watercolor.sage, focus: true },
              { label: 'Quiet eyes-closed rest', value: 58, valueLabel: '58%', color: COLORS.watercolor.lavender },
            ],
          },
        ],
      }}
    >
      <KickerHeader
        kicker="RECOVERY RATIO"
        statement="Low-stimulation movement restores attention faster than passive screen breaks."
      />
      <EditorialFooter text="Illustrative proportional comparison on 45px ruled warm paper." />
    </WarmPage>
  );
}
