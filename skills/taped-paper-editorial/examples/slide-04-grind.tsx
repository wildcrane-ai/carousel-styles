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
const tone = "tintedSecondary" as const;

export default function Slide04Grind() {
  return (
    <SpeckledPaperFrame palette={palette} tone={tone} seed={4}>
      <ProgressBar step={3} total={5} palette={palette} tone={tone} />

      <div
        style={{
          position: "absolute",
          top: GRID.kickerTop,
          left: GRID.marginX,
          width: GRID.contentWidth,
        }}
      >
        <Kicker>THE GRIND...</Kicker>
        <DisplayTitle style={{ marginTop: 18, whiteSpace: "pre-line" }}>
          {"Dial in an even\nmedium-fine grind"}
        </DisplayTitle>
      </div>

      <div
        style={{
          position: "absolute",
          top: 500,
          left: GRID.marginX,
          width: 484,
        }}
      >
        <LeadCopy>
          Grind size sets your brew pace. Aim for the quiet feel of fine sea
          salt.
        </LeadCopy>

        <HaloBulletList
          palette={palette}
          tone={tone}
          gap={36}
          style={{ marginTop: 46 }}
          items={[
            "Grind fresh just before water touches the filter.",
            "Bitter cup? Nudge your burr one click coarser.",
            "Flat or sour? Step finer so water lingers longer.",
          ]}
        />
      </div>

      <TapedPolaroid
        src="./assets/editorial-02.webp"
        alt="Whole roasted coffee beans filling a ceramic dosing bowl"
        width={460}
        height={660}
        rotate={-5}
        objectPosition="32% 76%"
        imgScale={1.12}
        tape={false}
        isCreamSurface={false}
        style={{
          position: "absolute",
          right: -46,
          top: 534,
          zIndex: 4,
        }}
      />
    </SpeckledPaperFrame>
  );
}
