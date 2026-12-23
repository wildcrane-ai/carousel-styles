import React from "react";
import { CANVAS, COLORS, FONT_STACK } from "./tokens";

export interface SlideFrameProps {
  children: React.ReactNode;
  aspect?: "4:5" | "3:4";
  background?: string;
  padding?: string | number;
  style?: React.CSSProperties;
}

export function SlideFrame({
  children,
  aspect = "4:5",
  background = COLORS.canvas,
  padding = 0,
  style,
}: SlideFrameProps) {
  const dims = aspect === "3:4" ? CANVAS.xhs34 : CANVAS.ig45;
  return (
    <div
      style={{
        position: "relative",
        width: dims.width,
        height: dims.height,
        backgroundColor: background,
        color: COLORS.inkPrimary,
        fontFamily: FONT_STACK.sans,
        fontWeight: 400,
        overflow: "hidden",
        boxSizing: "border-box",
        padding,
        display: "flex",
        flexDirection: "column",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export interface AsymmetricRailProps {
  left?: React.ReactNode;
  right: React.ReactNode;
  align?: "flex-start" | "center" | "baseline";
  style?: React.CSSProperties;
}

export function AsymmetricRail({
  left,
  right,
  align = "baseline",
  style,
}: AsymmetricRailProps) {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        alignItems: align,
        ...style,
      }}
    >
      <div style={{ width: "27%", flexShrink: 0 }}>{left}</div>
      <div style={{ width: "73%", flexShrink: 0 }}>{right}</div>
    </div>
  );
}
