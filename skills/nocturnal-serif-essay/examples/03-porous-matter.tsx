import React from 'react'
import {
  CANVAS_4_5,
  NocturnalCanvas,
  LeadHeading,
  EssayParagraph,
  LeadInItem,
} from '../primitives'

export const previewCanvas = CANVAS_4_5

export default function Slide03PorousMatter() {
  return (
    <NocturnalCanvas canvas={CANVAS_4_5} align="center">
      <LeadHeading size={58} marginBottom={40}>
        Hard glass amplifies a street; porous matter calms it.
      </LeadHeading>
      <EssayParagraph compact marginBottom={32}>
        Before mechanical soundproofing existed, builders tuned rooms with mass,
        texture, and trapped air.
      </EssayParagraph>
      <LeadInItem
        compact
        lead="Lime plaster."
        body="Soft, microporous walls drink mid-frequency clatter instead of hurling voices back across a room."
        marginBottom={28}
      />
      <LeadInItem
        compact
        lead="Unvarnished timber."
        body="Heavy oak beams and plank floors flex microscopically, damping footsteps and low structural hum."
        marginBottom={28}
      />
      <LeadInItem
        compact
        lead="Rough stone and brick."
        body="Irregular masonry scatters sound waves unevenly so sharp echoes dissolve before they gather."
        marginBottom={28}
      />
      <LeadInItem
        compact
        lead="Deep reveals and shutters."
        body="Recessed windows break direct traffic waves before street noise can cross the sill."
        marginBottom={34}
      />
      <EssayParagraph compact bold marginBottom={0}>
        A room sounds generous when its surfaces absorb rather than defend.
      </EssayParagraph>
    </NocturnalCanvas>
  )
}
