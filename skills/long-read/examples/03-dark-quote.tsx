import React from 'react';
import {
  PaperPage,
  PullQuote,
  BrandFooter,
  CANVAS,
  GRID,
} from '../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function DarkQuoteExample() {
  return (
    <PaperPage width={1080} height={1350} paper="charcoal" lang="zh">
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: `0 ${GRID.quotePadX}px`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <PullQuote
          lang="zh"
          quote="“衡量一座城市文明程度的，不是它为消费建了多高的地标，而是它愿不愿意把最好的阳光和安静留给不花钱的人。”"
          by="— 城市公共空间观察笔记"
          byAlign="right"
        />
      </div>
      <BrandFooter brand="城市札记" dark lang="zh" bottom={GRID.padBottom4x5} />
    </PaperPage>
  );
}
