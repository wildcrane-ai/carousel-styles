import React from "react";
import { GRID, PalettePreset, PaperTone, resolveSurface } from "./tokens";

export interface ProgressBarProps {
  step: number;
  total: number;
  palette: PalettePreset;
  tone: PaperTone;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ step, total, palette, tone }) => {
  const surface = resolveSurface(palette, tone);
  const ratio = Math.max(0.06, Math.min(1, step / Math.max(1, total)));

  return (
    <div
      style={{
        position: "absolute",
        top: GRID.progressTop,
        left: GRID.marginX,
        width: GRID.contentWidth,
        height: GRID.progressHeight,
        borderRadius: 999,
        backgroundColor: surface.progressTrack,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          width: `${ratio * 100}%`,
          height: "100%",
          borderRadius: 999,
          backgroundColor: surface.progressFill,
        }}
      />
    </div>
  );
};
