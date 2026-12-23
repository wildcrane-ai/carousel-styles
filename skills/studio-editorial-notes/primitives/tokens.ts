export const CANVAS_PRESETS = {
  portrait45: { width: 1080, height: 1350 },
  portrait34: { width: 1080, height: 1440 },
  square11: { width: 1080, height: 1080 },
} as const;

export const PALETTE = {
  // Surfaces (smooth warm alabaster, zero grain)
  canvas: '#F9F8F6',
  splitMuted: '#EFEFEF',
  cardWhite: '#FFFFFF',
  cardElevated: '#FEFEFE',
  cardWarmSand: '#F6F0E4',
  cardDark: '#161B21',

  // Ink
  ink: '#101010',
  inkSecondary: '#4A4B4B',
  inkMuted: '#626363',
  inkFaint: '#9A9A98',

  // Dividers & borders
  dividerWarm: '#E4E3E2',
  dividerCool: '#E6EAF0',
  cardStroke: 'rgba(16, 16, 16, 0.08)',
  barTrack: '#E3DED3',
  barMuted: '#A8A59E',

  // Signature accents
  vermilion: '#D83428',
  vermilionDeep: '#C92F24',
  iceBlue: '#C5DDF8',
  iceBluePill: '#C8E5FC',
  selectionBlue: '#0870F4',
  cobaltText: '#0251B7',

  // Optional cool accent swap (see references/tokens.md)
  cobaltAccent: '#2563EB',
} as const;

export const FONTS = {
  sans: "'Inter', 'Helvetica Neue', Arial, -apple-system, BlinkMacSystemFont, sans-serif",
  mono: "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
} as const;

export const TYPE_SCALE = {
  coverDisplay: {
    fontSize: 112,
    fontWeight: 700,
    lineHeight: 1.12,
    letterSpacing: '-0.04em',
  },
  coverSubtitle: {
    fontSize: 58,
    fontWeight: 600,
    lineHeight: 1.16,
    letterSpacing: '-0.025em',
  },
  slideHeadline: {
    fontSize: 100,
    fontWeight: 700,
    lineHeight: 1.06,
    letterSpacing: '-0.036em',
  },
  sectionTitle: {
    fontSize: 48,
    fontWeight: 700,
    lineHeight: 1.12,
    letterSpacing: '-0.025em',
  },
  progressLabel: {
    fontSize: 50,
    fontWeight: 600,
    lineHeight: 1.16,
    letterSpacing: '-0.022em',
  },
  listItem: {
    fontSize: 66,
    fontWeight: 500,
    lineHeight: 1.14,
    letterSpacing: '-0.026em',
  },
  body: {
    fontSize: 52,
    fontWeight: 600,
    lineHeight: 1.24,
    letterSpacing: '-0.02em',
  },
  bodyMedium: {
    fontSize: 52,
    fontWeight: 600,
    lineHeight: 1.24,
    letterSpacing: '-0.02em',
  },
  framingCopy: {
    fontSize: 50,
    fontWeight: 600,
    lineHeight: 1.18,
    letterSpacing: '-0.024em',
  },
  aside: {
    fontSize: 44,
    fontWeight: 400,
    fontStyle: 'italic' as const,
    lineHeight: 1.28,
    letterSpacing: '-0.015em',
  },
  monoKicker: {
    fontSize: 38,
    fontWeight: 600,
    lineHeight: 1.22,
    letterSpacing: '-0.014em',
  },
  monoNote: {
    fontSize: 42,
    fontWeight: 700,
    lineHeight: 1.28,
    letterSpacing: '-0.016em',
  },
  monoIndex: {
    fontSize: 32,
    fontWeight: 700,
    lineHeight: 1,
    letterSpacing: '0.01em',
  },
  pill: {
    fontSize: 24,
    fontWeight: 700,
    lineHeight: 1,
    letterSpacing: '0.05em',
  },
  caption: {
    fontSize: 28,
    fontWeight: 500,
    lineHeight: 1.3,
    letterSpacing: '-0.01em',
  },
} as const;

export const SPACE = {
  marginX: 84,
  marginTopStructured: 84,
  marginTopMinimal: 140,
  marginBottom: 80,
  gutter: 24,
} as const;

export const RADII = {
  highlight: 0,
  cardFloating: 18,
  cardStage: 20,
  cardTradeOff: 24,
  pill: 999,
} as const;

export const SHADOWS = {
  floating: '0 22px 48px rgba(16, 16, 16, 0.11), 0 6px 16px rgba(16, 16, 16, 0.05)',
  cardSoft: '0 14px 34px rgba(16, 16, 16, 0.07), 0 3px 10px rgba(16, 16, 16, 0.03)',
  pillSubtle: '0 2px 8px rgba(16, 16, 16, 0.06)',
} as const;
