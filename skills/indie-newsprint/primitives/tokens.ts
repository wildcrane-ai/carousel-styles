export const CANVAS = {
  ratio3x4: { width: 1080, height: 1440 },
  ratio4x5: { width: 1080, height: 1350 },
} as const;

export type AspectKey = keyof typeof CANVAS;
export type PaperSurface = 'newsprint' | 'warmStock' | 'photo';
export type EditorialLang = 'en' | 'zh';

export const COLORS = {
  newsprint: '#EBEAE7',
  warmStock: '#F3F1EC',
  cardWhite: '#FFFFFF',
  ink: '#181715',
  inkBody: '#201F1C',
  inkMuted: '#5B5954',
  rule: '#181715',
  ruleSoft: 'rgba(24, 23, 21, 0.22)',
  white: '#FFFFFF',
  whiteSoft: 'rgba(255, 255, 255, 0.88)',
  whiteRule: 'rgba(255, 255, 255, 0.86)',
  scrimTop:
    'linear-gradient(180deg, rgba(14, 14, 13, 0.62) 0%, rgba(14, 14, 13, 0.34) 44%, rgba(14, 14, 13, 0.14) 72%, rgba(14, 14, 13, 0.48) 100%)',
  scrimBottom:
    'linear-gradient(180deg, rgba(14, 14, 13, 0.36) 0%, rgba(14, 14, 13, 0.08) 38%, rgba(14, 14, 13, 0.56) 72%, rgba(14, 14, 13, 0.78) 100%)',
} as const;

export const ACCENTS = {
  marigold: { bg: '#EFC24B', ink: '#181715', brush: '#DF9E1D' },
  tangerine: { bg: '#EA7D24', ink: '#FFFFFF', brush: '#EA7D24' },
  forest: { bg: '#2F5D4E', ink: '#F5F3EE', brush: '#2F5D4E' },
  sky: { bg: '#84CFE9', ink: '#181715', brush: '#2C8EB3' },
  terracotta: { bg: '#D6694A', ink: '#FFFFFF', brush: '#D6694A' },
  sage: { bg: '#A5C2A2', ink: '#181715', brush: '#5D855A' },
} as const;

export type AccentKey = keyof typeof ACCENTS;

export const FONTS = {
  serif: {
    en: '"Newsreader", Georgia, "Times New Roman", serif',
    zh: '"Newsreader", "Source Han Serif SC", "Songti SC", "Noto Serif CJK SC", Georgia, serif',
  },
  sans: {
    en: '"Inter", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
    zh: '"Inter", "PingFang SC", "Noto Sans CJK SC", "Source Han Sans CN", sans-serif',
  },
  condensed: {
    en: '"Barlow Condensed", "Arial Narrow", "Helvetica Neue", sans-serif',
    zh: '"Barlow Condensed", "PingFang SC", "Noto Sans CJK SC", "Source Han Sans CN", sans-serif',
  },
} as const;

export const GRID = {
  marginX: 104,
  contentWidth: 872,
  topY: 96,
  bottomY: 92,
  ruleWeight: 2,
  borderWeight: 2,
  radius: 0,
} as const;
