import React from 'react';
import './fonts.css';
import { CANVAS_SIZE, FONT_FAMILY, INK, PAPER, type RatioKey } from './tokens';

export interface CanvasProps {
  ratio?: RatioKey;
  background?: string;
  ink?: string;
  cjk?: boolean;
  children: React.ReactNode;
}

export const Canvas: React.FC<CanvasProps> = ({
  ratio = '4:5',
  background = PAPER.parchment,
  ink = INK.primary,
  cjk = false,
  children,
}) => {
  const { width, height } = CANVAS_SIZE[ratio];

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: background,
        color: ink,
        fontFamily: cjk ? FONT_FAMILY.cjk : FONT_FAMILY.essay,
        overflow: 'hidden',
        boxSizing: 'border-box',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {children}
    </div>
  );
};
