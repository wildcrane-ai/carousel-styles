import React from 'react'
import {
  CANVAS_4_5,
  NocturnalCanvas,
  PortraitSpecimenRow,
  EssayParagraph,
} from '../primitives'

export const previewCanvas = CANVAS_4_5

export default function Slide04BramantesCloister() {
  return (
    <NocturnalCanvas canvas={CANVAS_4_5} align="center">
      <PortraitSpecimenRow
        src="./plates/04-cloister-portrait.webp"
        alt="Monochrome archival photograph of a quiet Renaissance travertine cloister arcade in Rome"
        title={
          <>
            Bramante’s
            <br />
            Cloister
          </>
        }
        titleSize={78}
        italicMeta="Santa Maria della Pace, Rome"
        subtitle="1504 • Travertine arcade & civic court"
        polarity="dark"
        marginBottom={52}
      />
      <EssayParagraph compact marginBottom={28}>
        Steps from the clamor of Piazza Navona, Donato Bramante carved a square
        courtyard out of dense medieval Rome. No heavy gates bar the street;
        only a narrow stone passage turns the visitor ninety degrees.
      </EssayParagraph>
      <EssayParagraph compact marginBottom={28}>
        Inside, two stacked travertine arcades catch sunlight high on the upper
        loggia while shielding the ground walk in deep shadow. Traffic noise
        drops away within ten paces, replaced by soft footsteps and distant
        bells.
      </EssayParagraph>
      <EssayParagraph compact marginBottom={0}>
        Its lesson is civic, not monastic. A city earns true stillness by
        bending geometry around its crowds—giving strangers a threshold where
        public space slows down.
      </EssayParagraph>
    </NocturnalCanvas>
  )
}
