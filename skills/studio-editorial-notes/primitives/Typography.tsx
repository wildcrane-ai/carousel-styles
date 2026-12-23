import React from 'react';
import { FONTS, PALETTE, RADII, SHADOWS, TYPE_SCALE } from './tokens';

export function Highlight({
  children,
  color = PALETTE.iceBlue,
  style,
}: {
  children: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      style={{
        backgroundColor: color,
        borderRadius: RADII.highlight,
        padding: '0.01em 0.1em 0.04em',
        boxDecorationBreak: 'clone',
        WebkitBoxDecorationBreak: 'clone',
        ...style,
      }}
    >
      {children}
    </span>
  );
}

/**
 * Signature editorial text-selection highlight with electric-blue vertical pin handles.
 * For multi-line spans, render the first segment with `endHandle={false}` and the last
 * segment with `startHandle={false}` so the top-left and bottom-right pins frame the phrase.
 */
export function SelectionHighlight({
  children,
  startHandle = true,
  endHandle = true,
  color = PALETTE.iceBlue,
  handleColor = PALETTE.selectionBlue,
  style,
}: {
  children: React.ReactNode;
  startHandle?: boolean;
  endHandle?: boolean;
  color?: string;
  handleColor?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        backgroundColor: color,
        borderRadius: 0,
        padding: '0.02em 0.12em 0.05em',
        lineHeight: 1.04,
        verticalAlign: 'baseline',
        ...style,
      }}
    >
      {startHandle && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: -2,
            top: -12,
            bottom: 0,
            width: 4.5,
            backgroundColor: handleColor,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: '50%',
              top: -10,
              transform: 'translateX(-50%)',
              width: 18,
              height: 18,
              borderRadius: 999,
              backgroundColor: handleColor,
            }}
          />
        </span>
      )}
      {children}
      {endHandle && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: -2,
            top: 0,
            bottom: -12,
            width: 4.5,
            backgroundColor: handleColor,
            pointerEvents: 'none',
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: '50%',
              bottom: -10,
              transform: 'translateX(-50%)',
              width: 18,
              height: 18,
              borderRadius: 999,
              backgroundColor: handleColor,
            }}
          />
        </span>
      )}
    </span>
  );
}

export function Kicker({
  children,
  uppercase = false,
  color = PALETTE.vermilion,
  style,
}: {
  children: React.ReactNode;
  uppercase?: boolean;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        fontFamily: FONTS.mono,
        ...TYPE_SCALE.monoKicker,
        color,
        textTransform: uppercase ? 'uppercase' : 'none',
        letterSpacing: uppercase ? '0.04em' : TYPE_SCALE.monoKicker.letterSpacing,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function ProgressLabel({
  children,
  color = PALETTE.ink,
  style,
}: {
  children: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        fontFamily: FONTS.sans,
        ...TYPE_SCALE.progressLabel,
        color,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function DisplayTitle({
  children,
  align = 'center',
  size = TYPE_SCALE.coverDisplay.fontSize,
  style,
}: {
  children: React.ReactNode;
  align?: 'left' | 'center';
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <h1
      style={{
        margin: 0,
        fontFamily: FONTS.sans,
        ...TYPE_SCALE.coverDisplay,
        fontSize: size,
        color: PALETTE.ink,
        textAlign: align,
        ...style,
      }}
    >
      {children}
    </h1>
  );
}

export function SlideTitle({
  children,
  align = 'left',
  size = TYPE_SCALE.slideHeadline.fontSize,
  style,
}: {
  children: React.ReactNode;
  align?: 'left' | 'center';
  size?: number;
  style?: React.CSSProperties;
}) {
  return (
    <h2
      style={{
        margin: 0,
        fontFamily: FONTS.sans,
        ...TYPE_SCALE.slideHeadline,
        fontSize: size,
        color: PALETTE.ink,
        textAlign: align,
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

export function EditorialNote({
  children,
  voice = 'sans',
  color = PALETTE.vermilion,
  style,
}: {
  children: React.ReactNode;
  voice?: 'sans' | 'mono';
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <p
      style={{
        margin: 0,
        fontFamily: voice === 'mono' ? FONTS.mono : FONTS.sans,
        ...(voice === 'mono' ? TYPE_SCALE.monoNote : TYPE_SCALE.bodyMedium),
        color,
        ...style,
      }}
    >
      {children}
    </p>
  );
}

export function ItalicAside({
  children,
  highlight = false,
  style,
}: {
  children: React.ReactNode;
  highlight?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <p
      style={{
        margin: 0,
        fontFamily: FONTS.sans,
        ...TYPE_SCALE.aside,
        color: PALETTE.ink,
        ...style,
      }}
    >
      {highlight ? <Highlight>{children}</Highlight> : children}
    </p>
  );
}

export function PillBadge({
  children,
  tone = 'muted',
  style,
}: {
  children: React.ReactNode;
  tone?: 'muted' | 'highlight';
  style?: React.CSSProperties;
}) {
  const isHighlight = tone === 'highlight';
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontFamily: FONTS.sans,
        ...TYPE_SCALE.pill,
        textTransform: 'uppercase',
        padding: '10px 22px',
        borderRadius: RADII.pill,
        backgroundColor: isHighlight ? PALETTE.iceBluePill : PALETTE.cardWhite,
        color: isHighlight ? PALETTE.cobaltText : PALETTE.vermilionDeep,
        border: isHighlight ? 'none' : `1px solid ${PALETTE.cardStroke}`,
        boxShadow: isHighlight ? 'none' : SHADOWS.pillSubtle,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

export function NumberedRow({
  index,
  children,
  showDivider = true,
  accentColor = PALETTE.vermilion,
}: {
  index: string;
  children: React.ReactNode;
  showDivider?: boolean;
  accentColor?: string;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 22,
        padding: '30px 0',
        borderBottom: showDivider ? `1.5px solid ${PALETTE.dividerWarm}` : 'none',
      }}
    >
      <span
        style={{
          fontFamily: FONTS.mono,
          ...TYPE_SCALE.monoIndex,
          color: accentColor,
          paddingTop: 8,
          flexShrink: 0,
        }}
      >
        {index}
      </span>
      <div
        style={{
          fontFamily: FONTS.sans,
          ...TYPE_SCALE.listItem,
          color: PALETTE.ink,
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function SourceCaption({
  children,
  align = 'left',
  style,
}: {
  children: React.ReactNode;
  align?: 'left' | 'center';
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        fontFamily: FONTS.sans,
        ...TYPE_SCALE.caption,
        color: PALETTE.inkMuted,
        textAlign: align,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
