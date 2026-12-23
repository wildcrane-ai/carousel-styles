import React from 'react';
import { KANSO_COLORS, KANSO_FONTS } from './tokens';

export interface VerticalCjkColumnProps {
  text: string;
  variant?: 'editorial' | 'stamp' | 'hairline';
  fontSize?: number;
  style?: React.CSSProperties;
}

/**
 * Upright vertical CJK column placed strictly in open margin whitespace
 * (never overlapping or crossing Latin display typography).
 */
export function VerticalCjkColumn({
  text,
  variant = 'editorial',
  fontSize,
  style,
}: VerticalCjkColumnProps) {
  const config = {
    editorial: {
      weight: 400,
      size: 28,
      tracking: '0.14em',
      color: KANSO_COLORS.inkPrimary,
    },
    stamp: {
      weight: 700,
      size: 50,
      tracking: '0.06em',
      color: KANSO_COLORS.accentCrimson,
    },
    hairline: {
      weight: 300,
      size: 72,
      tracking: '0.08em',
      color: KANSO_COLORS.inkPrimary,
    },
  }[variant];

  return (
    <div
      style={{
        writingMode: 'vertical-rl',
        textOrientation: 'upright',
        fontFamily: KANSO_FONTS.cjk,
        fontWeight: config.weight,
        fontSize: fontSize ?? config.size,
        lineHeight: 1.06,
        letterSpacing: config.tracking,
        color: config.color,
        userSelect: 'none',
        ...style,
      }}
    >
      {text}
    </div>
  );
}

export interface SwissGridBackdropProps {
  width?: number;
  height?: number;
  cellSize?: number;
  stroke?: string;
}

export function SwissGridBackdrop({
  width = 1080,
  height = 1440,
  cellSize = 90,
  stroke = KANSO_COLORS.gridRule,
}: SwissGridBackdropProps) {
  const vLines: number[] = [];
  for (let x = cellSize; x < width; x += cellSize) vLines.push(x);
  const hLines: number[] = [];
  for (let y = cellSize; y < height; y += cellSize) hLines.push(y);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    >
      {vLines.map((x) => (
        <line key={`v-${x}`} x1={x} y1={0} x2={x} y2={height} stroke={stroke} strokeWidth={1} />
      ))}
      {hLines.map((y) => (
        <line key={`h-${y}`} x1={0} y1={y} x2={width} y2={y} stroke={stroke} strokeWidth={1} />
      ))}
    </svg>
  );
}

export interface ProportionGridDiagramProps {
  columns?: number;
  rows?: number;
  width?: number;
  height?: number;
  accentRows?: number[];
  accentCols?: number[];
  highlightCells?: Array<{ col: number; row: number; fill: string }>;
}

/**
 * Abstract Swiss architectural proportion grid for structural/system interior slides.
 */
export function ProportionGridDiagram({
  columns = 8,
  rows = 4,
  width = 952,
  height = 460,
  accentRows = [1, 3],
  accentCols = [3, 6],
  highlightCells = [],
}: ProportionGridDiagramProps) {
  const cw = width / columns;
  const rh = height / rows;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ display: 'block' }}>
      <rect
        x={0.5}
        y={0.5}
        width={width - 1}
        height={height - 1}
        fill="none"
        stroke={KANSO_COLORS.gridAccent}
        strokeWidth={1.5}
      />
      {highlightCells.map((cell, idx) => (
        <rect
          key={idx}
          x={cell.col * cw}
          y={cell.row * rh}
          width={cw}
          height={rh}
          fill={cell.fill}
        />
      ))}
      {Array.from({ length: columns - 1 }).map((_, idx) => {
        const c = idx + 1;
        const isAccent = accentCols.includes(c);
        return (
          <line
            key={`c-${c}`}
            x1={c * cw}
            y1={0}
            x2={c * cw}
            y2={height}
            stroke={isAccent ? KANSO_COLORS.accentCrimson : KANSO_COLORS.gridAccent}
            strokeWidth={isAccent ? 1.8 : 1}
          />
        );
      })}
      {Array.from({ length: rows - 1 }).map((_, idx) => {
        const r = idx + 1;
        const isAccent = accentRows.includes(r);
        return (
          <line
            key={`r-${r}`}
            x1={0}
            y1={r * rh}
            x2={width}
            y2={r * rh}
            stroke={isAccent ? KANSO_COLORS.accentCrimson : KANSO_COLORS.gridAccent}
            strokeWidth={isAccent ? 1.8 : 1}
          />
        );
      })}
    </svg>
  );
}

export interface RhythmicDotMatrixProps {
  groups?: Array<{ cols: number; rows: number; gapX?: number; gapY?: number; accent?: boolean }>;
  dotRadius?: number;
  groupGap?: number;
}

/**
 * Swiss visual cadence graphic contrasting dense, spaced, and clustered rhythms.
 */
export function RhythmicDotMatrix({
  groups = [
    { cols: 8, rows: 8, gapX: 16, gapY: 16 },
    { cols: 2, rows: 8, gapX: 16, gapY: 16 },
    { cols: 2, rows: 8, gapX: 16, gapY: 16, accent: true },
  ],
  dotRadius = 15,
  groupGap = 72,
}: RhythmicDotMatrixProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: groupGap }}>
      {groups.map((g, gIdx) => {
        const gx = g.gapX ?? 16;
        const gy = g.gapY ?? 16;
        const d = dotRadius * 2;
        return (
          <div
            key={gIdx}
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${g.cols}, ${d}px)`,
              columnGap: gx,
              rowGap: gy,
            }}
          >
            {Array.from({ length: g.cols * g.rows }).map((_, idx) => (
              <div
                key={idx}
                style={{
                  width: d,
                  height: d,
                  borderRadius: 9999,
                  backgroundColor: g.accent ? KANSO_COLORS.accentCrimson : KANSO_COLORS.inkPrimary,
                }}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
}

export interface AlignmentBarGroup {
  label?: string;
  align: 'left' | 'center' | 'right';
  widths: number[];
}

export interface AlignmentBarsDiagramProps {
  groups?: AlignmentBarGroup[];
  height?: number;
  barHeight?: number;
  barGap?: number;
}

/**
 * Minimal black-and-crimson geometric principle diagram: solid black bars anchored
 * cleanly against crisp crimson datum axes inside the lower visual stage.
 */
export function AlignmentBarsDiagram({
  groups = [
    { align: 'left', widths: [120, 210, 270] },
    { align: 'center', widths: [120, 210, 270] },
    { align: 'right', widths: [120, 210, 270] },
  ],
  height = 240,
  barHeight = 44,
  barGap = 24,
}: AlignmentBarsDiagramProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${groups.length}, 1fr)`,
        gap: 44,
        width: '100%',
        alignItems: 'center',
      }}
    >
      {groups.map((group, idx) => {
        const alignItems =
          group.align === 'left'
            ? 'flex-start'
            : group.align === 'center'
              ? 'center'
              : 'flex-end';
        const datumPos: React.CSSProperties =
          group.align === 'left'
            ? { left: 0 }
            : group.align === 'center'
              ? { left: '50%', transform: 'translateX(-50%)' }
              : { right: 0 };

        return (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div
              style={{
                position: 'relative',
                height,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems,
                gap: barGap,
                paddingLeft: group.align === 'left' ? 18 : 0,
                paddingRight: group.align === 'right' ? 18 : 0,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  width: 7,
                  backgroundColor: KANSO_COLORS.accentCrimson,
                  ...datumPos,
                }}
              />
              {group.widths.map((w, bIdx) => (
                <div
                  key={bIdx}
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    width: w,
                    maxWidth: '100%',
                    height: barHeight,
                    backgroundColor: KANSO_COLORS.inkPrimary,
                  }}
                />
              ))}
            </div>
            {group.label && (
              <div
                style={{
                  fontFamily: KANSO_FONTS.sans,
                  fontWeight: 500,
                  fontSize: 16,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: KANSO_COLORS.inkSecondary,
                  textAlign: group.align,
                }}
              >
                {group.label}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export interface ScaleContrastDiagramProps {
  primarySize?: number;
  accentSize?: number;
  gap?: number;
}

/**
 * Stark black-and-crimson mass contrast graphic inspired by Swiss-Japanese visual principles.
 */
export function ScaleContrastDiagram({
  primarySize = 340,
  accentSize = 112,
  gap = 28,
}: ScaleContrastDiagramProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap }}>
      <div
        style={{
          width: primarySize,
          height: primarySize,
          backgroundColor: KANSO_COLORS.inkPrimary,
        }}
      />
      <div
        style={{
          width: accentSize,
          height: accentSize,
          backgroundColor: KANSO_COLORS.accentCrimson,
        }}
      />
    </div>
  );
}
