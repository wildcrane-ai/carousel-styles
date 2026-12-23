import React from "react";
import {
  BrandWordmark,
  CANVAS,
  DualCompareGrid,
  NumberedHeader,
  SlideFrame,
  SPACE,
} from "../primitives";

export const previewCanvas = CANVAS.ig45;

export default function ExampleDualCompare() {
  return (
    <SlideFrame
      padding={`${SPACE.marginX}px ${SPACE.marginXWide}px ${SPACE.marginXWide}px`}
      style={{ gap: 28 }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <BrandWordmark primary="Atelier" secondary="Notes" tone="dark" size={24} />
        <NumberedHeader index="01" title="室内暖光测试" />
      </div>

      <DualCompareGrid
        orientation="vertical"
        style={{ marginTop: 12 }}
        first={{ src: "./assets/compare-a.jpg", alt: "Option A", caption: "方案 A" }}
        second={{ src: "./assets/compare-b.jpg", alt: "Option B", caption: "方案 B" }}
      />
    </SlideFrame>
  );
}
