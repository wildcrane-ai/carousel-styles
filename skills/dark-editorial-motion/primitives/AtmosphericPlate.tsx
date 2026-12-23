import React from "react";
import { CANVAS, COLORS } from "./tokens";
import { steppedIndex } from "./motion";

export type PlateMode =
  | "charcoal-paper"
  | "archival-flash"
  | "bokeh-warm"
  | "bokeh-cool"
  | "photo";

interface AtmosphericPlateProps {
  t: number;
  mode: PlateMode;
  src?: string;
  scrim?: boolean;
  seedOffset?: number;
  showEditorialRing?: boolean;
}

const DUST_SPECKS = [
  { x: 140, y: 180, r: 1.7, vx: 6, vy: -9, a: 0.34 },
  { x: 890, y: 260, r: 1.3, vx: -5, vy: -7, a: 0.28 },
  { x: 310, y: 620, r: 2.0, vx: 4, vy: -11, a: 0.24 },
  { x: 760, y: 780, r: 1.4, vx: -7, vy: -6, a: 0.30 },
  { x: 520, y: 1120, r: 1.6, vx: 3, vy: -10, a: 0.26 },
  { x: 960, y: 940, r: 1.1, vx: -4, vy: -8, a: 0.22 },
  { x: 190, y: 1040, r: 1.5, vx: 5, vy: -7, a: 0.25 },
  { x: 640, y: 310, r: 1.2, vx: -3, vy: -12, a: 0.28 },
  { x: 430, y: 460, r: 1.1, vx: 6, vy: -5, a: 0.20 },
  { x: 830, y: 520, r: 1.8, vx: -5, vy: -9, a: 0.22 },
  { x: 245, y: 830, r: 1.3, vx: 4, vy: -8, a: 0.24 },
  { x: 710, y: 1210, r: 1.5, vx: -4, vy: -10, a: 0.22 },
];

export const AtmosphericPlate: React.FC<AtmosphericPlateProps> = ({
  t,
  mode,
  src,
  scrim = true,
  seedOffset = 0,
  showEditorialRing = false,
}) => {
  if (mode === "charcoal-paper") {
    const step = steppedIndex(t, 4);
    const shiftX = ((step * 29 + seedOffset * 17) % 24) - 12;
    const shiftY = ((step * 19 + seedOffset * 11) % 20) - 10;
    const cloudOpacity = 0.27 + (step % 3) * 0.04;

    // Animated hand-drawn editorial ring sweep (draws & fades organically across beats)
    const ringCycle = (t % 3.2) / 3.2;
    const ringVisible = showEditorialRing && ringCycle > 0.25 && ringCycle < 0.78;
    const ringDraw = Math.min(1, Math.max(0, (ringCycle - 0.25) / 0.22));
    const ringFade = ringCycle > 0.64 ? Math.max(0, 1 - (ringCycle - 0.64) / 0.14) : 1;
    const ringBottom = showEditorialRing && (step % 8 === 4 || step % 8 === 7);

    return (
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#050504" }}>
        {/* Organic matte obsidian darkroom paper with sparse, irregular vertical folds */}
        <div
          style={{
            position: "absolute",
            inset: -40,
            transform: `translate(${shiftX}px, ${shiftY}px)`,
            background: `
              radial-gradient(ellipse at 44% 38%, rgba(44,41,38,0.22) 0%, rgba(12,12,11,0.78) 54%, rgba(5,5,4,0.98) 100%),
              linear-gradient(
                90deg,
                rgba(6,6,5,1) 0%,
                rgba(22,21,19,0.55) 16%,
                rgba(5,5,4,0.95) 21%,
                rgba(16,15,14,0.4) 48%,
                rgba(30,28,26,0.42) 63%,
                rgba(6,6,5,0.96) 68%,
                rgba(24,23,21,0.48) 84%,
                rgba(7,7,6,1) 100%
              )
            `,
          }}
        />

        {/* Cloudy distressed charcoal paper texture (non-repeating organic grain) */}
        <svg
          width={CANVAS.width}
          height={CANVAS.height}
          style={{
            position: "absolute",
            inset: 0,
            opacity: cloudOpacity,
            mixBlendMode: "screen",
          }}
        >
          <filter id={`charcoal-cloud-${step % 8}`}>
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.008 0.022"
              numOctaves={4}
              seed={(step % 8) * 19 + 7 + seedOffset}
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.24  0 0 0 0 0.23  0 0 0 0 0.21  0 0 0 0.55 -0.18"
            />
          </filter>
          <rect width="100%" height="100%" filter={`url(#charcoal-cloud-${step % 8})`} />
        </svg>

        {/* Fine distressed darkroom dust & optional fleeting editorial ring */}
        <svg
          width={CANVAS.width}
          height={CANVAS.height}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {DUST_SPECKS.map((d, i) => {
            const cx = (d.x + d.vx * t + CANVAS.width) % CANVAS.width;
            const cy = (d.y + d.vy * t + CANVAS.height) % CANVAS.height;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={d.r}
                fill="#EAE6DC"
                opacity={d.a * (0.65 + 0.35 * Math.sin(t * 1.4 + i))}
              />
            );
          })}

          {ringVisible && (
            <g stroke="rgba(246, 240, 230, 0.86)" fill="none" strokeWidth={2.8} strokeLinecap="round" opacity={ringFade}>
              <ellipse
                cx={318}
                cy={468}
                rx={128}
                ry={124}
                strokeDasharray="800"
                strokeDashoffset={Math.round(800 * (1 - ringDraw))}
                transform="rotate(-14 318 468)"
              />
            </g>
          )}
          {ringBottom && (
            <path
              d="M 108 1350 A 168 168 0 0 1 404 1350"
              stroke="rgba(246, 240, 230, 0.80)"
              strokeWidth={2.6}
              strokeDasharray="195 20 90 16"
              fill="none"
            />
          )}
        </svg>
      </div>
    );
  }

  if (mode === "archival-flash") {
    const step = steppedIndex(t, 3);
    const frame = step % 4;
    const isDark = frame === 0;
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isDark ? "#121211" : "#9E9C96",
        }}
      >
        <svg
          width={CANVAS.width}
          height={CANVAS.height}
          style={{ position: "absolute", inset: 0, opacity: isDark ? 0.28 : 0.42 }}
        >
          {frame === 1 && (
            <g stroke="#22211F" strokeWidth={1.5} fill="none">
              <line x1={540} y1={0} x2={540} y2={1350} />
              <line x1={0} y1={690} x2={1080} y2={690} />
              <line x1={0} y1={180} x2={1080} y2={1220} />
              <rect x={160} y={240} width={760} height={870} strokeOpacity={0.5} />
            </g>
          )}
          {frame === 2 && (
            <g stroke="#262522" strokeWidth={1.2} fill="none">
              {Array.from({ length: 12 }).map((_, idx) => (
                <React.Fragment key={idx}>
                  <line x1={0} y1={112 * idx} x2={1080} y2={112 * idx} strokeOpacity={0.35} />
                  <line x1={90 * idx} y1={0} x2={90 * idx} y2={1350} strokeOpacity={0.35} />
                </React.Fragment>
              ))}
              <ellipse cx={540} cy={675} rx={320} ry={410} strokeWidth={1.6} />
            </g>
          )}
          {frame === 3 && (
            <g stroke="#1E1D1B" strokeWidth={1.4} fill="none">
              <rect x={120} y={280} width={840} height={360} fill="rgba(18,18,17,0.72)" />
              <rect x={120} y={670} width={840} height={360} fill="rgba(18,18,17,0.72)" />
              <line x1={120} y1={655} x2={960} y2={655} />
            </g>
          )}
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: isDark
              ? "rgba(8,8,7,0.45)"
              : "radial-gradient(circle at 50% 48%, rgba(20,20,18,0.18) 0%, rgba(18,18,16,0.44) 100%)",
          }}
        />
      </div>
    );
  }

  if (mode === "bokeh-warm" || mode === "bokeh-cool") {
    const isWarm = mode === "bokeh-warm";
    const drift1X = Math.sin(t * 0.42 + seedOffset) * 32;
    const drift1Y = Math.cos(t * 0.36 + seedOffset) * 22;
    const drift2X = Math.cos(t * 0.31 + seedOffset * 2) * 36;
    const drift2Y = Math.sin(t * 0.28 + seedOffset) * 26;
    const pulse = 0.96 + 0.06 * Math.sin(t * 0.55 + seedOffset);

    const core = isWarm ? COLORS.bokehWarmCore : COLORS.bokehCoolCore;
    const mid = isWarm ? COLORS.bokehWarmMid : COLORS.bokehCoolMid;
    const haze = isWarm ? "rgba(116, 92, 46, 0.22)" : "rgba(58, 76, 98, 0.22)";

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          background: isWarm ? "#080705" : "#06080B",
        }}
      >
        {/* Crisp anamorphic upper-left bokeh orb */}
        <div
          style={{
            position: "absolute",
            left: 256 + drift1X,
            top: 126 + drift1Y,
            width: 244,
            height: 274,
            borderRadius: "49% 51% 47% 53%",
            background: `radial-gradient(circle at 52% 48%, ${core} 0%, ${mid} 62%, rgba(0,0,0,0) 78%)`,
            filter: "blur(16px)",
            transform: `scale(${pulse}) rotate(-8deg)`,
          }}
        />

        {/* Sculptural right-edge warm/cool optical light leak */}
        <div
          style={{
            position: "absolute",
            right: -135 + drift2X * 0.55,
            top: 215 + drift2Y,
            width: 540,
            height: 720,
            borderRadius: "54% 46% 42% 58%",
            background: `radial-gradient(ellipse at 56% 46%, ${core} 0%, ${mid} 52%, ${haze} 74%, rgba(0,0,0,0) 88%)`,
            filter: "blur(26px)",
            transform: `scale(${1.0 + 0.035 * Math.cos(t * 0.4)}) rotate(10deg)`,
          }}
        />

        {/* Soft ambient film glow */}
        <div
          style={{
            position: "absolute",
            left: -80,
            top: 30,
            width: 680,
            height: 540,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${haze} 0%, rgba(0,0,0,0) 70%)`,
            filter: "blur(48px)",
          }}
        />

        {scrim && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(8,8,7,0.04) 0%, rgba(8,8,7,0.16) 44%, rgba(8,8,7,0.74) 68%, rgba(8,8,7,0.95) 100%)",
            }}
          />
        )}
      </div>
    );
  }

  // Photo mode: moody dark-graded full-bleed photographic plate with slow Ken Burns drift
  const scale = 1.0 + (t / 7.2) * 0.045;
  const tx = -8 + (t / 7.2) * 16;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#080807" }}>
      {src && (
        <img
          src={src}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale.toFixed(4)}) translateX(${tx.toFixed(2)}px)`,
            filter: "brightness(0.74) contrast(1.08) saturate(0.70)",
          }}
        />
      )}
      {scrim && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(8,8,7,0.12) 0%, rgba(8,8,7,0.26) 40%, rgba(8,8,7,0.72) 65%, rgba(8,8,7,0.94) 100%)",
          }}
        />
      )}
    </div>
  );
};
