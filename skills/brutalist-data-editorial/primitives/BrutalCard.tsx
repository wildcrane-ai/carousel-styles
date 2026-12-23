import React from 'react';
import { PALETTES, PaletteKey, SHADOW } from './tokens';

export interface BrutalCardProps {
  palette: PaletteKey;
  shadowPreset?: keyof typeof SHADOW;
  padding?: string | number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function BrutalCard({
  palette,
  shadowPreset,
  padding = '36px 44px 28px',
  children,
  style,
}: BrutalCardProps) {
  const theme = PALETTES[palette];
  const resolvedPreset = shadowPreset ?? (palette === 'noir' ? 'dark' : 'standard');
  const offset = SHADOW[resolvedPreset];

  return (
    <div
      style={{
        backgroundColor: theme.cardBg,
        color: theme.cardInk,
        borderRadius: 0,
        border: 'none',
        boxShadow: `${offset.x}px ${offset.y}px 0px 0px ${theme.shadowColor}`,
        padding,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export interface RoundedPlotBoxProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function RoundedPlotBox({ children, style }: RoundedPlotBoxProps) {
  return (
    <div
      style={{
        border: '1.5px solid #B3B3B3',
        borderRadius: 22,
        backgroundColor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
