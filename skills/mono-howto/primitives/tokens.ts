export type AspectPreset = '4:5' | '3:4';
export type Polarity = 'dark' | 'light';

export const CANVAS: Record<AspectPreset, { width: number; height: number }> = {
  '4:5': { width: 1080, height: 1350 },
  '3:4': { width: 1080, height: 1440 },
};

export const COLORS = {
  black: '#000000',
  white: '#FFFFFF',
  mutedOnLight: '#6B6B6B',
  mutedOnDark: '#A3A3A3',
  footnoteOnLight: '#8E8E8E',
  footnoteOnDark: '#7A7A7A',
  hairlineOnLight: '#E5E5E5',
  hairlineOnDark: '#262626',
  surfaceOnLight: '#F7F7F7',
  surfaceOnDark: '#121212',
  placeholderDark: '#262626',
  placeholderLight: '#EAEAEA',
  /** Motion-only accent: cursor click ripple & active focus highlight. Never use for static headings or decorative badges. */
  signal: '#DD4F1E',
  signalTint: 'rgba(221, 79, 30, 0.11)',
  signalBorder: 'rgba(221, 79, 30, 0.34)',
  elevatedShadow: '0 14px 44px rgba(0, 0, 0, 0.08)',
  elevatedBorder: 'rgba(0, 0, 0, 0.06)',
} as const;

export const FONT = {
  family: '"Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif',
  weight: 430,
  letterSpacing: '-0.025em',
  bodyLetterSpacing: '-0.015em',
  labelLetterSpacing: '-0.005em',
  lineHeight: 1.24,
  displayLineHeight: 1.07,
  underlineOffset: 9,
} as const;

export const TYPE_SCALE = {
  display: 84,
  headline: 72,
  standard: 60,
  body: 42,
  label: 30,
  footnote: 24,
} as const;

export const LAYOUT = {
  marginX: 60,
  contentWidth: 960,
  ruleThickness: 3,
  subtleRuleThickness: 1,
  elevatedRadius: 24,
  topAnchor: 76,
  footerBottom: 98,
} as const;

export const MOTION = {
  focusLoopSeconds: 4,
  focusStillSeconds: 2.0,
  driftLoopSeconds: 8,
  driftStillSeconds: 4.0,
  maxVideoLoopSeconds: 12,
  fps: 30,
} as const;
