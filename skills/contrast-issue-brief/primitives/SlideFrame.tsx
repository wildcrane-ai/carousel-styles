import React from 'react';
import { FONTS, LAYOUT, PALETTE, RATIO_3_4, type GroundTone } from './tokens';

export interface SlideFrameProps {
  tone?: GroundTone;
  width?: number;
  height?: number;
  backdrop?: React.ReactNode;
  flush?: boolean;
  paddingTop?: number;
  paddingBottom?: number;
  children: React.ReactNode;
}

export function SlideFrame({
  tone = 'obsidian',
  width = RATIO_3_4.width,
  height = RATIO_3_4.height,
  backdrop,
  flush = false,
  paddingTop = LAYOUT.topPad,
  paddingBottom = LAYOUT.bottomPad,
  children,
}: SlideFrameProps) {
  const bg = tone === 'pureBlack' ? PALETTE.pureBlack : PALETTE.obsidian;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: bg,
        color: PALETTE.inkPrimary,
        fontFamily: FONTS.sans,
        boxSizing: 'border-box',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      }}
    >
      {backdrop && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            overflow: 'hidden',
          }}
        >
          {backdrop}
        </div>
      )}

      <main
        style={{
          position: 'relative',
          zIndex: 5,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          paddingTop: flush ? 0 : paddingTop,
          paddingLeft: flush ? 0 : LAYOUT.marginX,
          paddingRight: flush ? 0 : LAYOUT.marginX,
          paddingBottom: flush ? 0 : paddingBottom,
          boxSizing: 'border-box',
        }}
      >
        {children}
      </main>
    </div>
  );
}
