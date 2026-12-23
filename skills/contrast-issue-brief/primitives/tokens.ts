export const RATIO_3_4 = { width: 1080, height: 1440 } as const;
export const RATIO_4_5 = { width: 1080, height: 1350 } as const;

export const PALETTE = {
  obsidian: '#0B0B0B',
  pureBlack: '#000000',
  skyWash: '#1B3E66',
  skyWashTeal: '#173D3B',
  skyWashIndigo: '#252E4A',
  inkPrimary: '#F7F7F5',
  inkBody: '#ECECE8',
  inkMuted: 'rgba(247, 247, 245, 0.68)',
  signalGold: '#F5C419',
  hairline: 'rgba(255, 255, 255, 0.18)',
} as const;

export type GroundTone = 'obsidian' | 'pureBlack';

export const FONTS = {
  sans: "'Helvetica Neue', 'Inter', 'Noto Sans CJK SC', 'PingFang SC', 'Hiragino Sans GB', sans-serif",
} as const;

export const LAYOUT = {
  marginX: 72,
  topPad: 96,
  coverTopPad: 128,
  bottomPad: 72,
  diptychGap: 18,
} as const;

export const SHADOWS = {
  photoText: '0 2px 14px rgba(0, 0, 0, 0.65)',
} as const;
