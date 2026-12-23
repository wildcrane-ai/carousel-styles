import React from "react";
import { CANVAS, COLORS } from "./tokens";
import { FONT_FACE_CSS } from "./fonts";
import { steppedIndex } from "./motion";

interface CanvasFrameProps {
  t: number;
  background?: string;
  grainOpacity?: number;
  grainFps?: number;
  children: React.ReactNode;
}

export const CanvasFrame: React.FC<CanvasFrameProps> = ({
  t,
  background = COLORS.bgVoid,
  grainOpacity = 0.1,
  grainFps = 6,
  children,
}) => {
  const seed = (steppedIndex(t, grainFps) % 24) + 1;
  const filterId = `dem-grain-${seed}`;

  return (
    <div
      style={{
        position: "relative",
        width: CANVAS.width,
        height: CANVAS.height,
        overflow: "hidden",
        background,
        color: COLORS.inkPure,
        userSelect: "none",
      }}
    >
      <style>{FONT_FACE_CSS}</style>
      {children}

      {/* Deterministic analog film grain */}
      <svg
        aria-hidden="true"
        width={CANVAS.width}
        height={CANVAS.height}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: grainOpacity,
          mixBlendMode: "overlay",
          zIndex: 40,
        }}
      >
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves={3}
            seed={seed * 13}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>

      {/* Subtle darkroom optical edge vignette */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 54%, rgba(0,0,0,0.44) 100%)",
          zIndex: 35,
        }}
      />
    </div>
  );
};
