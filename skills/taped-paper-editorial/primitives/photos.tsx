import React from "react";
import { GRID } from "./tokens";

export interface ScotchTapeProps {
  width?: number;
  height?: number;
  rotate?: number;
  style?: React.CSSProperties;
}

export const ScotchTape: React.FC<ScotchTapeProps> = ({
  width = 250,
  height = 62,
  rotate = -2,
  style,
}) => {
  const clipPoly =
    "polygon(2% 0%, 98% 0%, 100% 10%, 98.3% 22%, 100% 35%, 98.4% 48%, 100% 62%, 98.3% 76%, 100% 90%, 98% 100%, 2% 100%, 0% 89%, 1.7% 76%, 0% 62%, 1.6% 48%, 0% 34%, 1.7% 20%, 0% 9%)";

  return (
    <div
      style={{
        position: "absolute",
        width,
        height,
        transform: `rotate(${rotate}deg)`,
        clipPath: clipPoly,
        background:
          "linear-gradient(104deg, rgba(244,242,236,0.34) 0%, rgba(255,255,255,0.48) 24%, rgba(232,229,221,0.30) 49%, rgba(255,255,255,0.44) 74%, rgba(228,225,217,0.32) 100%)",
        boxShadow:
          "inset 0 1.5px 0 rgba(255,255,255,0.58), inset 0 -1px 0 rgba(180,176,166,0.36)",
        filter: "drop-shadow(0 2px 3px rgba(20, 22, 24, 0.12))",
        backdropFilter: "blur(0.8px)",
        pointerEvents: "none",
        zIndex: 10,
        ...style,
      }}
    />
  );
};

export interface TapedPolaroidProps {
  src: string;
  alt?: string;
  width: number;
  height: number;
  rotate?: number;
  border?: number;
  objectPosition?: string;
  imgScale?: number;
  tape?: boolean;
  tapePosition?: "top-center" | "top-left" | "top-right";
  tapeWidth?: number;
  tapeRotate?: number;
  /** Light cream paper uses a softer elevation shadow than tinted paper. */
  isCreamSurface?: boolean;
  style?: React.CSSProperties;
}

export const TapedPolaroid: React.FC<TapedPolaroidProps> = ({
  src,
  alt = "",
  width,
  height,
  rotate = -8,
  border = GRID.polaroidBorder,
  objectPosition = "center center",
  imgScale = 1,
  tape = true,
  tapePosition = "top-center",
  tapeWidth = 250,
  tapeRotate = -2,
  isCreamSurface = false,
  style,
}) => {
  const tapeOffsetStyle: React.CSSProperties =
    tapePosition === "top-left"
      ? { top: -28, left: 26 }
      : tapePosition === "top-right"
        ? { top: -28, right: 26 }
        : { top: -30, left: "50%", marginLeft: -tapeWidth / 2 };

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        transform: `rotate(${rotate}deg)`,
        backgroundColor: "#FAF9F5",
        padding: border,
        boxSizing: "border-box",
        boxShadow: isCreamSurface
          ? "0 8px 22px rgba(32, 28, 22, 0.14)"
          : "0 12px 28px rgba(14, 18, 24, 0.24)",
        ...style,
      }}
    >
      {tape && (
        <ScotchTape
          width={tapeWidth}
          rotate={tapeRotate}
          style={tapeOffsetStyle}
        />
      )}
      <div
        style={{
          width: "100%",
          height: "100%",
          overflow: "hidden",
          backgroundColor: "#DDD8CE",
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition,
            transform: imgScale !== 1 ? `scale(${imgScale})` : undefined,
            display: "block",
          }}
        />
      </div>
    </div>
  );
};

export interface SemicircleCutoutProps {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  objectPosition?: string;
  imgScale?: number;
  style?: React.CSSProperties;
}

export const SemicircleCutout: React.FC<SemicircleCutoutProps> = ({
  src,
  alt = "",
  width = 216,
  height = 416,
  objectPosition = "center center",
  imgScale = 1,
  style,
}) => (
  <div
    style={{
      width,
      height,
      borderRadius: `${height}px 0 0 ${height}px`,
      overflow: "hidden",
      backgroundColor: "#333333",
      flexShrink: 0,
      ...style,
    }}
  >
    <img
      src={src}
      alt={alt}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition,
        transform: imgScale !== 1 ? `scale(${imgScale})` : undefined,
        display: "block",
      }}
    />
  </div>
);
