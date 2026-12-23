import React from 'react';
import {
  WarmPage,
  EditorialTitle,
  ClosingCta,
  COLORS,
  CANVAS,
  makeMarkerRingPoints,
} from '../primitives';

export const previewCanvas = CANVAS.ratio4x5;

const CHECK_PATTERN = [
  '......#',
  '.....##',
  '....##.',
  '#..##..',
  '####...',
  '.##....',
];

export default function ClosingExample() {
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
            type: 'tileMosaic',
            pattern: CHECK_PATTERN,
            cx: 540,
            cy: 640,
            cellSize: 58,
            tileSize: 48,
            color: COLORS.watercolor.sage,
            seed: 5,
            enterStart: 0.3,
            exitStart: 7.4,
          },
          {
            type: 'markerInk',
            points: makeMarkerRingPoints(540, 1206, 220, 34),
            width: 5,
            color: COLORS.clay,
            seed: 12,
            start: 1.9,
            end: 3.3,
            fadeOutStart: 7.6,
          },
        ],
      }}
    >
      <div style={{ position: 'absolute', left: 72, right: 72, top: 150 }}>
        <EditorialTitle
          lines={['Leave room on the page,', 'let one idea land.']}
          fontSize={68}
          align="center"
        />
      </div>
      <ClosingCta lead="Explore the full design grammar" highlight="warm-explainer" bottom={116} />
    </WarmPage>
  );
}
