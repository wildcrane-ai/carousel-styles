export const CANVAS = {
  width: 1080,
  height: 1350,
} as const;

export const COLORS = {
  bgVoid: "#060605",
  bgCharcoal: "#0D0D0C",
  bgArchival: "#A4A29C",
  inkPure: "#F7F5F0",
  inkKicker: "#F0ECE3",
  inkEssay: "#DDD9D0",
  inkBody: "rgba(236, 232, 224, 0.80)",
  inkMuted: "#86827A",
  accentPeach: "#F6D7C1",
  accentPeachInk: "#121110",
  bokehWarmCore: "rgba(236, 220, 168, 0.86)",
  bokehWarmMid: "rgba(196, 168, 108, 0.54)",
  bokehCoolCore: "rgba(182, 200, 220, 0.62)",
  bokehCoolMid: "rgba(116, 138, 164, 0.38)",
  ringStroke: "rgba(242, 236, 226, 0.56)",
} as const;

export const FONTS = {
  serif: "'DEM Latin Serif', 'DEM Serif', serif",
  script: "'DEM Script', 'DEM Script Alt', cursive",
  sans: "'DEM Latin Sans', 'DEM Sans', sans-serif",
} as const;

export const LAYOUT = {
  marginX: 76,
  marginRight: 84,
  interiorBottom: 118,
  outroColumnWidth: 712,
  vignetteRadius: 20,
} as const;

export const TIMING = {
  fps: 30,
  coverDuration: 6.0,
  coverStill: 4.8,
  interiorDuration: 7.2,
  interiorStill: 6.2,
  outroDuration: 6.0,
  outroStill: 5.0,
} as const;
