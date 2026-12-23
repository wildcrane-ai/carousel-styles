import React from "react";
import {
  AsymmetricRail,
  CANVAS,
  COLORS,
  CenteredStage,
  PhotoCard,
  RADIUS,
  SlideFrame,
  SPACE,
  TYPE,
} from "../primitives";

export const previewCanvas = CANVAS.ig45;

export default function ExampleNumberedStep() {
  return (
    <SlideFrame
      padding={`${SPACE.xl}px ${SPACE.marginX}px ${SPACE.xxl}px`}
      style={{ justifyContent: "space-between" }}
    >
      <AsymmetricRail
        left={
          <span
            style={{
              fontSize: 78,
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            01
          </span>
        }
        right={
          <h1
            style={{
              margin: 0,
              fontSize: 74,
              fontWeight: 400,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
            }}
          >
            定好主视觉比例
          </h1>
        }
      />

      <div style={{ padding: "0 20px" }}>
        <CenteredStage style={{ height: 540 }}>
          <PhotoCard
            src="./assets/step-visual.jpg"
            alt="Centered focal visual"
            radius={RADIUS.stageCard}
          />
        </CenteredStage>
      </div>

      <AsymmetricRail
        right={
          <p
            style={{
              margin: 0,
              ...TYPE.stepStatementZh,
              color: COLORS.inkPrimary,
              textWrap: "pretty",
            }}
          >
            在居中位置只放一张干净的主视觉，让标题、画面与结论沿着同一条左轨自然展开。
          </p>
        }
      />
    </SlideFrame>
  );
}
