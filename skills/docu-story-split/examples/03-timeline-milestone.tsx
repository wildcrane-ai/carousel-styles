import React from 'react'
import {
  SplitSlide,
  Highlight,
  StudioStage,
  FramedCard,
  DocumentaryTimeline,
} from '../primitives'

export const previewCanvas = { width: 1080, height: 1080 }

export default function ExampleTimelineMilestone() {
  return (
    <SplitSlide
      stage={
        <StudioStage variant="skySlate" padding="36px 76px">
          <FramedCard tone="polished">
            <DocumentaryTimeline
              kicker="24-MONTH ADAPTIVE REUSE"
              title="Four Phases From Locked Shed to Public Woodshop"
              accentTone="green"
              steps={[
                {
                  period: 'Months 1–3',
                  title: 'Replace street wall with sliding glass',
                  detail: 'Swapped a 9-foot brick fence for full-height glass bays so passersby see benches in motion.',
                  metric: '420 visitors',
                },
                {
                  period: 'Months 4–9',
                  title: 'Launch Wednesday repair clinic',
                  detail: 'Retired carpenters hosted free wobbly-chair and cabinet tune-ups every afternoon.',
                  metric: '46% return rate',
                },
                {
                  period: 'Months 10–18',
                  title: 'Open weeknight woodworking classes',
                  detail: 'After-work bench fees covered utilities and lease costs for the first time.',
                  metric: 'Break-even',
                  active: true,
                },
                {
                  period: 'Months 19–24',
                  title: 'Add 12 resident craft benches',
                  detail: 'Local woodworkers shared heavy saws, bringing steady lunch traffic to three neighboring shops.',
                  metric: '34K total visits',
                },
              ]}
            />
          </FramedCard>
        </StudioStage>
      }
      beats={[
        <>
          By month ten, weeknight classes pushed the woodshop to{' '}
          <Highlight tone="green" nowrap>
            full operating break-even
          </Highlight>
          .
        </>,
        'Neighbors never asked for another gallery ticket. They wanted one sturdy bench and a shared saw.',
        'Old buildings survive when ordinary people have a reason to push the door open on a Tuesday.',
      ]}
    />
  )
}
