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

export default function CoolSilenceSlide({ t }: { t?: number } = {}) {
  const time = resolveSlideTime(motionSpec.stillTimeSec, t);

  return (
    <CanvasFrame t={time} background="#06080B" grainOpacity={0.09} grainFps={8}>
      <AtmosphericPlate t={time} mode="bokeh-cool" seedOffset={5} scrim />

      <InteriorBlock
        t={time}
        tag="Noise vs. Stillness"
        dissolveSeed={29}
        quoteSize={56}
        quote={
          <>
            Design built to chase trends
            <br />
            rarely survives quiet rooms.
          </>
        }
        body="Loud silhouettes and novelty details turn into visual static once the hype fades. Honest proportion and natural material age in the opposite direction—quieting not just themselves, but the room around them."
      />
    </CanvasFrame>
  );
}
