export const KANSO_CANVAS = {
  portrait34: { width: 1080, height: 1440 },
  portrait45: { width: 1080, height: 1350 },
} as const;

export const KANSO_COLORS = {
  canvasPure: '#FFFFFF',
  canvasWarm: '#FAF8F5',
  canvasDark: '#000000',
  inkPrimary: '#0E0E0E',
  inkSecondary: '#4A4A4A',
  inkInverse: '#FFFFFF',
  accentCrimson: '#BC2623',
  accentCrimsonOnDark: '#DE3D38',
  surfaceMuted: '#F3F2F0',
  surfaceCharcoal: '#161616',
  gridRule: 'rgba(14, 14, 14, 0.08)',
  gridRuleCrimson: 'rgba(188, 38, 35, 0.11)',
  gridAccent: 'rgba(188, 38, 35, 0.42)',
  hairlineMuted: 'rgba(14, 14, 14, 0.14)',
} as const;

export const KANSO_SPACING = {
  marginX: 64,
  marginTop: 56,
  marginBottom: 56,
  contentWidth: 952,
  bentoGap: 12,
  plateGap: 8,
} as const;

export const KANSO_RADII = {
  bento: 16,
  plate: 0,
  circle: 9999,
} as const;

export const KANSO_FONTS = {
  sans: "'KansoSans', 'KansoCJK', sans-serif",
  cjk: "'KansoCJK', 'KansoSans', sans-serif",
} as const;
