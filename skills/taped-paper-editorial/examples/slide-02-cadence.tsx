import React from "react";
import {
  ConnectedTimelineList,
  DisplayTitle,
  GRID,
  Kicker,
  LeadCopy,
  PALETTES,
  ProgressBar,
  SemicircleCutout,
  SpeckledPaperFrame,
} from "../primitives";

export const previewCanvas = { width: 1080, height: 1350 };

const palette = PALETTES.forestSage;
const tone = "tintedDeep" as const;

export default function Slide02Cadence() {
  return (
    <SpeckledPaperFrame palette={palette} tone={tone} seed={2}>
      <ProgressBar step={1} total={5} palette={palette} tone={tone} />

      <div
        style={{
          position: "absolute",
          top: GRID.kickerTop,
          left: GRID.marginX,
          width: GRID.contentWidth,
        }}
      >
        <Kicker>BEFORE YOU POUR...</Kicker>
        <DisplayTitle style={{ marginTop: 18, whiteSpace: "pre-line" }}>
          {"Set your morning\ncadence first"}
        </DisplayTitle>
      </div>

      <div
        style={{
          position: "absolute",
          top: 526,
          left: GRID.marginX,
          width: GRID.contentWidth,
          display: "flex",
          alignItems: "center",
          gap: 60,
        }}
      >
        <SemicircleCutout
          src="./assets/editorial-02.webp"
          alt="Freshly roasted whole coffee beans in a white ceramic bowl"
          width={224}
          height={428}
          objectPosition="74% 56%"
          imgScale={1.15}
        />

        <ConnectedTimelineList
          palette={palette}
          tone={tone}
          gap={46}
          style={{ flex: 1 }}
          items={[
            "Weigh 18 grams of whole beans and set them beside your grinder.",
            "Warm filtered water to 93°C in your gooseneck kettle.",
            "Rest the dripper and paper filter over a clean, dry carafe.",
          ]}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: GRID.marginX,
          right: GRID.marginX,
          bottom: 84,
        }}
      >
        <LeadCopy>
          When every tool is already within reach, the ritual slows down before
          the first drop falls.
        </LeadCopy>
      </div>
    </SpeckledPaperFrame>
  );
}
