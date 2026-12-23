import React from "react";
import { CanvasFrame } from "../primitives/CanvasFrame";
import { AtmosphericPlate } from "../primitives/AtmosphericPlate";
import { CondensedLine, HandwrittenTag, InkDissolve, PeachHighlight } from "../primitives/EditorialType";
import { CANVAS, COLORS, TIMING } from "../primitives/tokens";
import { resolveSlideTime } from "../primitives/motion";

export const previewCanvas = { width: CANVAS.width, height: CANVAS.height };

export const motionSpec = {
  durationSec: TIMING.coverDuration,
  fps: TIMING.fps,
  stillTimeSec: TIMING.coverStill,
};

export default function CoverSlide({ t }: { t?: number } = {}) {
  const time = resolveSlideTime(motionSpec.stillTimeSec, t);

  const lockup = (
    <div
      style={{
        display: "inline-flex",
        alignItems: "flex-end",
        gap: 24,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          textAlign: "right",
          width: 470,
        }}
      >
        <div style={{ marginBottom: 12 }}>
          <CondensedLine size={32} scaleX={0.82} weight={700} align="right" letterSpacing="0.08em">
            ON MATERIAL TIME
          </CondensedLine>
        </div>
        <div style={{ marginBottom: 6 }}>
          <CondensedLine size={72} scaleX={0.74} weight={900} align="right" lineHeight={1.04}>
            WHY GOOD{" "}
            <PeachHighlight t={time} appearAt={0.85} flicker roughEdge>
              THINGS
            </PeachHighlight>
          </CondensedLine>
        </div>
        <div>
          <CondensedLine size={72} scaleX={0.74} weight={900} align="right" lineHeight={1.04}>
            ALWAYS GROW
          </CondensedLine>
        </div>
        <div style={{ marginTop: 14 }}>
          <HandwrittenTag
            text="The Patina of Quiet Craft"
            quoted={false}
            t={time}
            startSec={0.45}
            durationSec={0.68}
            size={36}
            align="left"
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          width: 340,
        }}
      >
        <CondensedLine
          size={172}
          scaleX={0.56}
          weight={900}
          align="left"
          lineHeight={0.9}
          letterSpacing="-0.02em"
        >
          QUIET
        </CondensedLine>
        <div style={{ marginTop: 24 }}>
          <CondensedLine size={30} scaleX={0.78} weight={700} align="left" letterSpacing="0.07em">
            A STUDY IN PATINA
          </CondensedLine>
        </div>
      </div>
    </div>
  );

  return (
    <CanvasFrame t={time} background={COLORS.bgVoid} grainOpacity={0.12} grainFps={4}>
      <AtmosphericPlate
        t={time}
        mode="charcoal-paper"
        seedOffset={1}
        showEditorialRing
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: "translateX(56px)",
        }}
      >
        <InkDissolve t={time} startSec={0.08} endSec={0.82} id="en-cover-1" seed={23}>
          {lockup}
        </InkDissolve>
      </div>
    </CanvasFrame>
  );
}
