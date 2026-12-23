import React from "react";
import { CanvasFrame } from "../primitives/CanvasFrame";
import { AtmosphericPlate } from "../primitives/AtmosphericPlate";
import { InteriorBlock } from "../primitives/EditorialType";
import { CANVAS, TIMING } from "../primitives/tokens";
import { resolveSlideTime } from "../primitives/motion";

export const previewCanvas = { width: CANVAS.width, height: CANVAS.height };

export const motionSpec = {
  durationSec: TIMING.interiorDuration,
  fps: TIMING.fps,
  stillTimeSec: TIMING.interiorStill,
};

export default function BokehPatinaSlide({ t }: { t?: number } = {}) {
  const time = resolveSlideTime(motionSpec.stillTimeSec, t);

  return (
    <CanvasFrame t={time} background="#080705" grainOpacity={0.09} grainFps={8}>
      <AtmosphericPlate t={time} mode="bokeh-warm" seedOffset={2} scrim />

      <InteriorBlock
        t={time}
        tag="First Impression"
        dissolveSeed={11}
        quoteSize={58}
        quote={
          <>
            Brand-new objects
            <br />
            arrive loud and restless.
          </>
        }
        body="Fresh lacquer, sharp bevels, and pristine surfaces all demand attention on day one. Yet the things we actually live with never hold us through spectacle—they earn trust as daily touch softens their glare."
      />
    </CanvasFrame>
  );
}
