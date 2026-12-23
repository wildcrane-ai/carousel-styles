import React from 'react'
import { CoverSlide, CoverMetric } from '../primitives'

export const previewCanvas = { width: 1080, height: 1080 }

export default function ExampleCover() {
  return (
    <CoverSlide
      seriesTitle="Civic Field Notes"
      seriesSubtitle="Adaptive Reuse Dispatch"
      backgroundNode={
        <div
          style={{
            width: '100%',
            height: '100%',
            background:
              'radial-gradient(circle at 50% 34%, #4D463D 0%, #26221D 48%, #0C0B0A 86%)',
          }}
        />
      }
      headline={
        <>
          A VACANT 1962 GRAIN SHED
          <br />
          TORE DOWN ITS BRICK WALLS
          <br />
          TO OPEN A PUBLIC WOODSHOP
          <br />
          FOR <CoverMetric>34,000 NEIGHBORS</CoverMetric>
        </>
      }
      swipeCue="Swipe for the full story →"
    />
  )
}
