import React from 'react';
import { KansoFontStyles } from './fonts';
import { KANSO_CANVAS, KANSO_COLORS, KANSO_FONTS, KANSO_SPACING } from './tokens';
import { SwissGridBackdrop } from './motifs';

export interface GalleryFrameProps {
  width?: number;
  height?: number;
  background?: 'pure' | 'warm';
  showGrid?: boolean;
  gridCellSize?: number;
  gridTone?: 'neutral' | 'crimson';
  indexLabel?: string;
  indexTone?: 'ink' | 'crimson';
  cornerTag?: string;
  cornerTagCjk?: boolean;
  padding?: { top?: number; right?: number; bottom?: number; left?: number };
  backdrop?: React.ReactNode;
  children: React.ReactNode;
}

export function GalleryFrame({
  width = KANSO_CANVAS.portrait34.width,
  height = KANSO_CANVAS.portrait34.height,
  background = 'pure',
  showGrid = false,
  gridCellSize = 90,
  gridTone = 'neutral',
  indexLabel,
  indexTone = 'ink',
  cornerTag,
  cornerTagCjk = true,
  padding,
  backdrop,
  children,
}: GalleryFrameProps) {
  const bg = background === 'warm' ? KANSO_COLORS.canvasWarm : KANSO_COLORS.canvasPure;
  const padTop = padding?.top ?? KANSO_SPACING.marginTop;
  const padRight = padding?.right ?? KANSO_SPACING.marginX;
  const padBottom = padding?.bottom ?? KANSO_SPACING.marginBottom;
  const padLeft = padding?.left ?? KANSO_SPACING.marginX;

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: bg,
        color: KANSO_COLORS.inkPrimary,
        fontFamily: KANSO_FONTS.sans,
        overflow: 'hidden',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
      }}
    >
      <KansoFontStyles />
      {showGrid && (
        <SwissGridBackdrop
          width={width}
          height={height}
          cellSize={gridCellSize}
          stroke={gridTone === 'crimson' ? KANSO_COLORS.gridRuleCrimson : KANSO_COLORS.gridRule}
        />
      )}
      {backdrop}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          height: '100%',
          padding: `${padTop}px ${padRight}px ${padBottom}px ${padLeft}px`,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {indexLabel && <TopIndexTag label={indexLabel} tone={indexTone} />}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {children}
        </div>
        {cornerTag && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              height: 36,
              marginTop: 20,
            }}
          >
            <CornerMetaTag label={cornerTag} cjk={cornerTagCjk} />
          </div>
        )}
      </div>
    </div>
  );
}

export function TopIndexTag({
  label,
  tone = 'ink',
}: {
  label: string;
  tone?: 'ink' | 'crimson';
}) {
  return (
    <div
      style={{
        fontFamily: KANSO_FONTS.sans,
        fontWeight: 500,
        fontSize: 22,
        lineHeight: 1,
        letterSpacing: '0.01em',
        color: tone === 'crimson' ? KANSO_COLORS.accentCrimson : KANSO_COLORS.inkPrimary,
        marginBottom: 44,
      }}
    >
      {label}
    </div>
  );
}

export function CornerMetaTag({ label, cjk = true }: { label: string; cjk?: boolean }) {
  return (
    <div
      style={{
        fontFamily: cjk ? KANSO_FONTS.cjk : KANSO_FONTS.sans,
        fontWeight: 400,
        fontSize: cjk ? 26 : 22,
        lineHeight: 1,
        letterSpacing: cjk ? '0.06em' : '0.02em',
        color: KANSO_COLORS.inkPrimary,
      }}
    >
      {label}
    </div>
  );
}

export interface DarkroomCloserFrameProps {
  width?: number;
  height?: number;
  kicker: string;
  headline: string;
  subline?: string;
  cornerTag?: string;
}

export function DarkroomCloserFrame({
  width = KANSO_CANVAS.portrait34.width,
  height = KANSO_CANVAS.portrait34.height,
  kicker,
  headline,
  subline,
  cornerTag,
}: DarkroomCloserFrameProps) {
  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        backgroundColor: KANSO_COLORS.canvasDark,
        color: KANSO_COLORS.inkInverse,
        fontFamily: KANSO_FONTS.sans,
        overflow: 'hidden',
        padding: `${KANSO_SPACING.marginTop}px ${KANSO_SPACING.marginX}px ${KANSO_SPACING.marginBottom}px ${KANSO_SPACING.marginX}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        WebkitFontSmoothing: 'antialiased',
      }}
    >
      <KansoFontStyles />
      <div style={{ paddingLeft: 56, maxWidth: 840 }}>
        <div
          style={{
            fontFamily: KANSO_FONTS.sans,
            fontWeight: 500,
            fontSize: 26,
            lineHeight: 1.2,
            letterSpacing: '-0.01em',
            color: KANSO_COLORS.accentCrimsonOnDark,
            marginBottom: 14,
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            fontFamily: KANSO_FONTS.sans,
            fontWeight: 700,
            fontSize: 92,
            lineHeight: 0.98,
            letterSpacing: '-0.035em',
            color: KANSO_COLORS.inkInverse,
            marginBottom: subline ? 24 : 0,
          }}
        >
          {headline}
        </div>
        {subline && (
          <div
            style={{
              fontFamily: KANSO_FONTS.sans,
              fontWeight: 500,
              fontSize: 24,
              lineHeight: 1.38,
              letterSpacing: '-0.01em',
              color: 'rgba(255, 255, 255, 0.86)',
              maxWidth: 680,
            }}
          >
            {subline}
          </div>
        )}
      </div>
      {cornerTag && (
        <div
          style={{
            position: 'absolute',
            right: KANSO_SPACING.marginX,
            bottom: KANSO_SPACING.marginBottom,
            fontFamily: KANSO_FONTS.cjk,
            fontWeight: 400,
            fontSize: 24,
            letterSpacing: '0.08em',
            color: 'rgba(255, 255, 255, 0.45)',
          }}
        >
          {cornerTag}
        </div>
      )}
    </div>
  );
}
