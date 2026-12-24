export const CANVAS = {
  portrait45: { width: 1080, height: 1350 },
  portrait34: { width: 1080, height: 1440 },
} as const;

export const GRID = {
  marginX: 98,
  contentWidth: 884,
  progressTop: 98,
  progressHeight: 9,
  kickerTop: 196,
  polaroidBorder: 16,
} as const;

export const FONT_FAMILY = "'DM Sans', sans-serif";

export const TYPE = {
  coverTitle: {
    fontFamily: FONT_FAMILY,
    fontSize: 114,
    fontWeight: 500,
    lineHeight: 1.05,
    letterSpacing: "-0.028em",
  },
  headline: {
    fontFamily: FONT_FAMILY,
    fontSize: 98,
    fontWeight: 500,
    lineHeight: 1.05,
    letterSpacing: "-0.028em",
  },
  subKicker: {
    fontFamily: FONT_FAMILY,
    fontSize: 30,
    fontWeight: 400,
    lineHeight: 1.3,
    letterSpacing: "-0.01em",
  },
  kicker: {
    fontFamily: FONT_FAMILY,
    fontSize: 32,
    fontWeight: 500,
    lineHeight: 1.2,
    letterSpacing: "0.012em",
  },
  lead: {
    fontFamily: FONT_FAMILY,
    fontSize: 38,
    fontWeight: 400,
    lineHeight: 1.36,
    letterSpacing: "-0.012em",
  },
  bullet: {
    fontFamily: FONT_FAMILY,
    fontSize: 36,
    fontWeight: 400,
    lineHeight: 1.32,
    letterSpacing: "-0.012em",
  },
} as const;

export interface PalettePreset {
  name: string;
  tintedPrimary: string;
  tintedSecondary: string;
  tintedDeep: string;
  creamPaper: string;
  creamPaperAlt: string;
  creamInk: string;
  tintedInk: string;
  tornBacking: string;
}

export const PALETTES: Record<string, PalettePreset> = {
  coastalMineral: {
    name: "Coastal Mineral",
    tintedPrimary: "#7397B1",
    tintedSecondary: "#699798",
    tintedDeep: "#597096",
    creamPaper: "#F5F1E8",
    creamPaperAlt: "#F7F5EC",
    creamInk: "#1D5A70",
    tintedInk: "#FFFFFF",
    tornBacking: "#DDDAD1",
  },
  botanicalPlum: {
    name: "Botanical Plum",
    tintedPrimary: "#3F2F48",
    tintedSecondary: "#B17277",
    tintedDeep: "#3F2F48",
    creamPaper: "#F5F1E8",
    creamPaperAlt: "#F7F5EC",
    creamInk: "#4B3553",
    tintedInk: "#FFFFFF",
    tornBacking: "#DCD9D0",
  },
  forestSage: {
    name: "Forest Sage",
    tintedPrimary: "#3F594F",
    tintedSecondary: "#7A9081",
    tintedDeep: "#30473E",
    creamPaper: "#F5F2E9",
    creamPaperAlt: "#F7F5EE",
    creamInk: "#27473C",
    tintedInk: "#FFFFFF",
    tornBacking: "#DCD9D0",
  },
  warmTerracotta: {
    name: "Warm Terracotta",
    tintedPrimary: "#9E6352",
    tintedSecondary: "#765B50",
    tintedDeep: "#5D423A",
    creamPaper: "#F6F1E7",
    creamPaperAlt: "#F8F4EC",
    creamInk: "#5C3429",
    tintedInk: "#FFFFFF",
    tornBacking: "#DED9CF",
  },
};

export type PaperTone = "tintedPrimary" | "tintedSecondary" | "tintedDeep" | "cream" | "creamAlt";

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function resolveSurface(palette: PalettePreset, tone: PaperTone) {
  const isCream = tone === "cream" || tone === "creamAlt";
  const background =
    tone === "cream"
      ? palette.creamPaper
      : tone === "creamAlt"
        ? palette.creamPaperAlt
        : palette[tone];
  const ink = isCream ? palette.creamInk : palette.tintedInk;

  return {
    isCream,
    background,
    ink,
    progressTrack: isCream ? hexToRgba(palette.creamInk, 0.2) : "rgba(255, 255, 255, 0.24)",
    progressFill: isCream ? hexToRgba(palette.creamInk, 0.48) : "#FFFFFF",
    haloOuter: isCream ? hexToRgba(palette.creamInk, 0.17) : "rgba(255, 255, 255, 0.25)",
    haloInner: isCream ? hexToRgba(palette.creamInk, 0.52) : "#FFFFFF",
    timelineLine: isCream ? hexToRgba(palette.creamInk, 0.25) : "rgba(255, 255, 255, 0.34)",
    tornBacking: palette.tornBacking,
  };
}
