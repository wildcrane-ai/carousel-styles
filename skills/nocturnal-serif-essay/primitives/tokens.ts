export interface CanvasSize {
  width: number
  height: number
}

export const CANVAS_4_5: CanvasSize = { width: 1080, height: 1350 }
export const CANVAS_3_4: CanvasSize = { width: 1080, height: 1440 }

export const COLORS = {
  bgCanvas: '#000000',
  bgMatte: '#000000',
  inkPrimary: '#F5F4F0',
  inkBright: '#FFFFFF',
  inkSecondary: '#E4E2DC',
  inkMuted: '#D6D4CE',
  borderHairline: 'rgba(255, 255, 255, 0.16)',
  borderSpecimen: 'rgba(255, 255, 255, 0.12)',
  platePaper: '#F4F2EC',
  plateDark: '#050505',
} as const

export const FONTS = {
  serif: "'EB Garamond', 'Garamond', 'Hoefler Text', 'Georgia', 'Songti SC', 'Noto Serif CJK SC', serif",
} as const

export const TYPE = {
  display: { size: 96, lineHeight: 1.06, tracking: '-0.015em', weight: 400 },
  coverSubtitle: { size: 42, lineHeight: 1.32, tracking: '-0.004em', weight: 400 },
  specimenTitle: { size: 80, lineHeight: 1.06, tracking: '-0.015em', weight: 400 },
  quote: { size: 64, lineHeight: 1.28, tracking: '-0.006em', weight: 400 },
  aphorism: { size: 62, lineHeight: 1.3, tracking: '-0.008em', weight: 400 },
  lead: { size: 58, lineHeight: 1.16, tracking: '-0.01em', weight: 400 },
  closing: { size: 45, lineHeight: 1.32, tracking: '-0.005em', weight: 400 },
  body: { size: 41, lineHeight: 1.38, tracking: '-0.002em', weight: 400 },
  compact: { size: 37, lineHeight: 1.34, tracking: '0em', weight: 400 },
  metaItalic: { size: 39, lineHeight: 1.3, tracking: '0em', weight: 400 },
  caption: { size: 30, lineHeight: 1.36, tracking: '0em', weight: 400 },
} as const

export const SPACE = {
  marginX: 92,
  marginY: 96,
  marginYTall: 120,
  paragraphGap: 36,
  compactGap: 26,
  headingGap: 46,
  plateMattePad: 14,
} as const
