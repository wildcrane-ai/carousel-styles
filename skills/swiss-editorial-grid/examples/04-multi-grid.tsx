import React from "react";
import {
  CANVAS,
  MultiGrid23,
  SlideFrame,
  SPACE,
  SplitHeader,
} from "../primitives";

export const previewCanvas = CANVAS.ig45;

export default function ExampleMultiGrid() {
  return (
    <SlideFrame
      padding={`${SPACE.xxl - 12}px ${SPACE.marginX}px ${SPACE.marginX}px`}
      style={{ gap: 40 }}
    >
      <SplitHeader
        index="01"
        label="厨房日常"
        description="用同一组光线拍出五个视角，细节质感与空间关系一目了然。"
      />
      <MultiGrid23
        topRow={[
          { src: "./assets/grid-1.jpg", alt: "Original", caption: "主视角" },
          { src: "./assets/grid-2.jpg", alt: "Overhead", caption: "俯拍" },
        ]}
        bottomRow={[
          { src: "./assets/grid-3.jpg", alt: "Wide", caption: "全景" },
          { src: "./assets/grid-4.jpg", alt: "Close-up", caption: "特写" },
          { src: "./assets/grid-5.jpg", alt: "Over shoulder", caption: "过肩" },
        ]}
      />
    </SlideFrame>
  );
}
