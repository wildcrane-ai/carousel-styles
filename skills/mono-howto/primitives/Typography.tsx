import React from 'react';
import { COLORS, FONT, LAYOUT, TYPE_SCALE, type Polarity } from './tokens';

export function Underline({
  children,
  color,
  thickness = LAYOUT.ruleThickness,
}: {
  children: React.ReactNode;
  color?: string;
  thickness?: number;
}) {
  return (
    <span
      style={{
        textDecoration: 'underline',
        textDecorationThickness: `${thickness}px`,
        textUnderlineOffset: `${FONT.underlineOffset}px`,
        textDecorationSkipInk: 'auto',
        color,
      }}
    >
      {children}
    </span>
  );
}

export function Rule({
  orientation = 'horizontal',
  length = '100%',
  thickness = LAYOUT.ruleThickness,
  color = 'currentColor',
  style,
}: {
  orientation?: 'horizontal' | 'vertical';
  length?: number | string;
  thickness?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        width: orientation === 'horizontal' ? length : thickness,
        height: orientation === 'vertical' ? length : thickness,
        background: color,
        flexShrink: 0,
        ...style,
      }}
    />
  );
}

/**
 * Edge-to-edge Swiss typography band.
 * Splits an English phrase by whitespace across the full measure, or pass string[] for explicit grouping.
 */
export function DistributedLine({
  content,
  withDivider = false,
  dividerColor = COLORS.white,
  size = TYPE_SCALE.display,
  color,
  style,
}: {
  content: string | string[];
  withDivider?: boolean;
  dividerColor?: string;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  const segments = Array.isArray(content) ? content : content.trim().split(/\s+/);
  const distributed = segments.length > 1;

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: distributed ? 'space-between' : 'center',
        alignItems: 'baseline',
        width: '100%',
        fontSize: size,
        lineHeight: FONT.displayLineHeight,
        letterSpacing: FONT.letterSpacing,
        color,
        borderBottom: withDivider ? `${LAYOUT.ruleThickness}px solid ${dividerColor}` : undefined,
        paddingBottom: withDivider ? 14 : 0,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {segments.map((seg, i) => (
        <span key={i}>{seg}</span>
      ))}
    </div>
  );
}

export function DisplayText({
  children,
  align = 'center',
  size = TYPE_SCALE.display,
  color,
  style,
}: {
  children: React.ReactNode;
  align?: React.CSSProperties['textAlign'];
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        fontSize: size,
        lineHeight: FONT.displayLineHeight,
        fontWeight: FONT.weight,
        letterSpacing: FONT.letterSpacing,
        textAlign: align,
        color,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  children,
  underlined = false,
  align = 'center',
  size = TYPE_SCALE.standard,
  color,
  style,
}: {
  children: React.ReactNode;
  underlined?: boolean;
  align?: React.CSSProperties['textAlign'];
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        fontSize: size,
        lineHeight: 1.1,
        fontWeight: FONT.weight,
        letterSpacing: FONT.letterSpacing,
        textAlign: align,
        color,
        ...style,
      }}
    >
      {underlined ? <Underline>{children}</Underline> : children}
    </div>
  );
}

export function BodyText({
  children,
  muted = false,
  theme = 'light',
  align = 'center',
  size = TYPE_SCALE.body,
  color,
  style,
}: {
  children: React.ReactNode;
  muted?: boolean;
  theme?: Polarity;
  align?: React.CSSProperties['textAlign'];
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  const resolvedColor =
    color ?? (muted ? (theme === 'light' ? COLORS.mutedOnLight : COLORS.mutedOnDark) : undefined);
  return (
    <div
      style={{
        fontSize: size,
        lineHeight: FONT.lineHeight,
        fontWeight: FONT.weight,
        letterSpacing: FONT.bodyLetterSpacing,
        textAlign: align,
        color: resolvedColor,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
