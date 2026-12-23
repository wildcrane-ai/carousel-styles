import React from "react";
import { CanvasFrame } from "../primitives/CanvasFrame";
import { AtmosphericPlate } from "../primitives/AtmosphericPlate";
import { CondensedLine, HandwrittenTag, InkDissolve, OutroEssay, PeachHighlight } from "../primitives/EditorialType";
import { CANVAS, COLORS, TIMING } from "../primitives/tokens";
import { resolveSlideTime } from "../primitives/motion";

export const previewCanvas = { width: CANVAS.width, height: CANVAS.height };

export const motionSpec = {
  durationSec: TIMING.outroDuration,
  fps: TIMING.fps,
  stillTimeSec: TIMING.outroStill,
};

export default function OutroSlide({ t }: { t?: number } = {}) {
  const time = resolveSlideTime(motionSpec.stillTimeSec, t);

  const miniLockup = (
    <div
      style={{
        display: "inline-flex",
        alignItems: "flex-end",
        gap: 24,
        transform: "scale(0.45)",
        transformOrigin: "center center",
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
            <PeachHighlight t={time} appearAt={0.55} flicker={false} roughEdge>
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
      <AtmosphericPlate t={time} mode="charcoal-paper" seedOffset={9} />

      <div
        style={{
          position: "absolute",
          top: 170,
          left: 0,
          right: 0,
          zIndex: 20,
          display: "flex",
          justifyContent: "center",
          transform: "translateX(24px)",
        }}
      >
        <InkDissolve t={time} startSec={0.08} endSec={0.82} id="en-outro-cover" seed={23}>
          {miniLockup}
        </InkDissolve>
      </div>

      <OutroEssay
        t={time}
        top={506}
        thesis="Well-made things never shout; they settle into time."
        paragraphs={[
          "We often mistake novelty for richness. Yet the objects that stay beside us for a decade are almost always the worn ones—softened at the edges, unbothered by trends, steady in the hand.",
          "Before bringing something new into your daily space, ask one question: three years from now, when the shine is gone and the surface carries marks, will it make the room feel calmer? If yes, time is on its side.",
        ]}
        manifesto="OWN LESS. KEEP WHAT GROWS QUIET WITH TIME."
      />
    </CanvasFrame>
  );
}
