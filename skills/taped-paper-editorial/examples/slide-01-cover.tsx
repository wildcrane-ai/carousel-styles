import React from "react";
import { CoverFrame, CoverLockup } from "../primitives";

export const previewCanvas = { width: 1080, height: 1350 };

export default function Slide01Cover() {
  return (
    <CoverFrame
      imageSrc="./assets/cover-macro.webp"
      imageAlt="Morning dew droplets resting on fresh sage leaves"
      objectPosition="center center"
      scrimStrength={0.18}
    >
      <CoverLockup
        title={"How to build a\ncalmer pour-over\ncoffee ritual"}
        titleSize={110}
        bottom={92}
        maxWidth={884}
      />
    </CoverFrame>
  );
}
