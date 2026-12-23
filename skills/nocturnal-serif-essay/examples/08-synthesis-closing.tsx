import React from 'react'
import {
  CANVAS_4_5,
  NocturnalCanvas,
  CornerSpecimenHeader,
  LeadInItem,
  ClosingReflection,
} from '../primitives'

export const previewCanvas = CANVAS_4_5

export default function Slide08SynthesisClosing() {
  return (
    <NocturnalCanvas canvas={CANVAS_4_5} align="center">
      <CornerSpecimenHeader
        title={
          <>
            Building cities that
            <br />
            know how to listen.
          </>
        }
        src="./plates/08-acoustics-woodcut-inverted.webp"
        alt="Inverted white-on-black Renaissance woodcut schematic of concentric acoustic waves attenuating inside a square cloister geometry"
        plateSize={230}
        polarity="dark"
        marginBottom={42}
      />
      <LeadInItem
        compact
        lead="Density needs refuge."
        body="Crowded streets stay humane when stillness lives a few paces away."
        marginBottom={24}
      />
      <LeadInItem
        compact
        lead="Porosity beats sealing."
        body="Lime, timber, and brick absorb clatter more warmly than sealed glass."
        marginBottom={24}
      />
      <LeadInItem
        compact
        lead="Thresholds do the work."
        body="Arcades, turns, and vestibules filter chaos without shutting the city out."
        marginBottom={24}
      />
      <LeadInItem
        compact
        lead="Quiet is shared wealth."
        body="Libraries, cloisters, and courts keep calm accessible to every resident."
        marginBottom={24}
      />
      <LeadInItem
        compact
        lead="Attention follows acoustics."
        body="We think and converse at the tempo our rooms allow."
        marginBottom={28}
      />
      <ClosingReflection marginTop={16}>
        The measure of a city is not how loudly it hums—
        <br />
        it is how gently it holds you once you step inside.
      </ClosingReflection>
    </NocturnalCanvas>
  )
}
