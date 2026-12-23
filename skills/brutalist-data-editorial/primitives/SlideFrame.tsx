import React from 'react';
import { CANVAS, FONTS, FONT_STYLESHEET, PALETTES, PaletteKey, SPACE } from './tokens';

export interface SlideFrameProps {
  palette: PaletteKey;
  eyebrow?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function SlideFrame({ palette, eyebrow, children, style }: SlideFrameProps) {
  const theme = PALETTES[palette];

  return (
    <div
      style={{
        position: 'relative',
        width: CANVAS.width,
        height: CANVAS.height,
        overflow: 'hidden',
        backgroundColor: theme.bg,
        color: theme.ink,
        fontFamily: FONTS.sans,
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        ...style,
      }}
    >
      <style>{FONT_STYLESHEET}</style>
      {eyebrow && (
        <div
          style={{
            position: 'absolute',
            top: SPACE.eyebrowTop,
            left: SPACE.marginX,
            fontFamily: FONTS.eyebrow,
            fontSize: 24,
            fontWeight: 500,
            letterSpacing: '0.11em',
            textTransform: 'uppercase',
            lineHeight: 1.1,
            color: theme.ink,
            zIndex: 10,
          }}
        >
          {eyebrow}
        </div>
      )}
      {children}
    </div>
  );
}
