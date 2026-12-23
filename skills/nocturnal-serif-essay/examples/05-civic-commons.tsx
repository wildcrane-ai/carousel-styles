import React from 'react'
import {
  CANVAS_4_5,
  NocturnalCanvas,
  LeadHeading,
  EssayParagraph,
} from '../primitives'

export const previewCanvas = CANVAS_4_5

export default function Slide05CivicCommons() {
  return (
    <NocturnalCanvas canvas={CANVAS_4_5} align="center">
      <LeadHeading size={58} marginBottom={44}>
        Quiet is civic infrastructure,
        <br />
        not private luxury.
      </LeadHeading>
      <EssayParagraph>
        When neighborhoods erase their quiet interiors, stillness becomes a
        commodity. Those who can afford it retreat to soundproof towers, private
        clubs, and noise-canceling headphones; everyone else absorbs the
        exhaust.
      </EssayParagraph>
      <EssayParagraph>
        Great cities distribute quiet the way they distribute shade and clean
        water. Reading rooms, covered passages, pocket gardens, and unhurried
        teahouses let strangers share silence without paying admission.
      </EssayParagraph>
      <EssayParagraph>
        Inside a quiet public room, vigilance drops. You notice the grain of a
        wooden table, the cadence of rain on stone, and the presence of
        neighbors who are no longer competing to be heard.
      </EssayParagraph>
      <EssayParagraph bold marginBottom={0}>
        A neighborhood grows kinder the moment its architecture stops shouting.
      </EssayParagraph>
    </NocturnalCanvas>
  )
}
