import React from 'react';
import {
  WarmPage,
  BigSerifTitle,
  Byline,
  StagePill,
  COLORS,
  CANVAS,
  makeMarkerUnderlinePoints,
} from '../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function CoverExample() {
  return (
    <WarmPage
      width={1080}
      height={1350}
      loop={8}
      stillAt={4.0}
      scene={{
        layers: [
          {
            type: 'markerInk',
            points: makeMarkerUnderlinePoints(310, 770, 812, -8),
            width: 6,
            color: COLORS.clay,
            seed: 4,
            start: 0.5,
            end: 1.8,
            fadeOutStart: 7.2,
          },
          {
            type: 'markerInk',
            points: [
              [285, 870],
              [220, 955],
              [205, 1060],
              [245, 1148],
              [312, 1192],
            ],
            width: 5.5,
            color: COLORS.ink,
            seed: 9,
            start: 1.5,
            end: 3.0,
            fadeOutStart: 7.2,
            arrowSize: 34,
          },
        ],
      }}
    >
      <StagePill label="EDITORIAL EXPLAINER" swatch={COLORS.clay} left={72} top={84} />
      <BigSerifTitle
        lines={['Why Small', 'Margins', 'Hold Everything']}
        top={310}
        fontSize={138}
        letterSpacing={-3}
        lineHeight={1.08}
      />
      <Byline
        lead="A quiet guide to visual restraint"
        sub="Five principles on warm paper"
        left={348}
        top={1156}
      />
    </WarmPage>
  );
}
