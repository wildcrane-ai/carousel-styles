export const TOKENS = {
  canvas: {
    width: 1080,
    height: 1080,
  },
  colors: {
    canvas: '#000000',
    inkPrimary: '#FFFFFF',
    inkMuted: 'rgba(255, 255, 255, 0.72)',
    positive: '#3ECF8E',
    positiveDark: '#0D8A5A',
    friction: '#F43336',
    frictionDark: '#C81E22',
    stageDarkInk: '#0A0A0A',
    stageMutedInk: '#525866',
    stageHairline: '#DCE0E6',
    stagePaper: '#F3F4F6',
    stageDarkBg: '#111317',
    studioTop: '#EEEEEE',
    studioMid: '#D4D4D4',
    studioBottom: '#7D7D7D',
    showcaseTop: '#75C4EF',
    showcaseMid: '#5793B4',
    showcaseBottom: '#365B6F',
  },
  gradients: {
    coverScrim:
      'linear-gradient(180deg, rgba(0,0,0,0.10) 0%, rgba(0,0,0,0.18) 38%, rgba(0,0,0,0.68) 62%, rgba(0,0,0,0.96) 82%, #000000 92%)',
    neutral: 'linear-gradient(180deg, #EEEEEE 0%, #D9D9D9 35%, #AEAEAE 72%, #7D7D7D 100%)',
    skySlate: 'linear-gradient(180deg, #75C4EF 0%, #64B0D9 32%, #4D85A4 68%, #365B6F 100%)',
    tealSlate: 'linear-gradient(180deg, #6ECBC2 0%, #57AFA8 36%, #3D7E7B 72%, #2E5A59 100%)',
    stoneSlate: 'linear-gradient(180deg, #C8BEB2 0%, #ABA196 38%, #7E766E 74%, #5B554E 100%)',
    bottomFade: 'linear-gradient(180deg, rgba(0,0,0,0) 70%, rgba(0,0,0,0.34) 100%)',
  },
  fonts: {
    display:
      "'Barlow Condensed', 'DIN Condensed', 'Impact', 'Avenir Next Condensed', 'Helvetica Neue', 'Hiragino Kaku Gothic StdN', 'PingFang SC', 'Noto Sans SC', sans-serif",
    body:
      "'Inter', 'Helvetica Neue', 'SF Pro Text', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', Arial, sans-serif",
    serif: "'Georgia', 'Times New Roman', 'Songti SC', 'Noto Serif SC', serif",
  },
  spacing: {
    coverPadX: 72,
    coverBottomPad: 30,
    coverHeadlineToCta: 34,
    captionPadTop: 36,
    captionPadLeft: 40,
    captionPadRight: 44,
    captionPadBottom: 48,
    captionBeatGap: 26,
    stagePadY: 36,
    stagePadX: 56,
  },
  radii: {
    rawCard: 10,
    polishedCard: 22,
  },
  shadows: {
    rawCard: '0 18px 40px rgba(0, 0, 0, 0.22)',
    polishedCard: '0 24px 64px rgba(0, 0, 0, 0.28)',
  },
} as const

export type HighlightTone = 'green' | 'red'
export type StageBackdropVariant = 'neutral' | 'skySlate' | 'tealSlate' | 'stoneSlate' | 'paper' | 'dark'
