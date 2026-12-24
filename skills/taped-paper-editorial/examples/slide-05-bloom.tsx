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
  SubKicker,
  TapedPolaroid,
} from "../primitives";

export const previewCanvas = { width: 1080, height: 1350 };

const palette = PALETTES.forestSage;
const tone = "creamAlt" as const;

export default function Slide05Bloom() {
  return (
    <SpeckledPaperFrame
      palette={palette}
      tone={tone}
      seed={5}
      tornBottom={true}
      tornHeight={56}
    >
      <ProgressBar step={4} total={5} palette={palette} tone={tone} />

      <div
        style={{
          position: "absolute",
          top: GRID.kickerTop,
          left: GRID.marginX,
          width: GRID.contentWidth,
        }}
      >
        <Kicker>THE BLOOM...</Kicker>
        <DisplayTitle style={{ marginTop: 18, whiteSpace: "pre-line" }}>
          {"Let the coffee bed\nbreathe first"}
        </DisplayTitle>
        <SubKicker>(about 45 unhurried seconds)</SubKicker>
        <LeadCopy style={{ marginTop: 34 }}>
          Wet the grounds with twice their weight in water, then pause as
          trapped gas rises.
        </LeadCopy>
      </div>

      <TapedPolaroid
        src="./assets/editorial-01.webp"
        alt="Close-up of blooming coffee bed inside a fluted paper filter"
        width={418}
        height={468}
        rotate={-8}
        objectPosition="56% 54%"
        imgScale={1.24}
        tape={true}
        tapePosition="top-center"
        tapeWidth={230}
        tapeRotate={3}
        isCreamSurface={true}
        style={{
          position: "absolute",
          left: -34,
          bottom: -18,
          zIndex: 4,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 736,
          left: 458,
          width: 524,
        }}
      >
        <HaloBulletList
          palette={palette}
          tone={tone}
          gap={38}
          items={[
            "Pour 36 grams of water in one slow center spiral.",
            "Watch the dome swell and settle as bubbles release.",
            "Resist stirring; let gravity level the wet bed.",
          ]}
        />
      </div>
    </SpeckledPaperFrame>
  );
}
