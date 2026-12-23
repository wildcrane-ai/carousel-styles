import React from 'react'
import {
  SplitSlide,
  Highlight,
  StudioStage,
  FramedCard,
  DocumentaryDataBar,
  InkAnnotation,
} from '../primitives'

export const previewCanvas = { width: 1080, height: 1080 }

export default function ExampleAnnotatedBreakdown() {
  return (
    <SplitSlide
      stage={
        <StudioStage variant="neutral" padding="34px 48px">
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '34px',
            }}
          >
            <div style={{ flex: '1 1 64%', height: '94%' }}>
              <FramedCard tone="raw">
                <DocumentaryDataBar
                  kicker="FIELD AUDIT · SPACE UTILIZATION"
                  title="Weekly Building Occupancy Before Renovation"
                  items={[
                    { label: 'Weekday mornings', valueLabel: '9%', percent: 9, emphasis: 'red', note: 'locked gate' },
                    { label: 'Weekday evenings', valueLabel: '24%', percent: 24 },
                    { label: 'Weekend mornings', valueLabel: '41%', percent: 41 },
                    { label: 'Rainy days all-day', valueLabel: '6%', percent: 6, emphasis: 'red' },
                  ]}
                  footnote="Source: 30-day manual doorway counter & custodian shift logs"
                />
              </FramedCard>
            </div>

            <div style={{ flex: '0 0 28%', marginTop: '-26px' }}>
              <InkAnnotation
                direction="left"
                fontSize={40}
                lines={['Empty almost', 'every weekday']}
              />
            </div>
          </div>
        </StudioStage>
      }
      beats={[
        'Before drawing a single blueprint, the team stood outside with a clicker for thirty straight days.',
        <>
          The problem wasn’t the structure—tall brick walls made it{' '}
          <Highlight tone="red" nowrap>
            closed off and invisible
          </Highlight>
          .
        </>,
        'When a civic building sits dark all week, even a pricey remodel turns into dead weight.',
      ]}
    />
  )
}
