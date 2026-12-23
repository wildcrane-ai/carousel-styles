import React from 'react'
import {
  CANVAS_4_5,
  NocturnalCanvas,
  LeadHeading,
  EssayParagraph,
} from '../primitives'

export const previewCanvas = CANVAS_4_5

export default function Slide02NoiseAndDensity() {
  return (
    <NocturnalCanvas canvas={CANVAS_4_5} align="center">
      <LeadHeading size={58} marginBottom={44}>
        Modern cities mistake density for noise.
      </LeadHeading>
      <EssayParagraph>
        Walk through most contemporary districts and the street never lets go of
        your ears. Glass curtain walls bounce engines and sirens back into the
        pavement, turning every sidewalk into a shallow echo chamber.
      </EssayParagraph>
      <EssayParagraph>
        Because modern construction treats quiet as a mechanical seal rather
        than a spatial craft, stillness gets locked behind triple-glazed towers
        and private apartments. The shared realm is left loud by default.
      </EssayParagraph>
      <EssayParagraph>
        Yet the densest historic quarters of Rome, Kyoto, and Fez were never
        loud everywhere. A few paces off a market lane, you stepped into a
        cloister or shaded court where water and footsteps replaced the street.
      </EssayParagraph>
      <EssayParagraph bold marginBottom={0}>
        Quiet was never the enemy of urban life—it was the counterweight that
        made density livable.
      </EssayParagraph>
    </NocturnalCanvas>
  )
}
