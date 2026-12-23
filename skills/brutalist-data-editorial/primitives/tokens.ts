export const CANVAS = {
  width: 1080,
  height: 1350,
} as const;

export interface EditorialPalette {
  name: string;
  bg: string;
  ink: string;
  highlightBg: string;
  highlightInk: string;
  cardBg: string;
  cardInk: string;
  mutedInk: string;
  shadowColor: string;
  accent: string;
  isDark: boolean;
}

export const PALETTES = {
  coral: {
    name: 'coral',
    bg: '#FF99A4',
    ink: '#0A0A0A',
    highlightBg: '#FC6C7C',
    highlightInk: '#0A0A0A',
    cardBg: '#FFFFFF',
    cardInk: '#0A0A0A',
    mutedInk: '#666666',
    shadowColor: '#000000',
    accent: '#F25C6E',
    isDark: false,
  },
  lavender: {
    name: 'lavender',
    bg: '#B781FF',
    ink: '#0A0A0A',
    highlightBg: '#DCC8F8',
    highlightInk: '#0A0A0A',
    cardBg: '#FFFFFF',
    cardInk: '#0A0A0A',
    mutedInk: '#666666',
    shadowColor: '#000000',
    accent: '#9F5BFF',
    isDark: false,
  },
  lilac: {
    name: 'lilac',
    bg: '#D6B9FE',
    ink: '#0A0A0A',
    highlightBg: '#B480FC',
    highlightInk: '#0A0A0A',
    cardBg: '#FFFFFF',
    cardInk: '#0A0A0A',
    mutedInk: '#666666',
    shadowColor: '#000000',
    accent: '#B781FF',
    isDark: false,
  },
  noir: {
    name: 'noir',
    bg: '#000000',
    ink: '#FFFFFF',
    highlightBg: '#747070',
    highlightInk: '#FFFFFF',
    cardBg: '#FFFFFF',
    cardInk: '#0A0A0A',
    mutedInk: '#666666',
    shadowColor: '#747273',
    accent: '#F27121',
    isDark: true,
  },
  charcoal: {
    name: 'charcoal',
    bg: '#404040',
    ink: '#FFFFFF',
    highlightBg: '#6E6E6E',
    highlightInk: '#FFFFFF',
    cardBg: '#FFFFFF',
    cardInk: '#0A0A0A',
    mutedInk: '#666666',
    shadowColor: '#000000',
    accent: '#F27121',
    isDark: true,
  },
  cobalt: {
    name: 'cobalt',
    bg: '#6FA8FF',
    ink: '#0A0A0A',
    highlightBg: '#C7DFFF',
    highlightInk: '#0A0A0A',
    cardBg: '#FFFFFF',
    cardInk: '#0A0A0A',
    mutedInk: '#666666',
    shadowColor: '#000000',
    accent: '#2D6CDF',
    isDark: false,
  },
  ice: {
    name: 'ice',
    bg: '#C7DFFF',
    ink: '#0A0A0A',
    highlightBg: '#6FA8FF',
    highlightInk: '#0A0A0A',
    cardBg: '#FFFFFF',
    cardInk: '#0A0A0A',
    mutedInk: '#666666',
    shadowColor: '#000000',
    accent: '#4F8DF7',
    isDark: false,
  },
  mint: {
    name: 'mint',
    bg: '#6BE3A4',
    ink: '#0A0A0A',
    highlightBg: '#B9F3D4',
    highlightInk: '#0A0A0A',
    cardBg: '#FFFFFF',
    cardInk: '#0A0A0A',
    mutedInk: '#666666',
    shadowColor: '#000000',
    accent: '#18A96B',
    isDark: false,
  },
  sage: {
    name: 'sage',
    bg: '#B9F3D4',
    ink: '#0A0A0A',
    highlightBg: '#6BE3A4',
    highlightInk: '#0A0A0A',
    cardBg: '#FFFFFF',
    cardInk: '#0A0A0A',
    mutedInk: '#666666',
    shadowColor: '#000000',
    accent: '#25B878',
    isDark: false,
  },
  amber: {
    name: 'amber',
    bg: '#FFB84D',
    ink: '#0A0A0A',
    highlightBg: '#FFE0A3',
    highlightInk: '#0A0A0A',
    cardBg: '#FFFFFF',
    cardInk: '#0A0A0A',
    mutedInk: '#666666',
    shadowColor: '#000000',
    accent: '#E07A16',
    isDark: false,
  },
  butter: {
    name: 'butter',
    bg: '#FFE0A3',
    ink: '#0A0A0A',
    highlightBg: '#FFB84D',
    highlightInk: '#0A0A0A',
    cardBg: '#FFFFFF',
    cardInk: '#0A0A0A',
    mutedInk: '#666666',
    shadowColor: '#000000',
    accent: '#F59E0B',
    isDark: false,
  },
} as const satisfies Record<string, EditorialPalette>;

export type PaletteKey = keyof typeof PALETTES;

export const SERIES_COLORS = [
  '#4FA8E8',
  '#9B6CF6',
  '#F25C6E',
  '#F2B705',
  '#22A06B',
  '#F27121',
] as const;

export const FONTS = {
  sans: '"Inter", "Neue Haas Grotesk Display Pro", "Helvetica Neue", Arial, sans-serif',
  eyebrow: '"Inter", "Helvetica Neue", Arial, sans-serif',
  mono: '"Menlo", "Monaco", "Consolas", ui-monospace, monospace',
} as const;

export const SPACE = {
  marginX: 72,
  cardMarginLeft: 64,
  cardMarginRight: 76,
  eyebrowTop: 56,
  gapHeadlineCard: 56,
} as const;

export const SHADOW = {
  standard: { x: 16, y: 16 },
  heavy: { x: 18, y: 24 },
  dark: { x: 20, y: 20 },
} as const;

export const FONT_STYLESHEET = `
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: #000; }
`;
