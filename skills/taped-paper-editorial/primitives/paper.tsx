import React from "react";
import { CANVAS, FONT_FAMILY, PalettePreset, PaperTone, resolveSurface } from "./tokens";

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Fleck {
  x: number;
  y: number;
  rx: number;
  ry: number;
  rot: number;
  fill: string;
  opacity: number;
}

function generateFlecks(width: number, height: number, seed: number, isCream: boolean): Fleck[] {
  const rand = mulberry32(seed * 9973 + 17);
  const count = isCream ? 175 : 165;
  const flecks: Fleck[] = [];

  for (let i = 0; i < count; i++) {
    const isLarge = rand() < 0.18;
    const rx = isLarge ? 2.8 + rand() * 3.8 : 1.0 + rand() * 2.1;
    const ry = rx * (0.45 + rand() * 0.72);
    const fill = isCream
      ? rand() < 0.55
        ? "#8A7D68"
        : rand() < 0.85
          ? "#625645"
          : "#C4B79F"
      : rand() < 0.74
        ? "#0E1318"
        : "#FFFFFF";
    const opacity = isCream
      ? isLarge
        ? 0.18 + rand() * 0.22
        : 0.14 + rand() * 0.24
      : fill === "#FFFFFF"
        ? 0.08 + rand() * 0.11
        : 0.14 + rand() * 0.2;

    flecks.push({
      x: Math.round(rand() * width * 10) / 10,
      y: Math.round(rand() * height * 10) / 10,
      rx: Math.round(rx * 10) / 10,
      ry: Math.round(ry * 10) / 10,
      rot: Math.round(rand() * 180),
      fill,
      opacity: Math.round(opacity * 100) / 100,
    });
  }
  return flecks;
}

function buildTornPath(width: number, baseY: number, seed: number): string {
  const rand = mulberry32(seed * 4129 + 53);
  const steps = 140;
  const dx = width / steps;
  const pts: string[] = [];
  let y = baseY;

  for (let i = 0; i <= steps; i++) {
    const x = Math.round(i * dx * 10) / 10;
    const macroWave = Math.sin(i * 0.19 + seed) * 3.5 + Math.cos(i * 0.08) * 2.2;
    const jitter = (rand() - 0.5) * 4.8;
    y = Math.round((baseY + macroWave + jitter) * 10) / 10;
    pts.push(`${i === 0 ? "M" : "L"} ${x} ${y}`);
  }
  return pts.join(" ");
}

export interface SpeckledPaperFrameProps {
  palette: PalettePreset;
  tone: PaperTone;
  seed?: number;
  tornBottom?: boolean;
  tornHeight?: number;
  width?: number;
  height?: number;
  children: React.ReactNode;
}

export const SpeckledPaperFrame: React.FC<SpeckledPaperFrameProps> = ({
  palette,
  tone,
  seed = 1,
  tornBottom = false,
  tornHeight = 56,
  width = CANVAS.portrait45.width,
  height = CANVAS.portrait45.height,
  children,
}) => {
  const surface = resolveSurface(palette, tone);
  const flecks = generateFlecks(width, height, seed, surface.isCream);
  const filterId = `paper-tooth-${seed}`;
  const shadowId = `torn-shadow-${seed}`;
  const tearBaseY = height - tornHeight;
  const tearLine = tornBottom ? buildTornPath(width, tearBaseY, seed) : "";

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        overflow: "hidden",
        backgroundColor: surface.background,
        color: surface.ink,
        fontFamily: FONT_FAMILY,
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
        boxSizing: "border-box",
      }}
    >
      {/* Subtle fibrous paper tooth + organic flecks */}
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 1,
        }}
      >
        <defs>
          <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.65"
              numOctaves={3}
              seed={seed * 13}
              result="noise"
            />
            <feColorMatrix type="saturate" values="0" in="noise" result="gray" />
            <feComponentTransfer in="gray">
              <feFuncA type="linear" slope={surface.isCream ? 0.06 : 0.08} />
            </feComponentTransfer>
          </filter>
        </defs>
        <rect width={width} height={height} filter={`url(#${filterId})`} />
        {flecks.map((f, idx) => (
          <ellipse
            key={idx}
            cx={f.x}
            cy={f.y}
            rx={f.rx}
            ry={f.ry}
            fill={f.fill}
            opacity={f.opacity}
            transform={`rotate(${f.rot} ${f.x} ${f.y})`}
          />
        ))}
      </svg>

      {/* Optional torn deckle paper strip at bottom */}
      {tornBottom && (
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 2,
          }}
        >
          <defs>
            <filter id={shadowId} x="-5%" y="-5%" width="110%" height="110%">
              <feDropShadow
                dx="0"
                dy="3"
                stdDeviation="3.2"
                floodColor="#241F1A"
                floodOpacity="0.18"
              />
            </filter>
          </defs>
          <path
            d={`${tearLine} L ${width} ${height} L 0 ${height} Z`}
            fill={surface.tornBacking}
          />
          <path
            d={`${tearLine} L ${width} ${tearBaseY - 14} L 0 ${tearBaseY - 14} Z`}
            fill={surface.background}
            filter={`url(#${shadowId})`}
          />
          <path
            d={tearLine}
            fill="none"
            stroke="rgba(255, 255, 255, 0.72)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {/* Slide foreground content */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          zIndex: 5,
          boxSizing: "border-box",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export interface CoverFrameProps {
  imageSrc: string;
  imageAlt?: string;
  objectPosition?: string;
  scrimStrength?: number;
  width?: number;
  height?: number;
  children: React.ReactNode;
}

export const CoverFrame: React.FC<CoverFrameProps> = ({
  imageSrc,
  imageAlt = "",
  objectPosition = "center center",
  scrimStrength = 0.2,
  width = CANVAS.portrait45.width,
  height = CANVAS.portrait45.height,
  children,
}) => {
  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        overflow: "hidden",
        backgroundColor: "#2C353D",
        fontFamily: FONT_FAMILY,
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      }}
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          display: "block",
        }}
      />
      {scrimStrength > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 85% 65% at 22% 84%, rgba(16, 18, 24, ${scrimStrength}) 0%, rgba(16, 18, 24, 0) 72%)`,
            pointerEvents: "none",
          }}
        />
      )}
      <div style={{ position: "relative", width: "100%", height: "100%", zIndex: 2 }}>
        {children}
      </div>
    </div>
  );
};
