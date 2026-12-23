import React from 'react';
import { COLORS, MOTION } from './tokens';

export interface CursorTarget {
  /** Cursor tip X in pixels relative to the parent positioned container. */
  x: number;
  /** Cursor tip Y in pixels relative to the parent positioned container. */
  y: number;
}

export interface HighlightRect {
  x: number;
  y: number;
  width: number;
  height: number;
  radius?: number;
}

/**
 * Synced translucent #DD4F1E highlight box (4 s seamless loop by default).
 * Composable over any row, matrix cell, checklist item, timeline milestone, or UI capture.
 */
export function FocusHighlight({
  x,
  y,
  width,
  height,
  radius = 8,
  loopSeconds = MOTION.focusLoopSeconds,
}: HighlightRect & { loopSeconds?: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        borderRadius: radius,
        background: COLORS.signalTint,
        boxShadow: `inset 0 0 0 2px ${COLORS.signalBorder}`,
        pointerEvents: 'none',
        animation: `mono-focus-highlight ${loopSeconds}s ease-in-out infinite`,
      }}
    />
  );
}

/**
 * Seamless cursor glide + #DD4F1E press ripple (4 s loop by default).
 * Place inside any `position: relative` container to draw attention to a single focal choice or beat.
 */
export function FocusPointer({
  x,
  y,
  loopSeconds = MOTION.focusLoopSeconds,
}: CursorTarget & { loopSeconds?: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        pointerEvents: 'none',
        zIndex: 10,
        animation: `mono-cursor-path ${loopSeconds}s cubic-bezier(0.45, 0.05, 0.25, 1) infinite`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: -30,
          top: -30,
          width: 60,
          height: 60,
          borderRadius: 30,
          background: COLORS.signal,
          animation: `mono-press-ripple ${loopSeconds}s ease-out infinite`,
        }}
      />
      <svg
        width="40"
        height="52"
        viewBox="0 0 17 22"
        style={{
          position: 'relative',
          display: 'block',
          filter: 'drop-shadow(0 3px 6px rgba(0, 0, 0, 0.28))',
        }}
      >
        <path
          d="M1 1 L1 17 L5 13 L8 20 L11 19 L8 12 L14 12 Z"
          fill="#111111"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/** Convenience wrapper pairing arbitrary slide content with an optional synced highlight + focus cursor. */
export function FocusStage({
  tap,
  highlight,
  loopSeconds = MOTION.focusLoopSeconds,
  children,
  style,
}: {
  tap?: CursorTarget;
  highlight?: HighlightRect;
  loopSeconds?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}) {
  return (
    <div style={{ position: 'relative', ...style }}>
      {children}
      {highlight && <FocusHighlight {...highlight} loopSeconds={loopSeconds} />}
      {tap && <FocusPointer {...tap} loopSeconds={loopSeconds} />}
    </div>
  );
}
