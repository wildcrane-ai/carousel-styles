export type AspectRatio = '4:5' | '3:4';
export type SurfaceTone = 'paper' | 'dark' | 'color';
export type ScriptMode = 'en' | 'zh';

export const CANVAS: Record<AspectRatio, { width: number; height: number }> = {
  '4:5': { width: 1080, height: 1350 },
  '3:4': { width: 1080, height: 1440 },
};

export const COLORS = {
  paper: '#F4EFEB',
  obsidian: '#000000',
  darkPlate: '#0E0E0F',
  inkOnLight: '#000000',
  inkOnDark: '#FFFFFF',
  numeralAccent: '#FE592B',
  coverTones: {
    sage: '#9BA87C',
    slate: '#8F9FA8',
    ochre: '#C7AE7E',
    clay: '#BE8F7E',
  },
} as const;

export const FONTS = {
  en: {
    displaySerif: "'IBM Plex Serif', Georgia, serif",
    proseSerif: "'IBM Plex Serif', Georgia, serif",
    inlineSans: "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif",
    condensedSans: "'Barlow Condensed', 'Arial Narrow', sans-serif",
  },
  zh: {
    displaySerif: "'Noto Serif SC', 'Songti SC', 'STSong', 'IBM Plex Serif', serif",
    proseSerif: "'Noto Serif SC', 'Songti SC', 'STSong', 'IBM Plex Serif', serif",
    inlineSans: "'Source Han Sans CN', 'Noto Sans SC', 'PingFang SC', 'IBM Plex Sans', sans-serif",
    condensedSans: "'Source Han Sans CN', 'Noto Sans SC', 'PingFang SC', 'Barlow Condensed', sans-serif",
  },
} as const;

export const LAYOUT = {
  railLeft: 80,
  railRight: 80,
  proseMaxWidth: 910,
  topAnchor: 132,
  splitTextTop: 48,
  bottomSafe: 76,
  proseToDisplayGap: 62,
  headingToProseGap: 40,
  quoteToAttributionGap: 96,
} as const;

export const TYPE_SCALE = {
  en: {
    coverH1: { fontSize: 74, lineHeight: 1.15, letterSpacing: '-0.02em' },
    coverH1Centered: { fontSize: 60, lineHeight: 1.18, letterSpacing: '-0.015em' },
    coverDeck: { fontSize: 32, lineHeight: 1.3, letterSpacing: '0em' },
    coverByline: { fontSize: 27, lineHeight: 1.15, letterSpacing: '0.08em' },
    prose: { fontSize: 44, lineHeight: 1.38, letterSpacing: '-0.008em' },
    proseCompact: { fontSize: 41, lineHeight: 1.36, letterSpacing: '-0.008em' },
    proseInlineScale: 0.93,
    displayLead: { fontSize: 70, lineHeight: 1.22, letterSpacing: '-0.018em' },
    pullQuote: { fontSize: 68, lineHeight: 1.24, letterSpacing: '-0.015em' },
    displayPunchScale: 1.04,
    numberedTitle: { fontSize: 64, lineHeight: 1.1, letterSpacing: '-0.01em' },
    quoteName: { fontSize: 36, lineHeight: 1.18, letterSpacing: '0.08em' },
    quoteSource: { fontSize: 28, lineHeight: 1.25, letterSpacing: '0em' },
  },
  zh: {
    coverH1: { fontSize: 68, lineHeight: 1.22, letterSpacing: '-0.01em' },
    coverH1Centered: { fontSize: 58, lineHeight: 1.26, letterSpacing: '-0.01em' },
    coverDeck: { fontSize: 31, lineHeight: 1.4, letterSpacing: '0.01em' },
    coverByline: { fontSize: 25, lineHeight: 1.2, letterSpacing: '0.08em' },
    prose: { fontSize: 42, lineHeight: 1.48, letterSpacing: '0.01em' },
    proseCompact: { fontSize: 40, lineHeight: 1.46, letterSpacing: '0.01em' },
    proseInlineScale: 0.94,
    displayLead: { fontSize: 64, lineHeight: 1.34, letterSpacing: '-0.01em' },
    pullQuote: { fontSize: 62, lineHeight: 1.36, letterSpacing: '-0.01em' },
    displayPunchScale: 1.01,
    numberedTitle: { fontSize: 56, lineHeight: 1.18, letterSpacing: '-0.02em' },
    quoteName: { fontSize: 32, lineHeight: 1.25, letterSpacing: '0.08em' },
    quoteSource: { fontSize: 26, lineHeight: 1.35, letterSpacing: '0.01em' },
  },
} as const;
