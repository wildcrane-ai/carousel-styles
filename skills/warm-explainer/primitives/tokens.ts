/** Design tokens and marker geometry helpers for the warm-explainer editorial style. */

export const COLORS = {
  // Surfaces & paper
  paper: '#F6F3EC',
  paperWarm: '#EFEAE0',
  surfaceWhite: '#FFFFFF',
  calloutBg: 'rgba(232, 227, 216, 0.92)',
  gridRule: 'rgba(28, 27, 25, 0.045)',

  // Typography ink
  ink: '#1C1B19',
  muted: '#77746D',
  inkFaint: 'rgba(28, 27, 25, 0.12)',

  // Signature hand-drawn editorial accent (max 2 appearances per page)
  clay: '#D9775A',

  // Desaturated watercolor data wash hues (one semantic meaning each)
  watercolor: {
    stone: '#D3CCBD',
    lavender: '#9C93E8',
    sky: '#78AADB',
    amber: '#EDB04A',
    sage: '#8DAF6E',
  },

  // Calm tinted card surface for takeaways or highlights
  sageCard: '#6E9E86',
} as const;

export const FONTS = {
  serif: "'Source Serif 4', 'Songti SC', 'Noto Serif SC', 'STSong', Georgia, serif",
  sans: "Inter, 'PingFang SC', 'Noto Sans SC', 'Hiragino Sans GB', system-ui, sans-serif",
} as const;

export const CANVAS = {
  ratio4x5: { width: 1080, height: 1350 },
  ratio3x4: { width: 1080, height: 1440 },
} as const;

export const SHADOWS = {
  softCard: '0 20px 50px rgba(28, 27, 25, 0.07)',
  elevatedCard: '0 18px 44px rgba(28, 27, 25, 0.10)',
  compactNode: '0 14px 34px rgba(28, 27, 25, 0.09)',
} as const;

export const GRID = {
  marginX: 72,
  topPad: 80,
  bottomPad: 70,
  ruleSize: 45,
} as const;

/** Generate control points for a slightly asymmetrical hand-drawn marker oval around (cx, cy). */
export function makeMarkerRingPoints(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  steps = 15,
): [number, number][] {
  return Array.from({ length: steps }, (_, i) => {
    const a = -2.5 + (i / (steps - 1)) * (Math.PI * 2 + 0.6);
    return [
      Math.round((cx + Math.cos(a) * (rx + i * 1.4)) * 10) / 10,
      Math.round((cy + Math.sin(a) * (ry + i * 0.5)) * 10) / 10,
    ];
  });
}

/** Generate control points for a gentle hand-drawn felt-marker underline from x1 to x2. */
export function makeMarkerUnderlinePoints(
  x1: number,
  x2: number,
  y: number,
  arch = -7,
  steps = 7,
): [number, number][] {
  return Array.from({ length: steps }, (_, i) => {
    const u = i / (steps - 1);
    const x = x1 + (x2 - x1) * u;
    const curve = Math.sin(u * Math.PI) * arch + Math.sin(u * Math.PI * 2) * 1.5;
    return [Math.round(x * 10) / 10, Math.round((y + curve) * 10) / 10];
  });
}

/** Generate control points for a hand-drawn margin bracket spanning y1..y2. */
export function makeMarkerBracketPoints(
  x: number,
  y1: number,
  y2: number,
  side: 'left' | 'right' = 'left',
  depth = 18,
): [number, number][] {
  const dir = side === 'left' ? 1 : -1;
  const mid = (y1 + y2) / 2;
  return [
    [x + dir * depth, y1],
    [x + dir * 4, y1 + 8],
    [x, mid - (y2 - y1) * 0.16],
    [x - dir * 3, mid],
    [x, mid + (y2 - y1) * 0.16],
    [x + dir * 4, y2 - 8],
    [x + dir * depth, y2],
  ];
}
