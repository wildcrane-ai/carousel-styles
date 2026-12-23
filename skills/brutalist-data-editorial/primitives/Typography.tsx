import React from 'react';
import { FONTS, PALETTES, PaletteKey } from './tokens';

export interface HighlightProps {
  palette: PaletteKey;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function Highlight({ palette, children, style }: HighlightProps) {
  const theme = PALETTES[palette];
  return (
    <span
      style={{
        display: 'inline',
        backgroundColor: 'transparent',
        backgroundImage: `linear-gradient(to bottom, transparent 11%, ${theme.highlightBg} 11%, ${theme.highlightBg} 96%, transparent 96%)`,
        color: theme.highlightInk,
        borderRadius: 0,
        padding: '0 10px',
        boxDecorationBreak: 'clone',
        WebkitBoxDecorationBreak: 'clone',
        ...style,
      }}
    >
      {children}
    </span>
  );
}

export interface DisplayHeadingProps {
  size?: number;
  lineHeight?: number;
  align?: 'left' | 'center';
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function DisplayHeading({
  size = 66,
  lineHeight = 1.26,
  align = 'left',
  children,
  style,
}: DisplayHeadingProps) {
  return (
    <h1
      style={{
        margin: 0,
        fontFamily: FONTS.sans,
        fontSize: size,
        fontWeight: 400,
        lineHeight,
        letterSpacing: '-0.025em',
        textAlign: align,
        ...style,
      }}
    >
      {children}
    </h1>
  );
}

export interface CoverTitleProps {
  kicker?: string;
  title: React.ReactNode;
  subtitle?: string;
}

export function CoverTitle({ kicker, title, subtitle }: CoverTitleProps) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 64,
        right: 64,
        bottom: 84,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        color: '#FFFFFF',
        zIndex: 5,
      }}
    >
      {kicker && (
        <div
          style={{
            fontFamily: FONTS.eyebrow,
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            marginBottom: 18,
            opacity: 0.92,
          }}
        >
          {kicker}
        </div>
      )}
      <h1
        style={{
          margin: 0,
          fontFamily: FONTS.sans,
          fontSize: 72,
          fontWeight: 900,
          lineHeight: 1.04,
          letterSpacing: '-0.025em',
          textTransform: 'uppercase',
          color: '#FFFFFF',
        }}
      >
        {title}
      </h1>
      {subtitle && (
        <div
          style={{
            marginTop: 22,
            fontFamily: FONTS.eyebrow,
            fontSize: 20,
            fontWeight: 500,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            opacity: 0.88,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
}
