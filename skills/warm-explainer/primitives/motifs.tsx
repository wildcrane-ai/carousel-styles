import React from 'react';
import { COLORS, FONTS, GRID, SHADOWS } from './tokens';

export function SoftCard({
  id,
  surface = 'white',
  kicker,
  title,
  body,
  note,
  left,
  top,
  width,
  minHeight,
  padding = '36px 40px',
  borderRadius = 28,
  children,
}: {
  id?: string;
  surface?: 'white' | 'sage' | 'warm';
  kicker?: string;
  title?: string | string[];
  body?: string;
  note?: string;
  left?: number;
  top?: number;
  width?: number;
  minHeight?: number;
  padding?: string;
  borderRadius?: number;
  children?: React.ReactNode;
}) {
  const isSage = surface === 'sage';
  const bg =
    surface === 'sage'
      ? COLORS.sageCard
      : surface === 'warm'
        ? COLORS.paperWarm
        : COLORS.surfaceWhite;
  const fg = isSage ? '#FFFFFF' : COLORS.ink;
  const subFg = isSage ? 'rgba(255,255,255,0.88)' : COLORS.muted;
  const shadow = surface === 'warm' ? 'none' : isSage ? SHADOWS.elevatedCard : SHADOWS.softCard;
  const titleLines = Array.isArray(title) ? title : title ? [title] : [];

  const inner = (
    <div
      id={id}
      style={{
        width: width ?? '100%',
        minHeight,
        padding,
        borderRadius,
        background: bg,
        color: fg,
        boxShadow: shadow,
      }}
    >
      {kicker ? (
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 1.8,
            textTransform: 'uppercase',
            color: isSage ? 'rgba(255,255,255,0.86)' : COLORS.muted,
            marginBottom: 12,
          }}
        >
          {kicker}
        </div>
      ) : null}
      {titleLines.length > 0 ? (
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: isSage ? 48 : 38,
            fontWeight: 400,
            lineHeight: 1.2,
            color: fg,
          }}
        >
          {titleLines.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>
      ) : null}
      {body ? (
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 26,
            lineHeight: 1.52,
            color: isSage ? 'rgba(255,255,255,0.94)' : COLORS.ink,
            marginTop: titleLines.length > 0 ? 16 : 0,
          }}
        >
          {body}
        </div>
      ) : null}
      {note ? (
        <div
          style={{
            fontFamily: FONTS.sans,
            fontStyle: 'italic',
            fontSize: 22,
            lineHeight: 1.45,
            color: subFg,
            marginTop: 22,
          }}
        >
          {note}
        </div>
      ) : null}
      {children}
    </div>
  );

  if (left !== undefined || top !== undefined) {
    return (
      <div style={{ position: 'absolute', left: left ?? 0, top: top ?? 0 }}>
        {inner}
      </div>
    );
  }
  return inner;
}

export function StepNode({
  id,
  left,
  top,
  size = 128,
  tint = COLORS.surfaceWhite,
  children,
}: {
  id?: string;
  left: number;
  top: number;
  size?: number;
  tint?: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ position: 'absolute', left, top }}>
      <div
        id={id}
        style={{
          width: size,
          height: size,
          borderRadius: 26,
          background: tint,
          boxShadow: SHADOWS.compactNode,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: COLORS.ink,
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function EditorialStat({
  value,
  unit,
  caption,
  kicker,
  left = GRID.marginX,
  right = GRID.marginX,
  top = 120,
  valueSize = 148,
  align = 'left',
}: {
  value: string;
  unit?: string;
  caption: string;
  kicker?: string;
  left?: number;
  right?: number;
  top?: number;
  valueSize?: number;
  align?: 'left' | 'center';
}) {
  return (
    <div style={{ position: 'absolute', left, right, top, textAlign: align }}>
      {kicker ? (
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 2.5,
            textTransform: 'uppercase',
            color: COLORS.muted,
            marginBottom: 18,
          }}
        >
          {kicker}
        </div>
      ) : null}
      <div
        style={{
          display: align === 'center' ? 'inline-flex' : 'flex',
          alignItems: 'baseline',
          gap: 16,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.serif,
            fontSize: valueSize,
            fontWeight: 400,
            lineHeight: 1.0,
            color: COLORS.ink,
          }}
        >
          {value}
        </span>
        {unit ? (
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 34,
              fontWeight: 400,
              color: COLORS.muted,
            }}
          >
            {unit}
          </span>
        ) : null}
      </div>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 32,
          lineHeight: 1.48,
          color: COLORS.ink,
          marginTop: 22,
          maxWidth: align === 'center' ? 760 : 820,
          marginLeft: align === 'center' ? 'auto' : 0,
          marginRight: align === 'center' ? 'auto' : 0,
        }}
      >
        {caption}
      </div>
    </div>
  );
}

export function ComparisonColumns({
  leftCol,
  rightCol,
  top = 560,
  left = GRID.marginX,
  right = GRID.marginX,
  gap = 56,
}: {
  leftCol: {
    id?: string;
    label: string;
    headline: string;
    points: string[];
    muted?: boolean;
  };
  rightCol: {
    id?: string;
    label: string;
    headline: string;
    points: string[];
    accentColor?: string;
  };
  top?: number;
  left?: number;
  right?: number;
  gap?: number;
}) {
  return (
    <div
      style={{
        position: 'absolute',
        left,
        right,
        top,
        display: 'grid',
        gridTemplateColumns: '1fr 1.5px 1fr',
        columnGap: gap / 2,
        alignItems: 'start',
      }}
    >
      <div id={leftCol.id}>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: 2,
            color: COLORS.muted,
            marginBottom: 14,
          }}
        >
          {leftCol.label}
        </div>
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: 44,
            lineHeight: 1.2,
            color: leftCol.muted ? COLORS.muted : COLORS.ink,
            marginBottom: 26,
          }}
        >
          {leftCol.headline}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {leftCol.points.map((pt, i) => (
            <div
              key={i}
              style={{
                fontFamily: FONTS.sans,
                fontSize: 25,
                lineHeight: 1.52,
                color: leftCol.muted ? COLORS.muted : COLORS.ink,
              }}
            >
              — {pt}
            </div>
          ))}
        </div>
      </div>

      <div style={{ width: 1.5, height: '100%', minHeight: 360, background: COLORS.inkFaint }} />

      <div id={rightCol.id}>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: 2,
            color: rightCol.accentColor || COLORS.clay,
            marginBottom: 14,
          }}
        >
          {rightCol.label}
        </div>
        <div
          style={{
            fontFamily: FONTS.serif,
            fontSize: 44,
            lineHeight: 1.2,
            color: COLORS.ink,
            marginBottom: 26,
          }}
        >
          {rightCol.headline}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {rightCol.points.map((pt, i) => (
            <div
              key={i}
              style={{
                fontFamily: FONTS.sans,
                fontSize: 25,
                lineHeight: 1.52,
                color: COLORS.ink,
              }}
            >
              — {pt}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CalloutNote({
  id = 'warm-callout',
  initialHead,
  initialBody,
  left = 120,
  top = 610,
  width = 360,
}: {
  id?: string;
  initialHead: string;
  initialBody: string;
  left?: number;
  top?: number;
  width?: number;
}) {
  return (
    <div
      id={id}
      style={{
        position: 'absolute',
        left,
        top,
        width,
        padding: '22px 26px',
        background: COLORS.calloutBg,
        borderRadius: 12,
      }}
    >
      <div
        id={`${id}-head`}
        style={{
          fontFamily: FONTS.sans,
          fontSize: 21,
          fontWeight: 700,
          borderBottom: `2px solid ${COLORS.ink}`,
          display: 'inline-block',
          paddingBottom: 3,
          color: COLORS.ink,
        }}
      >
        {initialHead}
      </div>
      <div
        id={`${id}-body`}
        style={{
          fontFamily: FONTS.serif,
          fontSize: 26,
          lineHeight: 1.42,
          marginTop: 12,
          color: COLORS.ink,
        }}
      >
        {initialBody}
      </div>
    </div>
  );
}

export function QuoteBreather({
  quoteLines,
  attribution,
  top = 320,
  fontSize = 64,
  left = 88,
  right = 88,
}: {
  quoteLines: string[];
  attribution?: string;
  top?: number;
  fontSize?: number;
  left?: number;
  right?: number;
}) {
  return (
    <div style={{ position: 'absolute', left, right, top }}>
      <div
        style={{
          fontFamily: FONTS.serif,
          fontSize,
          fontWeight: 400,
          lineHeight: 1.28,
          color: COLORS.ink,
        }}
      >
        {quoteLines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
      {attribution ? (
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 26,
            lineHeight: 1.45,
            color: COLORS.muted,
            marginTop: 30,
          }}
        >
          {attribution}
        </div>
      ) : null}
    </div>
  );
}

export function StagePill({
  id,
  label,
  swatch,
  left,
  top,
}: {
  id?: string;
  label: string;
  swatch?: string;
  left?: number;
  top?: number;
}) {
  const pill = (
    <div
      id={id}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 22px',
        borderRadius: 999,
        background: COLORS.paperWarm,
        color: COLORS.ink,
        fontFamily: FONTS.sans,
        fontSize: 21,
        fontWeight: 600,
        letterSpacing: 1,
      }}
    >
      {swatch ? (
        <span
          style={{
            width: 11,
            height: 11,
            borderRadius: 999,
            background: swatch,
            display: 'inline-block',
          }}
        />
      ) : null}
      <span>{label}</span>
    </div>
  );
  if (left !== undefined || top !== undefined) {
    return <div style={{ position: 'absolute', left: left ?? 0, top: top ?? 0 }}>{pill}</div>;
  }
  return pill;
}
