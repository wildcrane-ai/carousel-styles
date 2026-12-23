import React from 'react';
import { COLORS, FONTS, GRID } from './tokens';

export function BigSerifTitle({
  lines,
  top = 330,
  fontSize = 144,
  letterSpacing = 2,
  lineHeight = 1.1,
  align = 'center',
  insetX = 48,
}: {
  lines: string[];
  top?: number;
  fontSize?: number;
  letterSpacing?: number;
  lineHeight?: number;
  align?: 'center' | 'left';
  insetX?: number;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: insetX,
        right: insetX,
        top,
        textAlign: align,
        fontFamily: FONTS.serif,
        fontSize,
        fontWeight: 400,
        lineHeight,
        letterSpacing,
        color: COLORS.ink,
      }}
    >
      {lines.map((line, i) => (
        <div key={i}>{line}</div>
      ))}
    </div>
  );
}

export function EditorialTitle({
  lines,
  fontSize = 72,
  lineHeight = 1.16,
  letterSpacing = 0,
  align = 'left',
}: {
  lines: string[];
  fontSize?: number;
  lineHeight?: number;
  letterSpacing?: number;
  align?: 'left' | 'center';
}) {
  return (
    <div
      style={{
        fontFamily: FONTS.serif,
        fontSize,
        fontWeight: 400,
        lineHeight,
        letterSpacing,
        textAlign: align,
        color: COLORS.ink,
      }}
    >
      {lines.map((line, i) => (
        <div key={i}>{line}</div>
      ))}
    </div>
  );
}

export function KickerHeader({
  kicker,
  statement,
  top = GRID.topPad,
  left = GRID.marginX,
  right = 96,
  statementSize = 38,
}: {
  kicker: string;
  statement: string;
  top?: number;
  left?: number;
  right?: number;
  statementSize?: number;
}) {
  return (
    <div style={{ position: 'absolute', left, right, top }}>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 2.5,
          textTransform: 'uppercase',
          color: COLORS.ink,
        }}
      >
        {kicker}
      </div>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: statementSize,
          fontWeight: 400,
          lineHeight: 1.4,
          marginTop: 14,
          color: COLORS.ink,
        }}
      >
        {statement}
      </div>
    </div>
  );
}

export function Byline({
  lead,
  sub,
  left = 340,
  right = 72,
  top = 1168,
}: {
  lead: string;
  sub: string;
  left?: number;
  right?: number;
  top?: number;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left,
        right,
        top,
        fontFamily: FONTS.sans,
        fontSize: 34,
        lineHeight: 1.42,
        color: COLORS.ink,
      }}
    >
      <div style={{ fontWeight: 700 }}>{lead}</div>
      <div style={{ color: COLORS.muted }}>{sub}</div>
    </div>
  );
}

export function WatercolorLegend({
  items,
  left = GRID.marginX,
  bottom = GRID.bottomPad,
}: {
  items: Array<{ label: string; color: string }>;
  left?: number;
  bottom?: number;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left,
        bottom,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 36,
        fontFamily: FONTS.sans,
        fontSize: 21,
        color: COLORS.muted,
      }}
    >
      {items.map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 18,
              height: 18,
              background: item.color,
              opacity: 0.82,
              display: 'inline-block',
            }}
          />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

export function EditorialFooter({
  text,
  left = GRID.marginX,
  right = GRID.marginX,
  bottom = GRID.bottomPad,
}: {
  text: string;
  left?: number;
  right?: number;
  bottom?: number;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left,
        right,
        bottom,
        fontFamily: FONTS.sans,
        fontSize: 21,
        lineHeight: 1.45,
        color: COLORS.muted,
      }}
    >
      {text}
    </div>
  );
}

export function ClosingCta({
  lead,
  highlight,
  bottom = 120,
}: {
  lead: string;
  highlight: string;
  bottom?: number;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left: GRID.marginX,
        right: GRID.marginX,
        bottom,
        textAlign: 'center',
        fontFamily: FONTS.sans,
        fontSize: 28,
        lineHeight: 1.58,
        color: COLORS.ink,
      }}
    >
      <div style={{ color: COLORS.muted }}>{lead}</div>
      <div style={{ fontWeight: 700 }}>{highlight}</div>
    </div>
  );
}
