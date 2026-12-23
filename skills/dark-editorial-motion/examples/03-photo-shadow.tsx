import React from "react";
import { CanvasFrame } from "../primitives/CanvasFrame";
import { AtmosphericPlate } from "../primitives/AtmosphericPlate";
import { InteriorBlock, PeachHighlight } from "../primitives/EditorialType";
import { CANVAS, TIMING } from "../primitives/tokens";
import { resolveSlideTime } from "../primitives/motion";

export const previewCanvas = { width: CANVAS.width, height: CANVAS.height };

export const motionSpec = {
  durationSec: TIMING.interiorDuration,
  fps: TIMING.fps,
  stillTimeSec: TIMING.interiorStill,
};

export default function PhotoShadowSlide({ t }: { t?: number } = {}) {
  const time = resolveSlideTime(motionSpec.stillTimeSec, t);

  return (
    <CanvasFrame t={time} background="#080807" grainOpacity={0.1} grainFps={8}>
      <AtmosphericPlate
        t={time}
        mode="photo"
        src="./plates/architectural-shadow.webp"
        scrim
      />

      <InteriorBlock
        t={time}
        tag="Traces of Use"
        dissolveSeed={17}
        quoteSize={56}
        quote={
          <>
            Wear is not decay—
            <br />
            it is how matter{" "}
            <PeachHighlight t={time} appearAt={1.32}>
              learns silence
            </PeachHighlight>
            .
          </>
        }
        body="Aged timber darkens only after seasons of afternoon light. Cheap finishes look broken the moment they scratch, while solid wood, raw leather, and cast iron absorb every mark into a calmer patina."
      />
    </CanvasFrame>
  );
}
