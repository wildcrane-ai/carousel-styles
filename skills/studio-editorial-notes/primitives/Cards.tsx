import React from 'react';
import { FONTS, PALETTE, RADII, SHADOWS } from './tokens';

export interface FloatingCardProps {
  rotate?: number;
  width?: number | string;
  height?: number | string;
  radius?: number;
  background?: string;
  bordered?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function FloatingCard({
  rotate = 0,
  width,
  height,
  radius = RADII.cardFloating,
  background = PALETTE.cardWhite,
  bordered = true,
  style,
  children,
}: FloatingCardProps) {
  return (
    <div
      style={{
        width,
        height,
        background,
        borderRadius: radius,
        border: bordered ? `1px solid ${PALETTE.cardStroke}` : 'none',
        boxShadow: SHADOWS.floating,
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
        overflow: 'hidden',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function EvidenceCard({
  children,
  padding = 28,
  background = PALETTE.cardWhite,
  style,
}: {
  children: React.ReactNode;
  padding?: number | string;
  background?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background,
        borderRadius: RADII.cardStage,
        border: `1px solid ${PALETTE.cardStroke}`,
        boxShadow: SHADOWS.cardSoft,
        padding,
        overflow: 'hidden',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function TradeOffCard({
  tone,
  eyebrow,
  children,
  conclusion,
  style,
}: {
  tone: 'muted' | 'focused';
  eyebrow: string;
  children: React.ReactNode;
  conclusion: string;
  style?: React.CSSProperties;
}) {
  const isFocused = tone === 'focused';
  return (
    <div
      style={{
        flex: 1,
        background: isFocused ? PALETTE.cardElevated : PALETTE.cardWarmSand,
        borderRadius: RADII.cardTradeOff,
        border: isFocused ? `1px solid ${PALETTE.cardStroke}` : '2px solid #FFFFFF',
        boxShadow: isFocused ? SHADOWS.cardSoft : 'none',
        padding: '40px 36px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 36,
        ...style,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: isFocused ? PALETTE.vermilion : PALETTE.inkSecondary,
            marginBottom: 32,
          }}
        >
          {eyebrow}
        </div>
        {children}
      </div>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 34,
          fontWeight: 700,
          lineHeight: 1.2,
          letterSpacing: '-0.022em',
          color: isFocused ? PALETTE.vermilion : PALETTE.ink,
        }}
      >
        {conclusion}
      </div>
    </div>
  );
}

export function MiniBar({
  label,
  percent,
  active = false,
  struck = false,
}: {
  label: string;
  percent: number;
  active?: boolean;
  struck?: boolean;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div style={{ marginBottom: 26 }}>
      <div
        style={{
          marginBottom: 10,
          fontFamily: FONTS.sans,
          fontSize: 30,
          fontWeight: active ? 700 : 600,
          letterSpacing: '-0.015em',
          color: struck ? PALETTE.inkFaint : PALETTE.ink,
          textDecoration: struck ? 'line-through' : 'none',
        }}
      >
        {label}
      </div>
      <div
        style={{
          height: 12,
          width: '100%',
          borderRadius: 999,
          backgroundColor: PALETTE.barTrack,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${clamped}%`,
            borderRadius: 999,
            backgroundColor: active ? PALETTE.vermilion : PALETTE.barMuted,
          }}
        />
      </div>
    </div>
  );
}
