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
const tone = "cream" as const;

export default function Slide03WarmRinse() {
  return (
    <SpeckledPaperFrame palette={palette} tone={tone} seed={3}>
      <ProgressBar step={2} total={5} palette={palette} tone={tone} />

      <div
        style={{
          position: "absolute",
          top: GRID.kickerTop,
          left: GRID.marginX,
          width: GRID.contentWidth,
        }}
      >
        <Kicker>WARM &amp; RINSE...</Kicker>
        <DisplayTitle style={{ marginTop: 18, whiteSpace: "pre-line" }}>
          {"Wake the ceramic\nand clear the paper"}
        </DisplayTitle>
      </div>

      <div
        style={{
          position: "absolute",
          top: 500,
          left: GRID.marginX + 164,
          width: GRID.contentWidth - 164,
        }}
      >
        <LeadCopy>
          A quick hot rinse clears any papery note and steadies your brew
          temperature from the very first pour.
        </LeadCopy>

        <HaloBulletList
          palette={palette}
          tone={tone}
          gap={34}
          style={{ marginTop: 42 }}
          items={[
            "Wet the entire fluted filter with a slow splash of hot water.",
            "Swirl the rinse water through the carafe, then empty it cleanly.",
          ]}
        />
      </div>

      <TapedPolaroid
        src="./assets/editorial-02.webp"
        alt="White ceramic pouring pitcher beside scattered coffee beans"
        width={356}
        height={366}
        rotate={-7}
        objectPosition="24% 18%"
        imgScale={1.1}
        tape={true}
        tapePosition="top-center"
        tapeWidth={210}
        tapeRotate={3}
        isCreamSurface={true}
        style={{
          position: "absolute",
          left: -28,
          bottom: -44,
          zIndex: 3,
        }}
      />

      <TapedPolaroid
        src="./assets/editorial-01.webp"
        alt="Pleated paper filter seated over a glass pour-over carafe"
        width={368}
        height={344}
        rotate={7}
        objectPosition="54% 62%"
        imgScale={1.08}
        tape={false}
        isCreamSurface={true}
        style={{
          position: "absolute",
          left: 268,
          bottom: -46,
          zIndex: 4,
        }}
      />
    </SpeckledPaperFrame>
  );
}
