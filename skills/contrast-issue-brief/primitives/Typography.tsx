import React from 'react';
import { PALETTE, SHADOWS } from './tokens';

export function GoldSpan({
  children,
  color = PALETTE.signalGold,
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return <span style={{ color, fontWeight: 700 }}>{children}</span>;
}

export function CoverTitle({
  children,
  size = 76,
  style,
}: {
  children: React.ReactNode;
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <h1
      style={{
        margin: 0,
        fontSize: size,
        lineHeight: 1.06,
        fontWeight: 700,
        letterSpacing: '-0.032em',
        textAlign: 'center',
        color: PALETTE.inkPrimary,
        ...style,
      }}
    >
      {children}
    </h1>
  );
}

export function CoverSubdeck({
  children,
  size = 36,
  style,
}: {
  children: React.ReactNode;
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <p
      style={{
        margin: 0,
        fontSize: size,
        lineHeight: 1.34,
        fontWeight: 400,
        letterSpacing: '-0.012em',
        textAlign: 'center',
        color: PALETTE.inkBody,
        maxWidth: 880,
        marginLeft: 'auto',
        marginRight: 'auto',
        ...style,
      }}
    >
      {children}
    </p>
  );
}

export function LeadHeading({
  children,
  size = 58,
  align = 'left',
  overPhoto = false,
  style,
}: {
  children: React.ReactNode;
  size?: number;
  align?: 'left' | 'center';
  overPhoto?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <h2
      style={{
        margin: 0,
        fontSize: size,
        lineHeight: 1.12,
        fontWeight: 700,
        letterSpacing: '-0.028em',
        textAlign: align,
        color: PALETTE.inkPrimary,
        textShadow: overPhoto ? SHADOWS.photoText : undefined,
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

export function ThesisBlock({
  children,
  size = 48,
  align = 'left',
  overPhoto = false,
  style,
}: {
  children: React.ReactNode;
  size?: number;
  align?: 'left' | 'center';
  overPhoto?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <p
      style={{
        margin: 0,
        fontSize: size,
        lineHeight: 1.18,
        fontWeight: 700,
        letterSpacing: '-0.024em',
        textAlign: align,
        color: PALETTE.inkPrimary,
        textShadow: overPhoto ? SHADOWS.photoText : undefined,
        ...style,
      }}
    >
      {children}
    </p>
  );
}

export function BodyParagraph({
  children,
  size = 36,
  align = 'left',
  overPhoto = false,
  style,
}: {
  children: React.ReactNode;
  size?: number;
  align?: 'left' | 'center';
  overPhoto?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <p
      style={{
        margin: 0,
        fontSize: size,
        lineHeight: 1.34,
        fontWeight: 400,
        letterSpacing: '-0.012em',
        textAlign: align,
        color: PALETTE.inkBody,
        textShadow: overPhoto ? SHADOWS.photoText : undefined,
        ...style,
      }}
    >
      {children}
    </p>
  );
}

export function ArrowList({
  items,
  size = 37,
  rowGap = 34,
  overPhoto = true,
  style,
}: {
  items: React.ReactNode[];
  size?: number;
  rowGap?: number;
  overPhoto?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <ul
      style={{
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: rowGap,
        ...style,
      }}
    >
      {items.map((item, idx) => (
        <li
          key={idx}
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 16,
            fontSize: size,
            lineHeight: 1.3,
            fontWeight: 600,
            letterSpacing: '-0.018em',
            color: PALETTE.inkPrimary,
            textShadow: overPhoto ? SHADOWS.photoText : undefined,
          }}
        >
          <span
            aria-hidden
            style={{
              flexShrink: 0,
              width: 40,
              fontWeight: 500,
              lineHeight: 1.25,
            }}
          >
            →
          </span>
          <span style={{ flex: 1 }}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function SourceLine({
  children,
  align = 'center',
  style,
}: {
  children: React.ReactNode;
  align?: 'left' | 'center';
  style?: React.CSSProperties;
}) {
  return (
    <p
      style={{
        margin: 0,
        fontSize: 19,
        lineHeight: 1.4,
        fontWeight: 400,
        color: PALETTE.inkMuted,
        textAlign: align,
        ...style,
      }}
    >
      {children}
    </p>
  );
}
