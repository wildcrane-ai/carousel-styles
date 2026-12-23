import React from 'react';
import './mono-howto.css';
import { CANVAS, COLORS, FONT, LAYOUT, TYPE_SCALE, type AspectPreset, type Polarity } from './tokens';
import { Underline } from './Typography';

const INLINE_MOTION_STYLES = `
@keyframes mono-cursor-path {
  0%, 8% { transform: translate(280px, 210px); opacity: 0; }
  14% { opacity: 1; }
  42%, 70% { transform: translate(0px, 0px); opacity: 1; }
  92% { opacity: 1; }
  98%, 100% { transform: translate(280px, 210px); opacity: 0; }
}
@keyframes mono-press-ripple {
  0%, 43% { opacity: 0; transform: scale(0.2); }
  45% { opacity: 0.55; transform: scale(0.32); }
  64%, 100% { opacity: 0; transform: scale(1.65); }
}
@keyframes mono-focus-highlight {
  0%, 44% { opacity: 0; }
  49%, 84% { opacity: 1; }
  96%, 100% { opacity: 0; }
}
@keyframes mono-slow-drift {
  0% { transform: scale(1) translate(0px, 0px); }
  50% { transform: scale(1.07) translate(-14px, 6px); }
  100% { transform: scale(1) translate(0px, 0px); }
}
`;

export interface MonoCanvasProps {
  theme?: Polarity;
  aspect?: AspectPreset;
  /** Seamless loop duration in seconds (0 or omitted for static slides). */
  loopSeconds?: number;
  /** Preferred still-frame timestamp in seconds for animated slides. */
  stillSeconds?: number;
  children: React.ReactNode;
}

export function MonoCanvas({
  theme = 'dark',
  aspect = '4:5',
  loopSeconds = 0,
  stillSeconds,
  children,
}: MonoCanvasProps) {
  const { width, height } = CANVAS[aspect];
  const bg = theme === 'dark' ? COLORS.black : COLORS.white;
  const fg = theme === 'dark' ? COLORS.white : COLORS.black;

  return (
    <div
      data-mono-page="true"
      data-mono-loop={loopSeconds > 0 ? String(loopSeconds) : undefined}
      data-mono-still={stillSeconds !== undefined ? String(stillSeconds) : undefined}
      style={{
        position: 'relative',
        width,
        height,
        overflow: 'hidden',
        background: bg,
        color: fg,
        fontFamily: FONT.family,
        fontWeight: FONT.weight,
        letterSpacing: FONT.letterSpacing,
        lineHeight: FONT.lineHeight,
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        boxSizing: 'border-box',
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: INLINE_MOTION_STYLES }} />
      {children}
    </div>
  );
}

/** Padded interior container reserving top index and bottom bracket-bar zones for flexible flow compositions. */
export function SafeStage({
  top = 188,
  bottom = 200,
  paddingX = LAYOUT.marginX,
  justify = 'center',
  align = 'stretch',
  gap = 40,
  children,
  style,
}: {
  top?: number;
  bottom?: number;
  paddingX?: number;
  justify?: React.CSSProperties['justifyContent'];
  align?: React.CSSProperties['alignItems'];
  gap?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: paddingX,
        right: paddingX,
        top,
        bottom,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: justify,
        alignItems: align,
        gap,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function PhotoScrim({
  position = 'bottom',
  strength = 0.44,
  height = 600,
}: {
  position?: 'top' | 'bottom';
  strength?: number;
  height?: number;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        [position]: 0,
        height,
        background: `linear-gradient(${position === 'top' ? 180 : 0}deg, rgba(0, 0, 0, ${strength}), rgba(0, 0, 0, 0))`,
        pointerEvents: 'none',
      }}
    />
  );
}

export function TopIndex({
  children,
  top = LAYOUT.topAnchor,
  underlined = false,
  color,
  size = TYPE_SCALE.standard,
}: {
  children: React.ReactNode;
  top?: number;
  underlined?: boolean;
  color?: string;
  size?: number;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: LAYOUT.marginX,
        width: LAYOUT.contentWidth,
        top,
        textAlign: 'center',
        fontSize: size,
        lineHeight: 1.1,
        color,
      }}
    >
      {underlined ? <Underline>{children}</Underline> : children}
    </div>
  );
}

export function BracketBar({
  label = 'Swipe',
  color,
  bottom = LAYOUT.footerBottom,
  minWidth = 420,
  fullWidth = false,
  size = TYPE_SCALE.standard,
}: {
  label?: string;
  color?: string;
  bottom?: number;
  minWidth?: number;
  fullWidth?: boolean;
  size?: number;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: fullWidth ? 44 : 0,
        right: fullWidth ? 44 : 0,
        bottom,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: fullWidth ? 24 : 84,
          width: fullWidth ? '100%' : 'auto',
          minWidth: fullWidth ? undefined : minWidth,
          maxWidth: fullWidth ? undefined : LAYOUT.contentWidth,
          fontSize: size,
          lineHeight: 1.1,
          whiteSpace: 'nowrap',
          color,
        }}
      >
        <span>(</span>
        <span>{label}</span>
        <span>)</span>
      </div>
    </div>
  );
}

export function Footnote({
  children,
  bottom = 40,
  theme = 'light',
  color,
}: {
  children: React.ReactNode;
  bottom?: number;
  theme?: Polarity;
  color?: string;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: LAYOUT.marginX,
        width: LAYOUT.contentWidth,
        bottom,
        textAlign: 'center',
        fontSize: TYPE_SCALE.footnote,
        letterSpacing: '0em',
        lineHeight: 1.3,
        color: color ?? (theme === 'light' ? COLORS.footnoteOnLight : COLORS.footnoteOnDark),
      }}
    >
      {children}
    </div>
  );
}
