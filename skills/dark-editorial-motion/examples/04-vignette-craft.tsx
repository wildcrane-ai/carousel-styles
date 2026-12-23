import React from "react";
import { CanvasFrame } from "../primitives/CanvasFrame";
import { FramedVignette, InteriorBlock, PeachHighlight } from "../primitives/EditorialType";
import { CANVAS, COLORS, TIMING } from "../primitives/tokens";
import { resolveSlideTime } from "../primitives/motion";

export const previewCanvas = { width: CANVAS.width, height: CANVAS.height };

export const motionSpec = {
  durationSec: TIMING.interiorDuration,
  fps: TIMING.fps,
  stillTimeSec: TIMING.interiorStill,
};

export default function VignetteCraftSlide({ t }: { t?: number } = {}) {
  const time = resolveSlideTime(motionSpec.stillTimeSec, t);

  return (
    <CanvasFrame t={time} background={COLORS.bgCharcoal} grainOpacity={0.1} grainFps={6}>
      <FramedVignette t={time} src="./plates/ceramic-still-life.webp" />

      <InteriorBlock
        t={time}
        tag="Quiet Utility"
        dissolveSeed={23}
        bottom={124}
        quoteSize={54}
        quote={
          <>
            Enduring craft never begs
            <br />
            for applause—it leaves
            <br />
            <PeachHighlight t={time} appearAt={1.32} bracketed>
              measured order
            </PeachHighlight>
            .
          </>
        }
        body="The weight of stoneware, the tooth of handmade paper, the cool heft of brass—each asks your hands to slow down. An object truly enters your life the day you stop admiring it and simply reach for it."
      />
    </CanvasFrame>
  );
}
