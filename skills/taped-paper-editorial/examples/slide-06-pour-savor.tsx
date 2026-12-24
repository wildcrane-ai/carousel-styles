import React from "react";
import {
  DisplayTitle,
  GRID,
  HaloBulletList,
  Kicker,
  LeadCopy,
  PALETTES,
  ProgressBar,
  SpeckledPaperFrame,
  TapedPolaroid,
} from "../primitives";

export const previewCanvas = { width: 1080, height: 1350 };

const palette = PALETTES.forestSage;
const tone = "tintedPrimary" as const;

export default function Slide06PourSavor() {
  return (
    <SpeckledPaperFrame palette={palette} tone={tone} seed={6}>
      <ProgressBar step={5} total={5} palette={palette} tone={tone} />

      <div
        style={{
          position: "absolute",
          top: GRID.kickerTop,
          left: GRID.marginX,
          width: GRID.contentWidth,
        }}
      >
        <Kicker>POUR &amp; SAVOR...</Kicker>
        <DisplayTitle style={{ marginTop: 18, whiteSpace: "pre-line" }}>
          {"Pour slow circles,\nsavor the quiet cup"}
        </DisplayTitle>
        <LeadCopy style={{ marginTop: 38 }}>
          Guide the water in two unhurried pulses, then let the final drawdown
          finish gently.
        </LeadCopy>
      </div>

      <div
        style={{
          position: "absolute",
          top: 690,
          left: GRID.marginX,
          width: 458,
        }}
      >
        <HaloBulletList
          palette={palette}
          tone={tone}
          gap={40}
          items={[
            "Trace slow circles near the center bed.",
            "Keep the spout low for a gentle stream.",
            "Swirl the carafe and savor your first sip.",
          ]}
        />
      </div>

      <TapedPolaroid
        src="./assets/editorial-01.webp"
        alt="Gooseneck kettle pouring slow water into a dripper above an amber glass carafe"
        width={450}
        height={530}
        rotate={-9}
        objectPosition="38% 58%"
        imgScale={1.06}
        tape={true}
        tapePosition="top-center"
        tapeWidth={240}
        tapeRotate={4}
        isCreamSurface={false}
        style={{
          position: "absolute",
          right: -34,
          bottom: -36,
          zIndex: 4,
        }}
      />
    </SpeckledPaperFrame>
  );
}
