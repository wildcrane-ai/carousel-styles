export type AspectRatioKey = '4:5' | '3:4'

export const CANVAS_SIZES: Record<AspectRatioKey, { width: number; height: number }> = {
  '4:5': { width: 1080, height: 1350 },
  '3:4': { width: 1080, height: 1440 },
}

export const FONTS = {
  sans: '"SF Pro Display", "Inter", "Plus Jakarta Sans", "Helvetica Neue", "PingFang SC", "Noto Sans CJK SC", system-ui, sans-serif',
  mono: '"SF Mono", "JetBrains Mono", "Menlo", "Consolas", ui-monospace, monospace',
} as const

export const NEUTRALS = {
  canvas: '#F7F8FA',
  canvasPure: '#FFFFFF',
  tray: '#EEF1F6',
  card: '#FFFFFF',
  ink: '#181E27',
  inkMuted: '#475569',
  inkSubtle: '#64748B',
  border: '#CBD5E1',
  hairline: '#E2E8F0',
  matrixBlue: '#4F8DF5',
} as const

export const ACCENTS = {
  headerBar: '#2CC08B',
  highlightPill: '#3BB885',
  forwardFlow: '#12A150',
  returnFlow: '#EB5757',
  neutralFlow: '#64748B',
  lifeline: '#F97316',
} as const

export type SemanticTone = 'orange' | 'cobalt' | 'violet' | 'emerald' | 'amber' | 'rose'

export interface ToneScale {
  header: string
  tint: string
  border: string
  ink: string
  chipBg: string
}

export const TONES: Record<SemanticTone, ToneScale> = {
  orange: {
    header: '#FF742E',
    tint: '#FFF1E6',
    border: '#F98C4E',
    ink: '#9A3412',
    chipBg: '#FFE2CC',
  },
  cobalt: {
    header: '#2F7CF6',
    tint: '#EAF2FF',
    border: '#609EF8',
    ink: '#1D4ED8',
    chipBg: '#D7E7FF',
  },
  violet: {
    header: '#7C3AED',
    tint: '#F3EEFF',
    border: '#A78BFA',
    ink: '#5B21B6',
    chipBg: '#E6DCFF',
  },
  emerald: {
    header: '#00AD50',
    tint: '#E7FBF0',
    border: '#34C77B',
    ink: '#065F46',
    chipBg: '#CFF5DF',
  },
  amber: {
    header: '#F59E0B',
    tint: '#FEF6DC',
    border: '#FBBF24',
    ink: '#92400E',
    chipBg: '#FDE8B0',
  },
  rose: {
    header: '#E11D64',
    tint: '#FCE8F1',
    border: '#F472A5',
    ink: '#9D174D',
    chipBg: '#FAD1E3',
  },
}

export const LAYOUT = {
  padX: 44,
  padTop: 38,
  padBottom: 32,
  gutter: 20,
  radiusPanel: 18,
  radiusBox: 12,
  radiusPill: 10,
} as const
