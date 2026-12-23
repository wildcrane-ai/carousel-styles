import React from 'react';
import { BracketBar, DisplayText, MediaPlate, MonoCanvas, Rule, SafeStage, TopIndex } from '../primitives';

export const previewCanvas = { width: 1080, height: 1350 };

export default function ExampleSplitOpener() {
  return (
    <MonoCanvas theme="dark" aspect="4:5">
      <TopIndex>01</TopIndex>
      <SafeStage top={196} bottom={200} gap={44} justify="center">
        <DisplayText align="left" size={78}>
          <div>One strong contrast</div>
          <div>beats ten busy slides.</div>
        </DisplayText>
        <Rule color="#FFFFFF" />
        <MediaPlate
          width="100%"
          height={460}
          placeholderLabel="Sharp 0px editorial photograph or seamless looping video"
        />
      </SafeStage>
      <BracketBar label="Swipe" bottom={98} />
    </MonoCanvas>
  );
}
