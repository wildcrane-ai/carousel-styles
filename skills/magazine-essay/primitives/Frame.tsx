import React from 'react';
import './fonts.css';
import { AspectRatio, CANVAS, COLORS, SurfaceTone } from './tokens';

export interface SlideFrameProps {
  ratio?: AspectRatio;
  tone?: SurfaceTone;
  backgroundColor?: string;
  grainOpacity?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const SlideFrame: React.FC<SlideFrameProps> = ({
  ratio = '4:5',
  tone = 'paper',
  backgroundColor,
  grainOpacity,
  children,
  style,
}) => {
  const { width, height } = CANVAS[ratio];
  const resolvedBg =
    backgroundColor ??
    (tone === 'dark'
      ? COLORS.obsidian
      : tone === 'color'
        ? COLORS.coverTones.sage
        : COLORS.paper);
  const resolvedInk = tone === 'dark' ? COLORS.inkOnDark : COLORS.inkOnLight;
  const resolvedGrain =
    grainOpacity ?? (tone === 'color' ? 0.055 : tone === 'paper' ? 0.02 : 0);

  return (
    <div
      style={{
        position: 'relative',
        isolation: 'isolate',
        width,
        height,
        overflow: 'hidden',
        backgroundColor: resolvedBg,
        color: resolvedInk,
        boxSizing: 'border-box',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        ...style,
      }}
    >
      <style>{`* { box-sizing: border-box; margin: 0; padding: 0; }`}</style>
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
        }}
      >
        {children}
      </div>
      {resolvedGrain > 0 && (
        <svg
          aria-hidden="true"
          width={width}
          height={height}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            opacity: resolvedGrain,
            pointerEvents: 'none',
            zIndex: 10,
            mixBlendMode: tone === 'dark' ? 'screen' : 'multiply',
          }}
        >
          <filter id="magazine-essay-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves={3}
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#magazine-essay-grain)" />
        </svg>
      )}
    </div>
  );
};
