import React from 'react'
import {
  CANVAS_4_5,
  NocturnalCanvas,
  ItalicQuote,
  AttributionLine,
} from '../primitives'

export const previewCanvas = CANVAS_4_5

export default function Slide07PallasmaaQuote() {
  return (
    <NocturnalCanvas canvas={CANVAS_4_5} align="center">
      <ItalicQuote size={62} marginBottom={54}>
        “The silence of architecture is a responsive, remembering silence. A
        powerful architectural experience silences all external noise; it
        focuses our attention on our very existence.”
      </ItalicQuote>
      <AttributionLine>
        — Juhani Pallasmaa, <em>The Eyes of the Skin</em> (1996)
      </AttributionLine>
    </NocturnalCanvas>
  )
}
