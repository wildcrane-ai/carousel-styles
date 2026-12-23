import React from 'react'
import {
  CANVAS_4_5,
  NocturnalCanvas,
  HeroPlateFrame,
  DisplayTitle,
  CoverSubtitle,
} from '../primitives'

export const previewCanvas = CANVAS_4_5

export default function Slide01Cover() {
  return (
    <NocturnalCanvas canvas={CANVAS_4_5} align="center">
      <HeroPlateFrame
        src="./plates/01-cover-courtyard-engraving.webp"
        alt="Seventeenth-century copperplate engraving of a vaulted stone civic courtyard inside a dense historic city"
        height={610}
        polarity="light"
        marginBottom={60}
      />
      <DisplayTitle size={94} marginBottom={28}>
        Why Quiet Rooms
        <br />
        Make Better Cities
      </DisplayTitle>
      <CoverSubtitle size={41}>
        How courtyards, porous stone, and acoustic thresholds restore public
        life in dense neighborhoods.
      </CoverSubtitle>
    </NocturnalCanvas>
  )
}
