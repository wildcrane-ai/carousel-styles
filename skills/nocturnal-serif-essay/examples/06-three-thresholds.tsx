import React from 'react'
import {
  CANVAS_4_5,
  NocturnalCanvas,
  CornerSpecimenHeader,
  EssayParagraph,
  NumberedStepList,
} from '../primitives'

export const previewCanvas = CANVAS_4_5

export default function Slide06ThreeThresholds() {
  return (
    <NocturnalCanvas canvas={CANVAS_4_5} align="center">
      <CornerSpecimenHeader
        title={
          <>
            Three thresholds
            <br />
            that filter the street.
          </>
        }
        src="./plates/06-threshold-corner-dark.webp"
        alt="Dark-ground mezzotint engraving of a vaulted stone passage opening from a cobbled street into a moonlit courtyard"
        plateSize={230}
        polarity="dark"
        marginBottom={44}
      />
      <EssayParagraph marginBottom={36}>
        Silence rarely survives a single door. Acoustic refuge works in three
        deliberate layers:
      </EssayParagraph>
      <NumberedStepList
        items={[
          'The baffle. A recessed arcade or garden wall breaks direct traffic sound before you reach the entry.',
          'The vestibule. A shadowed passage bends the path so exterior noise decays around a stone corner.',
          'The chamber. Soft plaster, timber, and inward windows hold a calm floor where quiet voices carry.',
        ]}
        marginBottom={40}
      />
      <EssayParagraph bold marginBottom={0}>
        Move through all three and your pulse drops before you even sit down.
      </EssayParagraph>
    </NocturnalCanvas>
  )
}
