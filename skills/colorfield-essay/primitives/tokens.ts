export type RatioKey = '4:5' | '3:4';

export const CANVAS_SIZE: Record<RatioKey, { width: number; height: number; coverStageHeight: number; coverBandHeight: number }> = {
  '4:5': {
    width: 1080,
    height: 1350,
    coverStageHeight: 900,
    coverBandHeight: 450,
  },
  '3:4': {
    width: 1080,
    height: 1440,
    coverStageHeight: 940,
    coverBandHeight: 500,
  },
};

export const PAPER = {
  parchment: '#F4EADE',
  sandBlush: '#E5D0BF',
  warmOat: '#EBE0D2',
  sageMist: '#DDE3D7',
  slateLinen: '#DEE4E6',
} as const;

export const INK = {
  primary: '#2F2C2D',
  muted: '#635D5A',
  hairline: 'rgba(47, 44, 45, 0.34)',
  inverted: '#F4EADE',
  hairlineInverted: 'rgba(244, 234, 222, 0.36)',
} as const;

export const PIGMENT = {
  oxblood: '#8D3332',
  slateBlue: '#AEC2CB',
  ochreSun: '#E8CF8E',
  claySand: '#D9C0AE',
  dustyMauve: '#C6A4A8',
  paleRose: '#DBC1C1',
  botanicalOlive: '#4B5E4E',
  prussianSlate: '#4A6373',
  burntOchre: '#B87846',
  mutedPlum: '#6E4B5A',
} as const;

export const FONT_FAMILY = {
  essay: "'Plus Jakarta Sans', 'Avenir Next', 'PingFang SC', 'Source Han Sans SC', 'Noto Sans SC', 'Hiragino Sans GB', sans-serif",
  cjk: "'PingFang SC', 'Source Han Sans SC', 'Noto Sans SC', 'Hiragino Sans GB', 'Plus Jakarta Sans', sans-serif",
} as const;

export const TYPE_SCALE = {
  coverTitle: {
    fontSize: 64,
    fontWeight: 600,
    lineHeight: 1.38,
    letterSpacing: '-0.02em',
  },
  body: {
    fontSize: 47,
    fontWeight: 500,
    lineHeight: 1.72,
    letterSpacing: '-0.012em',
  },
  index: {
    fontSize: 48,
    fontWeight: 600,
    lineHeight: 1.2,
    letterSpacing: '-0.01em',
  },
  secondaryBody: {
    fontSize: 43,
    fontWeight: 500,
    lineHeight: 1.72,
    letterSpacing: '-0.01em',
  },
  closing: {
    fontSize: 48,
    fontWeight: 500,
    lineHeight: 1.7,
    letterSpacing: '-0.012em',
  },
  cjkCoverTitle: {
    fontSize: 58,
    fontWeight: 600,
    lineHeight: 1.42,
    letterSpacing: '0.02em',
  },
  cjkBody: {
    fontSize: 44,
    fontWeight: 500,
    lineHeight: 1.82,
    letterSpacing: '0.025em',
  },
} as const;

export const LAYOUT = {
  bodyMaxWidth: 780,
  closingMaxWidth: 730,
  coverTitleMaxWidth: 860,
  insetMarginX: 112,
  insetMarginTop: 112,
  insetMarginBottom: 44,
  indexGap: 34,
  hairlineWidth: 56,
  hairlineGap: 48,
} as const;

export const BASE_RESET_CSS = '* { box-sizing: border-box; margin: 0; padding: 0; }';
