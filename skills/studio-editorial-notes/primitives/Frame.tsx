import React from 'react';
import { CANVAS_PRESETS, FONTS, PALETTE } from './tokens';
import { FONT_FACE_CSS } from './fontFaces';

export interface SlideFrameProps {
  width?: number;
  height?: number;
  background?: string;
  padding?: string | number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function SlideFrame({
  width = CANVAS_PRESETS.portrait45.width,
  height = CANVAS_PRESETS.portrait45.height,
  background = PALETTE.canvas,
  padding = 0,
  style,
  children,
}: SlideFrameProps) {
  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        background,
        color: PALETTE.ink,
        fontFamily: FONTS.sans,
        overflow: 'hidden',
        padding,
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        ...style,
      }}
    >
      <style>{FONT_FACE_CSS}</style>
      {children}
    </div>
  );
}

export interface SplitCanvasProps {
  width?: number;
  height?: number;
  topRatio?: number;
  top: React.ReactNode;
  bottom: React.ReactNode;
}

export function SplitCanvas({
  width = CANVAS_PRESETS.portrait45.width,
  height = CANVAS_PRESETS.portrait45.height,
  topRatio = 0.5,
  top,
  bottom,
}: SplitCanvasProps) {
  const topH = Math.round(height * topRatio);
  const bottomH = height - topH;

  return (
    <SlideFrame width={width} height={height} background={PALETTE.canvas}>
      <div
        style={{
          height: topH,
          width: '100%',
          background: PALETTE.splitMuted,
          borderBottom: `1.5px solid ${PALETTE.dividerCool}`,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {top}
      </div>
      <div
        style={{
          height: bottomH,
          width: '100%',
          background: PALETTE.canvas,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {bottom}
      </div>
    </SlideFrame>
  );
}
