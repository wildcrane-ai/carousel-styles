import React from 'react';
import { KANSO_COLORS, KANSO_FONTS } from './tokens';

export interface DisplayCoverTitleProps {
  hero: React.ReactNode;
  subtitle?: React.ReactNode;
  kicker?: string;
  heroSize?: number;
  kickerSize?: number;
  subtitleSize?: number;
  alignSubtitle?: 'left' | 'right';
}

export function DisplayCoverTitle({
  hero,
  subtitle,
  kicker,
  heroSize = 128,
  kickerSize = 32,
  subtitleSize = 34,
  alignSubtitle = 'left',
}: DisplayCoverTitleProps) {
  return (
    <div style={{ display: 'inline-flex', flexDirection: 'column', maxWidth: '100%' }}>
      {kicker && (
        <div
          style={{
            fontFamily: KANSO_FONTS.sans,
            fontWeight: 500,
            fontSize: kickerSize,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            color: KANSO_COLORS.inkPrimary,
            marginBottom: 8,
          }}
        >
          {kicker}
        </div>
      )}
      <div
        style={{
          fontFamily: KANSO_FONTS.sans,
          fontWeight: 700,
          fontSize: heroSize,
          lineHeight: 0.94,
          letterSpacing: '-0.042em',
          color: KANSO_COLORS.accentCrimson,
        }}
      >
        {hero}
      </div>
      {subtitle && (
        <div
          style={{
            fontFamily: KANSO_FONTS.sans,
            fontWeight: 400,
            fontSize: subtitleSize,
            lineHeight: 1.14,
            letterSpacing: '-0.025em',
            color: KANSO_COLORS.inkPrimary,
            textAlign: alignSubtitle,
            marginTop: 14,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
}

export interface SplitToneHeadingProps {
  firstLine: string;
  secondLine: string;
  fontSize?: number;
  weight?: 400 | 500;
}

export function SplitToneHeading({
  firstLine,
  secondLine,
  fontSize = 74,
  weight = 400,
}: SplitToneHeadingProps) {
  return (
    <div
      style={{
        fontFamily: KANSO_FONTS.sans,
        fontWeight: weight,
        fontSize,
        lineHeight: 1.02,
        letterSpacing: '-0.035em',
      }}
    >
      <div style={{ color: KANSO_COLORS.inkPrimary }}>{firstLine}</div>
      <div style={{ color: KANSO_COLORS.accentCrimson }}>{secondLine}</div>
    </div>
  );
}

export function GalleryHeading({
  children,
  fontSize = 90,
}: {
  children: React.ReactNode;
  fontSize?: number;
}) {
  return (
    <h1
      style={{
        fontFamily: KANSO_FONTS.sans,
        fontWeight: 400,
        fontSize,
        lineHeight: 1.02,
        letterSpacing: '-0.035em',
        color: KANSO_COLORS.inkPrimary,
        marginBottom: 24,
      }}
    >
      {children}
    </h1>
  );
}

export function PlateHeading({
  children,
  fontSize = 50,
}: {
  children: React.ReactNode;
  fontSize?: number;
}) {
  return (
    <h2
      style={{
        fontFamily: KANSO_FONTS.sans,
        fontWeight: 700,
        fontSize,
        lineHeight: 1.12,
        letterSpacing: '-0.025em',
        color: KANSO_COLORS.inkPrimary,
        marginBottom: 18,
      }}
    >
      {children}
    </h2>
  );
}

export function EditorialBody({
  paragraphs,
  maxWidth = 860,
  fontSize = 27,
  cjk = false,
}: {
  paragraphs: string[];
  maxWidth?: number;
  fontSize?: number;
  cjk?: boolean;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth }}>
      {paragraphs.map((text, idx) => (
        <p
          key={idx}
          style={{
            fontFamily: cjk ? KANSO_FONTS.cjk : KANSO_FONTS.sans,
            fontWeight: 400,
            fontSize,
            lineHeight: cjk ? 1.6 : 1.42,
            letterSpacing: cjk ? '0.01em' : '-0.01em',
            color: KANSO_COLORS.inkPrimary,
          }}
        >
          {text}
        </p>
      ))}
    </div>
  );
}

export interface SpecimenCardProps {
  tone?: 'light' | 'dark' | 'crimson';
  eyebrow?: string;
  glyph?: string;
  glyphCjk?: boolean;
  title: string;
  detail?: string;
  style?: React.CSSProperties;
}

/**
 * High-contrast typographic/diagram specimen tile designed to sit beside photographic plates
 * inside GalleryBento spreads, preventing flat same-tone collage repeats.
 */
export function SpecimenCard({
  tone = 'light',
  eyebrow,
  glyph,
  glyphCjk = false,
  title,
  detail,
  style,
}: SpecimenCardProps) {
  const palette = {
    light: {
      bg: KANSO_COLORS.surfaceMuted,
      fg: KANSO_COLORS.inkPrimary,
      accent: KANSO_COLORS.accentCrimson,
      muted: KANSO_COLORS.inkSecondary,
      border: `1px solid ${KANSO_COLORS.hairlineMuted}`,
    },
    dark: {
      bg: KANSO_COLORS.surfaceCharcoal,
      fg: KANSO_COLORS.inkInverse,
      accent: KANSO_COLORS.accentCrimsonOnDark,
      muted: 'rgba(255, 255, 255, 0.72)',
      border: 'none',
    },
    crimson: {
      bg: KANSO_COLORS.accentCrimson,
      fg: KANSO_COLORS.inkInverse,
      accent: KANSO_COLORS.inkInverse,
      muted: 'rgba(255, 255, 255, 0.84)',
      border: 'none',
    },
  }[tone];

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: palette.bg,
        color: palette.fg,
        border: palette.border,
        padding: 26,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        ...style,
      }}
    >
      {eyebrow && (
        <div
          style={{
            fontFamily: KANSO_FONTS.sans,
            fontWeight: 500,
            fontSize: 16,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: palette.accent,
          }}
        >
          {eyebrow}
        </div>
      )}
      {glyph && (
        <div
          style={{
            fontFamily: glyphCjk ? KANSO_FONTS.cjk : KANSO_FONTS.sans,
            fontWeight: glyphCjk ? 300 : 700,
            fontSize: glyphCjk ? 92 : 76,
            lineHeight: 1,
            letterSpacing: glyphCjk ? '0.04em' : '-0.04em',
            color: palette.fg,
          }}
        >
          {glyph}
        </div>
      )}
      <div>
        <div
          style={{
            fontFamily: KANSO_FONTS.sans,
            fontWeight: 600,
            fontSize: 22,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            color: palette.fg,
            marginBottom: detail ? 6 : 0,
          }}
        >
          {title}
        </div>
        {detail && (
          <div
            style={{
              fontFamily: KANSO_FONTS.sans,
              fontWeight: 400,
              fontSize: 17,
              lineHeight: 1.35,
              color: palette.muted,
            }}
          >
            {detail}
          </div>
        )}
      </div>
    </div>
  );
}
