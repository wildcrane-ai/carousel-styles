import React from 'react';
import { PIGMENT } from './tokens';

export interface StackedBandsProps {
  width?: number;
  height?: number;
  ground?: string;
  bands?: string[];
}

export const StackedBands: React.FC<StackedBandsProps> = ({
  width = 1080,
  height = 900,
  ground = PIGMENT.oxblood,
  bands = [PIGMENT.claySand, '#DFCBB9', PIGMENT.dustyMauve, PIGMENT.paleRose],
}) => {
  const padX = width * 0.145;
  const padY = height * 0.14;
  const innerH = height - padY * 2;
  const gap = innerH * 0.065;
  const barH = (innerH - gap * (bands.length - 1)) / bands.length;

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
      <rect width={width} height={height} fill={ground} />
      {bands.map((color, idx) => (
        <rect
          key={idx}
          x={padX}
          y={padY + idx * (barH + gap)}
          width={width - padX * 2}
          height={barH}
          fill={color}
        />
      ))}
    </svg>
  );
};

export interface HorizonDiscProps {
  width?: number;
  height?: number;
  upper?: string;
  lower?: string;
  disc?: string;
  splitRatio?: number;
  discCenterYRatio?: number;
  discRadiusRatio?: number;
}

export const HorizonDisc: React.FC<HorizonDiscProps> = ({
  width = 1080,
  height = 900,
  upper = PIGMENT.slateBlue,
  lower = PIGMENT.oxblood,
  disc = PIGMENT.ochreSun,
  splitRatio = 0.5,
  discCenterYRatio = 0.48,
  discRadiusRatio = 0.28,
}) => {
  const splitY = height * splitRatio;
  const r = Math.min(width, height) * discRadiusRatio;

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
      <rect width={width} height={splitY} fill={upper} />
      <rect y={splitY} width={width} height={height - splitY} fill={lower} />
      <circle cx={width / 2} cy={height * discCenterYRatio} r={r} fill={disc} />
    </svg>
  );
};

export interface NestedArchesProps {
  width?: number;
  height?: number;
  ground?: string;
  outer?: string;
  inner?: string;
  accent?: string;
}

export const NestedArches: React.FC<NestedArchesProps> = ({
  width = 1080,
  height = 900,
  ground = PIGMENT.botanicalOlive,
  outer = PIGMENT.claySand,
  inner = PIGMENT.ochreSun,
  accent = PIGMENT.oxblood,
}) => {
  const cx = width / 2;
  const baseY = height * 0.84;
  const r1 = width * 0.31;
  const r2 = width * 0.19;
  const r3 = width * 0.085;

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
      <rect width={width} height={height} fill={ground} />
      <path d={`M ${cx - r1} ${baseY} L ${cx - r1} ${baseY - r1 * 0.85} A ${r1} ${r1} 0 0 1 ${cx + r1} ${baseY - r1 * 0.85} L ${cx + r1} ${baseY} Z`} fill={outer} />
      <path d={`M ${cx - r2} ${baseY} L ${cx - r2} ${baseY - r2 * 0.82} A ${r2} ${r2} 0 0 1 ${cx + r2} ${baseY - r2 * 0.82} L ${cx + r2} ${baseY} Z`} fill={inner} />
      <circle cx={cx} cy={baseY - r3 * 1.4} r={r3} fill={accent} />
    </svg>
  );
};

export interface SteppedBlocksProps {
  width?: number;
  height?: number;
  ground?: string;
  blocks?: string[];
}

export const SteppedBlocks: React.FC<SteppedBlocksProps> = ({
  width = 1080,
  height = 900,
  ground = PIGMENT.prussianSlate,
  blocks = [PIGMENT.slateBlue, PIGMENT.claySand, PIGMENT.ochreSun],
}) => {
  const padX = width * 0.16;
  const baseY = height * 0.82;
  const totalW = width - padX * 2;
  const gap = totalW * 0.06;
  const colW = (totalW - gap * (blocks.length - 1)) / blocks.length;

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
      <rect width={width} height={height} fill={ground} />
      {blocks.map((color, i) => {
        const frac = 0.34 + ((i + 1) / blocks.length) * 0.34;
        const h = height * frac;
        return (
          <rect
            key={i}
            x={padX + i * (colW + gap)}
            y={baseY - h}
            width={colW}
            height={h}
            fill={color}
          />
        );
      })}
    </svg>
  );
};

export interface QuietEmblemProps {
  width?: number;
  height?: number;
  primary?: string;
  secondary?: string;
  accent?: string;
}

export const QuietEmblem: React.FC<QuietEmblemProps> = ({
  width = 200,
  height = 110,
  primary = PIGMENT.botanicalOlive,
  secondary = PIGMENT.claySand,
  accent = PIGMENT.ochreSun,
}) => (
  <svg width={width} height={height} viewBox="0 0 200 110" style={{ display: 'block' }}>
    <rect x="0" y="62" width="200" height="48" fill={primary} />
    <rect x="0" y="0" width="200" height="62" fill={secondary} />
    <circle cx="100" cy="62" r="30" fill={accent} />
  </svg>
);
