export type PaperTone = 'grey' | 'white' | 'charcoal';
export type EditorialLang = 'zh' | 'en';

export const CANVAS = {
  ratio4x5: { width: 1080, height: 1350 },
  ratio3x4: { width: 1080, height: 1440 },
} as const;

export const COLORS = {
  // Paper bases (always paired with tactile grain scan overlays in PaperPage)
  paperGrey: '#EFEFED',
  paperWhite: '#FAF9F7',
  paperCharcoal: '#1B1B1A',

  // Primary & muted inks
  ink: '#111110',
  inkSoft: '#262624',
  muted: '#6B6A65',
  footnote: '#8A8985',

  // Reversed inks on charcoal paper or photo scrims
  paperInk: '#F5F4F0',
  paperMuted: 'rgba(245, 244, 240, 0.80)',
  paperFoot: 'rgba(245, 244, 240, 0.72)',

  // Minimal print hairlines (never decorative card borders)
  hairline: 'rgba(17, 17, 16, 0.14)',
  hairlineStrong: 'rgba(17, 17, 16, 0.28)',
  hairlineSolid: '#111110',
  hairlineDark: 'rgba(245, 244, 240, 0.18)',

  // Monochrome highlight map palette
  mapBase: '#D9D9D7',
  mapHighlight: '#111110',

  // Photo scrims
  photoScrim:
    'linear-gradient(180deg, rgba(12, 12, 11, 0.42) 0%, rgba(12, 12, 11, 0.50) 50%, rgba(12, 12, 11, 0.72) 100%)',
  photoBottomScrim:
    'linear-gradient(180deg, rgba(12, 12, 11, 0) 58%, rgba(12, 12, 11, 0.68) 100%)',
} as const;

export const FONTS = {
  en: '"Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif',
  zh: '"Inter Tight", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Source Han Sans SC", "Microsoft YaHei", sans-serif',
  serifEn: '"Source Serif 4", Georgia, "Times New Roman", serif',
  serifZh: '"Source Serif 4", "Songti SC", "Noto Serif SC", "Source Han Serif SC", "STSong", serif',
} as const;

export const GRID = {
  padX: 106,
  padTop4x5: 92,
  padTop3x4: 106,
  padBottom4x5: 76,
  padBottom3x4: 86,
  /** Safe floor reserved at bottom so prose keeps >=40px air above brand mark + optional source citation. */
  footerReserve4x5: 172,
  footerReserve3x4: 184,
  /** Narrower horizontal measure for centered dark closing quotes. */
  quotePadX: 192,
} as const;

export const TYPE_SCALE = {
  en: {
    coverDisplay: { fontSize: 60, lineHeight: 1.06, letterSpacing: '-0.032em', fontWeight: 700 },
    photoDisplay: { fontSize: 58, lineHeight: 1.04, letterSpacing: '-0.03em', fontWeight: 700 },
    photoSubtitle: { fontSize: 28, lineHeight: 1.22, letterSpacing: '-0.015em', fontWeight: 700 },
    photoCredit: { fontSize: 16, lineHeight: 1.25, letterSpacing: '0.01em', fontWeight: 600 },
    headline: { fontSize: 50, lineHeight: 1.08, letterSpacing: '-0.03em', fontWeight: 700 },
    statement: { fontSize: 44, lineHeight: 1.10, letterSpacing: '-0.028em', fontWeight: 700 },
    subhead: { fontSize: 33, lineHeight: 1.16, letterSpacing: '-0.02em', fontWeight: 700 },
    dossierLabel: { fontSize: 31, lineHeight: 1.16, letterSpacing: '-0.022em', fontWeight: 700 },
    body: { fontSize: 30, lineHeight: 1.26, letterSpacing: '-0.014em', fontWeight: 400 },
    serifBody: { fontSize: 29, lineHeight: 1.28, letterSpacing: '-0.005em', fontWeight: 400 },
    quote: { fontSize: 60, lineHeight: 1.08, letterSpacing: '-0.032em', fontWeight: 700 },
    inlineQuote: { fontSize: 66, lineHeight: 1.06, letterSpacing: '-0.032em', fontWeight: 700 },
    tag: { fontSize: 26, lineHeight: 1.15, letterSpacing: '-0.01em', fontWeight: 700 },
    kicker: { fontSize: 22, lineHeight: 1.24, letterSpacing: '-0.015em', fontWeight: 700 },
    runningHeader: { fontSize: 18, lineHeight: 1.08, letterSpacing: '-0.02em', fontWeight: 700 },
    runningHeaderInline: { fontSize: 20, lineHeight: 1.16, letterSpacing: '-0.02em', fontWeight: 700 },
    metaStrip: { fontSize: 24, lineHeight: 1.2, letterSpacing: '-0.005em', fontWeight: 700 },
    label: { fontSize: 22, lineHeight: 1.32, letterSpacing: '-0.01em', fontWeight: 600 },
    masthead: { fontSize: 15, lineHeight: 1.2, letterSpacing: '0.45em', fontWeight: 600 },
    footnote: { fontSize: 14, lineHeight: 1.3, letterSpacing: '0.07em', fontWeight: 600 },
    brand: { fontSize: 28, lineHeight: 1, letterSpacing: '-0.03em', fontWeight: 800 },
  },
  zh: {
    coverDisplay: { fontSize: 60, lineHeight: 1.24, letterSpacing: '-0.02em', fontWeight: 700 },
    photoDisplay: { fontSize: 60, lineHeight: 1.22, letterSpacing: '-0.02em', fontWeight: 700 },
    photoSubtitle: { fontSize: 28, lineHeight: 1.36, letterSpacing: '0em', fontWeight: 700 },
    photoCredit: { fontSize: 17, lineHeight: 1.3, letterSpacing: '0.02em', fontWeight: 600 },
    headline: { fontSize: 48, lineHeight: 1.24, letterSpacing: '-0.018em', fontWeight: 700 },
    statement: { fontSize: 42, lineHeight: 1.26, letterSpacing: '-0.018em', fontWeight: 700 },
    subhead: { fontSize: 33, lineHeight: 1.32, letterSpacing: '-0.01em', fontWeight: 700 },
    dossierLabel: { fontSize: 31, lineHeight: 1.32, letterSpacing: '-0.01em', fontWeight: 700 },
    body: { fontSize: 30, lineHeight: 1.54, letterSpacing: '0.005em', fontWeight: 400 },
    serifBody: { fontSize: 30, lineHeight: 1.56, letterSpacing: '0.01em', fontWeight: 400 },
    quote: { fontSize: 52, lineHeight: 1.28, letterSpacing: '-0.02em', fontWeight: 700 },
    inlineQuote: { fontSize: 54, lineHeight: 1.24, letterSpacing: '-0.02em', fontWeight: 700 },
    tag: { fontSize: 24, lineHeight: 1.18, letterSpacing: '0.06em', fontWeight: 700 },
    kicker: { fontSize: 22, lineHeight: 1.34, letterSpacing: '0em', fontWeight: 700 },
    runningHeader: { fontSize: 19, lineHeight: 1.3, letterSpacing: '0em', fontWeight: 700 },
    runningHeaderInline: { fontSize: 20, lineHeight: 1.3, letterSpacing: '0em', fontWeight: 700 },
    metaStrip: { fontSize: 24, lineHeight: 1.34, letterSpacing: '0em', fontWeight: 700 },
    label: { fontSize: 23, lineHeight: 1.4, letterSpacing: '0em', fontWeight: 600 },
    masthead: { fontSize: 17, lineHeight: 1.3, letterSpacing: '0.32em', fontWeight: 600 },
    footnote: { fontSize: 15, lineHeight: 1.35, letterSpacing: '0.04em', fontWeight: 500 },
    brand: { fontSize: 25, lineHeight: 1, letterSpacing: '0.01em', fontWeight: 700 },
  },
} as const;
