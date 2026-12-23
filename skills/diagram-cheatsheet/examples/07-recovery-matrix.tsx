import React from 'react'
import {
  ACCENTS,
  ArrowLine,
  CanvasFrame,
  ConceptPill,
  FONTS,
  NEUTRALS,
  SlideFooter,
  SlideHeader,
  TONES,
  type SemanticTone,
} from '../primitives'

export const previewCanvas = { width: 1080, height: 1350 }

interface RecoveryRow {
  tone: SemanticTone
  scenario: string
  trigger: string
  stepA: string
  stepB: string
  outcome: string
  verdict: string
  savings: string
  costTag: string
}

const ROWS: RecoveryRow[] = [
  {
    tone: 'orange',
    scenario: 'Late Inbound',
    trigger: '+15m Arrival Slip',
    stepA: '2× Clean Crew',
    stepB: 'Dual-Door Board',
    outcome: '35m Turn',
    verdict: 'Deploy when next leg feeds a banked hub wave.',
    savings: 'SAVES 7–10m',
    costTag: 'Extra Staff',
  },
  {
    tone: 'violet',
    scenario: 'Fuel Delay',
    trigger: 'Hydrant Slip',
    stepA: 'Fire-Guard Set',
    stepB: 'Board w/ Fuel',
    outcome: 'Parallel Fill',
    verdict: 'Use only with jetbridge docked & belts unfastened.',
    savings: 'SAVES 8–12m',
    costTag: 'Crew Standby',
  },
  {
    tone: 'cobalt',
    scenario: 'Tight Transfers',
    trigger: 'Hub Bank <25m',
    stepA: 'Split Hot-Tail',
    stepB: 'Direct Runner',
    outcome: 'Skip Sort Pier',
    verdict: 'Trigger for >8 connecting bags from one late feeder.',
    savings: 'SAVES 5–8m',
    costTag: 'Dedicated Tug',
  },
  {
    tone: 'rose',
    scenario: 'ATC Slot Hold',
    trigger: 'CTOT +25m Hold',
    stepA: 'Hold at Gate',
    stepB: 'Stay on PCA',
    outcome: 'No Tarmac Wait',
    verdict: 'Board 15m prior to new TSAT; protect cabin comfort.',
    savings: 'SAVES FUEL',
    costTag: 'Gate Occupied',
  },
  {
    tone: 'emerald',
    scenario: 'Catering Late',
    trigger: 'Galley +12m',
    stepA: 'Skip Hot Carts',
    stepB: 'Dry + Water',
    outcome: 'On-Time Close',
    verdict: 'Approve on <2h domestic legs to protect OTP slot.',
    savings: 'SAVES 6–9m',
    costTag: 'Light Service',
  },
  {
    tone: 'amber',
    scenario: 'No-Show Bag',
    trigger: 'Missing at T-12',
    stepA: 'Scan Bag ID',
    stepB: 'Pull Aft ULD',
    outcome: 'PPBM Clear',
    verdict: 'Start pull at T-12; never hold whole plane past T-05.',
    savings: 'SAVES 4–7m',
    costTag: 'Risk Late Pax',
  },
]

export default function Slide07RecoveryMatrix() {
  return (
    <CanvasFrame ratio="4:5" surface="board" dotGrid>
      <SlideHeader
        title="Turnaround Recovery"
        highlightPill="TRADE-OFFS"
        subtitle="When the clock slips, TRC triggers the fastest safe recovery lever and accepts the trade-off."
        seriesTag="CHEAT-SHEET"
        compact
      />

      {/* Column Header Bar */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '186px 432px 1fr',
          gap: 10,
          padding: '8px 14px',
          backgroundColor: NEUTRALS.ink,
          color: '#FFFFFF',
          borderRadius: 12,
          fontSize: 13.5,
          fontWeight: 800,
          fontFamily: FONTS.mono,
          letterSpacing: '0.04em',
          marginBottom: 12,
          flexShrink: 0,
        }}
      >
        <span>SCENARIO &amp; TRIGGER</span>
        <span>RECOVERY LEVER MINI-FLOW</span>
        <span>WHEN TO USE &amp; TRADE-OFF</span>
      </div>

      {/* 6 Semantic Trade-off Rows */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 11, minHeight: 0 }}>
        {ROWS.map((row) => {
          const c = TONES[row.tone]
          return (
            <div
              key={row.scenario}
              style={{
                flex: 1,
                display: 'grid',
                gridTemplateColumns: '186px 432px 1fr',
                gap: 0,
                backgroundColor: '#FFFFFF',
                border: `1.8px solid ${c.border}`,
                borderRadius: 15,
                overflow: 'hidden',
                alignItems: 'stretch',
              }}
            >
              {/* Left Semantic Category Band */}
              <div
                style={{
                  backgroundColor: c.tint,
                  borderRight: `2px dashed ${c.border}`,
                  padding: '10px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 6,
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 8,
                    backgroundColor: c.header,
                  }}
                />
                <div style={{ paddingLeft: 6, fontSize: 19, fontWeight: 800, color: NEUTRALS.ink, lineHeight: 1.15 }}>
                  {row.scenario}
                </div>
                <div style={{ paddingLeft: 6 }}>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: 12.5,
                      fontWeight: 800,
                      fontFamily: FONTS.mono,
                      color: c.ink,
                      backgroundColor: '#FFFFFF',
                      border: `1.2px solid ${c.border}`,
                      borderRadius: 6,
                      padding: '2px 8px',
                    }}
                  >
                    {row.trigger}
                  </span>
                </div>
              </div>

              {/* Middle Inline Mini-Flow Schematic */}
              <div
                style={{
                  padding: '10px 12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 4,
                }}
              >
                <ConceptPill tone={row.tone} label={row.stepA} size="sm" style={{ padding: '6px 9px', fontSize: 13 }} />
                <ArrowLine direction="right" length={18} color={c.header} strokeWidth={2.2} />
                <ConceptPill tone={row.tone} label={row.stepB} size="sm" style={{ padding: '6px 9px', fontSize: 13 }} />
                <ArrowLine direction="right" length={18} color={ACCENTS.forwardFlow} strokeWidth={2.2} />
                <ConceptPill
                  tone={row.tone}
                  label={row.outcome}
                  size="sm"
                  solid
                  style={{ padding: '6px 9px', fontSize: 13 }}
                />
              </div>

              {/* Right Verdict & Trade-off Column */}
              <div
                style={{
                  borderLeft: `1.5px solid ${NEUTRALS.hairline}`,
                  padding: '10px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 7,
                  backgroundColor: '#FCFDFE',
                }}
              >
                <div style={{ fontSize: 14.5, fontWeight: 500, color: NEUTRALS.ink, lineHeight: 1.3 }}>
                  <strong style={{ fontWeight: 800, color: c.ink }}>Use when:</strong> {row.verdict}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      fontFamily: FONTS.mono,
                      backgroundColor: TONES.emerald.tint,
                      color: TONES.emerald.ink,
                      border: `1.2px solid ${TONES.emerald.border}`,
                      borderRadius: 6,
                      padding: '2px 8px',
                    }}
                  >
                    {row.savings}
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      fontFamily: FONTS.mono,
                      backgroundColor: '#F1F5F9',
                      color: NEUTRALS.inkMuted,
                      border: `1.2px solid ${NEUTRALS.border}`,
                      borderRadius: 6,
                      padding: '2px 8px',
                    }}
                  >
                    COST: {row.costTag}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Bottom Actionable Decision Rule Summary Bar */}
      <div
        style={{
          marginTop: 14,
          backgroundColor: TONES.emerald.tint,
          border: `2px dashed ${TONES.emerald.header}`,
          borderRadius: 14,
          padding: '12px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              backgroundColor: TONES.emerald.header,
              color: '#FFFFFF',
              fontFamily: FONTS.mono,
              fontSize: 13.5,
              fontWeight: 800,
              padding: '5px 11px',
              borderRadius: 8,
              whiteSpace: 'nowrap',
            }}
          >
            GOLDEN RULE
          </span>
          <span style={{ fontSize: 15.5, fontWeight: 700, color: NEUTRALS.ink, lineHeight: 1.3 }}>
            Always protect the cabin critical path first—never trade fuel bonding, escape clearances, or CG trim
            accuracy for 3 minutes.
          </span>
        </div>
      </div>

      <SlideFooter left="GROUND OPERATIONS BLUEPRINT" right="07 / 07" />
    </CanvasFrame>
  )
}
