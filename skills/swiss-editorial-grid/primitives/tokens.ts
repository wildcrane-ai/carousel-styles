export const CANVAS = {
  ig45: { width: 1080, height: 1350 },
  xhs34: { width: 1080, height: 1440 },
} as const;

export const COLORS = {
  canvas: "#FFFFFF",
  inkPrimary: "#0A0A0A",
  inkMuted: "#737373",
  inkSubtle: "#9A9A9A",
  surfaceMuted: "#F7F7F7",
  surfaceSubtle: "#FAFAFA",
  borderHairline: "#E5E5E5",
  photoInk: "#FFFFFF",
  photoInkMuted: "rgba(255, 255, 255, 0.78)",
  photoScrim:
    "linear-gradient(to top, rgba(0, 0, 0, 0.44) 0%, rgba(0, 0, 0, 0) 36%)",
} as const;

export const FONT_STACK = {
  sans: '"Helvetica Neue", "Inter", "PingFang SC", "Noto Sans SC", "Hiragino Sans GB", "Source Han Sans SC", -apple-system, BlinkMacSystemFont, sans-serif',
  mono: '"JetBrains Mono", "SF Mono", "PingFang SC", monospace',
} as const;

export const SPACE = {
  marginX: 44,
  marginXWide: 52,
  railLeftPct: "27%",
  splitLeftPct: "45%",
  xs: 12,
  sm: 16,
  md: 28,
  lg: 36,
  xl: 48,
  xxl: 72,
} as const;

export const RADIUS = {
  dualCard: 44,
  stageCard: 32,
  gridTile: 28,
  bleedTile: 24,
  framedCard: 22,
  control: 10,
  pill: 9999,
} as const;

export const SHADOW = {
  framedCard: "0 20px 56px rgba(0, 0, 0, 0.08), 0 2px 10px rgba(0, 0, 0, 0.04)",
  subtle: "0 2px 8px rgba(0, 0, 0, 0.05)",
} as const;

export const TYPE = {
  coverHeadlineZh: {
    fontSize: 80,
    fontWeight: 400,
    lineHeight: 1.14,
    letterSpacing: "-0.025em",
  },
  coverHeadlineEn: {
    fontSize: 88,
    fontWeight: 400,
    lineHeight: 1.04,
    letterSpacing: "-0.045em",
  },
  numberedHeaderZh: {
    fontSize: 72,
    fontWeight: 400,
    lineHeight: 1.12,
    letterSpacing: "-0.02em",
  },
  stepStatementZh: {
    fontSize: 48,
    fontWeight: 400,
    lineHeight: 1.24,
    letterSpacing: "-0.015em",
  },
  splitHeaderZh: {
    fontSize: 33,
    fontWeight: 400,
    lineHeight: 1.3,
    letterSpacing: "-0.01em",
  },
  specKeyZh: {
    fontSize: 31,
    fontWeight: 400,
    lineHeight: 1.3,
    letterSpacing: "0em",
  },
  specBodyZh: {
    fontSize: 31,
    fontWeight: 400,
    lineHeight: 1.48,
    letterSpacing: "-0.005em",
  },
  cornerCaption: {
    fontSize: 28,
    fontWeight: 400,
    lineHeight: 1.2,
    letterSpacing: "-0.01em",
  },
  cornerCaptionCompact: {
    fontSize: 22,
    fontWeight: 400,
    lineHeight: 1.2,
    letterSpacing: "0em",
  },
  wordmark: {
    fontSize: 28,
    lineHeight: 1,
    letterSpacing: "-0.03em",
  },
} as const;
