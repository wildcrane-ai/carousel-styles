import React from "react";
import { BrandWordmark, CANVAS, COLORS, SlideFrame, SPACE, TYPE } from "../primitives";

export const previewCanvas = CANVAS.ig45;

export default function ExamplePhotoCover() {
  return (
    <SlideFrame background="#121212">
      <img
        src="./assets/cover-photo.jpg"
        alt="Editorial documentary cover"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0.42) 100%)",
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: SPACE.marginX,
        }}
      >
        <BrandWordmark primary="Atelier" secondary="Notes" tone="light" size={32} />
        <h1
          style={{
            margin: 0,
            color: COLORS.photoInk,
            ...TYPE.coverHeadlineZh,
            maxWidth: "88%",
          }}
        >
          三分钟搭出
          <br />
          清爽的瑞士网格排版
        </h1>
        <div style={{ color: COLORS.photoInk, fontSize: 30, fontWeight: 400 }}>
          Swipe
        </div>
      </div>
    </SlideFrame>
  );
}
