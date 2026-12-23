import React from 'react'
import {
  CanvasFrame,
  ConceptPill,
  DashedModuleCard,
  FONTS,
  NEUTRALS,
  RadialDonutHub,
  SlideFooter,
  SlideHeader,
  TONES,
} from '../primitives'

export const previewCanvas = { width: 1080, height: 1350 }

export default function Slide03DispatchHub() {
  // Inner stage dimensions: 992w x 1060h
  // Hub centered at (496, 515), size = 326 -> rOuter = 153
  // RadialDonutHub 5 segments clockwise from 12 o'clock:
  //   0: 0°–72° (mid 36° = Top-Right) -> orange (Gate Agents)
  //   1: 72°–144° (mid 108° = Right) -> rose (ATC & Apron)
  //   2: 144°–216° (mid 180° = Bottom) -> emerald (Load Control)
  //   3: 216°–288° (mid 252° = Left) -> violet (Ramp Lead)
  //   4: 288°–360° (mid 324° = Top-Left) -> cobalt (Flight Deck)

  return (
    <CanvasFrame ratio="4:5" surface="board" dotGrid>
      <SlideHeader
        title="Dispatch Coordination Hub"
        highlightPill="TRC COMMAND"
        subtitle="The Turnaround Coordinator (TRC) syncs 5 independent ground channels into one release clock."
        seriesTag="COORDINATION"
        compact
      />

      {/* Radial Hub-and-Spoke Stage */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          width: '100%',
          minHeight: 0,
        }}
      >
        {/* SVG Dashed Spokes connecting Donut Rim to 5 Perimeter Cards */}
        <svg
          width="992"
          height="1080"
          viewBox="0 0 992 1080"
          fill="none"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          {/* Spoke 4 (Cobalt, Top-Left ~324°): rim ~(406, 392) -> card bottom ~(312, 266) */}
          <path
            d="M 406 392 Q 364 334 318 272"
            stroke={TONES.cobalt.header}
            strokeWidth="2.8"
            strokeDasharray="8 6"
          />
          <polygon points="313,265 326,271 317,280" fill={TONES.cobalt.header} />

          {/* Spoke 0 (Orange, Top-Right ~36°): rim ~(586, 392) -> card bottom ~(674, 272) */}
          <path
            d="M 586 392 Q 628 334 674 272"
            stroke={TONES.orange.header}
            strokeWidth="2.8"
            strokeDasharray="8 6"
          />
          <polygon points="679,265 675,280 666,271" fill={TONES.orange.header} />

          {/* Spoke 3 (Violet, Mid-Left ~252°): rim ~(352, 560) -> card right (282, 575) */}
          <path
            d="M 352 560 Q 322 572 288 576"
            stroke={TONES.violet.header}
            strokeWidth="2.8"
            strokeDasharray="8 6"
          />
          <polygon points="280,577 292,570 292,583" fill={TONES.violet.header} />

          {/* Spoke 1 (Rose, Mid-Right ~108°): rim ~(640, 560) -> card left (710, 575) */}
          <path
            d="M 640 560 Q 670 572 704 576"
            stroke={TONES.rose.header}
            strokeWidth="2.8"
            strokeDasharray="8 6"
          />
          <polygon points="712,577 700,570 700,583" fill={TONES.rose.header} />

          {/* Spoke 2 (Emerald, Bottom ~180°): rim (496, 668) -> bottom card tab top (496, 804) */}
          <path
            d="M 496 668 L 496 798"
            stroke={TONES.emerald.header}
            strokeWidth="2.8"
            strokeDasharray="8 6"
          />
          <polygon points="489,794 496,807 503,794" fill={TONES.emerald.header} />

          {/* Subtle Concentric Orbit Guide */}
          <circle
            cx="496"
            cy="515"
            r="190"
            stroke="#CBD5E1"
            strokeWidth="1.4"
            strokeDasharray="4 6"
            opacity="0.7"
          />
        </svg>

        {/* Central Radial Donut Hub */}
        <div
          style={{
            position: 'absolute',
            left: 496 - 163,
            top: 515 - 163,
            zIndex: 3,
          }}
        >
          <RadialDonutHub
            size={326}
            innerRadiusRatio={0.44}
            centerLines={['TRC', 'DISPATCH', 'HUB']}
            segments={[
              { label: ['GATE', 'AGENTS'], tone: 'orange' },
              { label: ['ATC &', 'APRON'], tone: 'rose' },
              { label: ['LOAD', 'CONTROL'], tone: 'emerald' },
              { label: ['RAMP', 'LEAD'], tone: 'violet' },
              { label: ['FLIGHT', 'DECK'], tone: 'cobalt' },
            ]}
          />
        </div>

        {/* TOP-LEFT CARD: Flight Deck (Cobalt) */}
        <DashedModuleCard
          tone="cobalt"
          title="Flight Deck & ACARS"
          style={{
            position: 'absolute',
            left: 0,
            top: 8,
            width: 462,
            height: 266,
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <ConceptPill tone="cobalt" label="Fuel Uplift Lock" size="sm" />
              <ConceptPill tone="cobalt" label="MEL / Tech Log" size="sm" />
              <ConceptPill tone="cobalt" label="PDC Clearance" size="sm" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 15, color: NEUTRALS.ink, lineHeight: 1.35 }}>
              <div>
                <strong>T+05 Fuel Order:</strong> Captain confirms block fuel; triggers hydrant cart flow rate.
              </div>
              <div>
                <strong>T+36 Trim Accept:</strong> Crew signs electronic loadsheet &amp; programs FMC takeoff speeds.
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: TONES.cobalt.tint,
                borderRadius: 9,
                padding: '6px 10px',
                fontSize: 13.5,
                fontWeight: 700,
                color: TONES.cobalt.ink,
                fontFamily: FONTS.mono,
              }}
            >
              <span>CHANNEL: VHF + ACARS</span>
              <span>SLA: T-05 READY</span>
            </div>
          </div>
        </DashedModuleCard>

        {/* TOP-RIGHT CARD: Gate Agents (Orange) */}
        <DashedModuleCard
          tone="orange"
          title="Gate Agents & Cabin"
          style={{
            position: 'absolute',
            right: 0,
            top: 8,
            width: 462,
            height: 266,
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <ConceptPill tone="orange" label="Cabin Clear" size="sm" />
              <ConceptPill tone="orange" label="Standby Cutoff" size="sm" />
              <ConceptPill tone="orange" label="Headcount Sync" size="sm" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 15, color: NEUTRALS.ink, lineHeight: 1.35 }}>
              <div>
                <strong>T+22 Start Board:</strong> Opens only after purser confirms cabin clean &amp; safety check.
              </div>
              <div>
                <strong>T+35 Final Count:</strong> No-shows trigger baggage pull alert before hold closure.
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: TONES.orange.tint,
                borderRadius: 9,
                padding: '6px 10px',
                fontSize: 13.5,
                fontWeight: 700,
                color: TONES.orange.ink,
                fontFamily: FONTS.mono,
              }}
            >
              <span>CHANNEL: GATE DCS</span>
              <span>SLA: DOOR CLOSE T-03</span>
            </div>
          </div>
        </DashedModuleCard>

        {/* MID-LEFT CARD: Ramp Lead (Violet) */}
        <DashedModuleCard
          tone="violet"
          title="Ramp & GSE Lead"
          style={{
            position: 'absolute',
            left: 0,
            top: 416,
            width: 280,
            height: 318,
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <ConceptPill tone="violet" label="Chocks & Cones" size="sm" />
              <ConceptPill tone="violet" label="Hold Verify" size="sm" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14.8, color: NEUTRALS.ink, lineHeight: 1.35 }}>
              <div>
                <strong>GSE Choreography:</strong> Sequences belt loaders, water, lav, and fuel trucks in tight ramp lanes.
              </div>
              <div>
                <strong>Final Walk:</strong> Clears all cones, checks hold latches, and stations wing-walkers.
              </div>
            </div>
            <div
              style={{
                backgroundColor: TONES.violet.tint,
                borderRadius: 9,
                padding: '7px 10px',
                fontSize: 13,
                fontWeight: 800,
                color: TONES.violet.ink,
                fontFamily: FONTS.mono,
                textAlign: 'center',
              }}
            >
              RADIO: RAMP CH-4
            </div>
          </div>
        </DashedModuleCard>

        {/* MID-RIGHT CARD: ATC & Apron (Rose) */}
        <DashedModuleCard
          tone="rose"
          title="ATC & Apron Flow"
          style={{
            position: 'absolute',
            right: 0,
            top: 416,
            width: 280,
            height: 318,
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <ConceptPill tone="rose" label="TOBT / TSAT" size="sm" />
              <ConceptPill tone="rose" label="Pushback Slot" size="sm" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14.8, color: NEUTRALS.ink, lineHeight: 1.35 }}>
              <div>
                <strong>A-CDM Clock:</strong> TRC updates Target Off-Block Time (TOBT) whenever critical path shifts.
              </div>
              <div>
                <strong>Alley Release:</strong> Coordinates pushback to avoid blocking adjacent departing aircraft.
              </div>
            </div>
            <div
              style={{
                backgroundColor: TONES.rose.tint,
                borderRadius: 9,
                padding: '7px 10px',
                fontSize: 13,
                fontWeight: 800,
                color: TONES.rose.ink,
                fontFamily: FONTS.mono,
                textAlign: 'center',
              }}
            >
              WINDOW: ±5 MIN TSAT
            </div>
          </div>
        </DashedModuleCard>

        {/* BOTTOM CENTER CARD: Load Control (Emerald) */}
        <DashedModuleCard
          tone="emerald"
          title="Central Load Control & Weight-Balance"
          style={{
            position: 'absolute',
            left: 96,
            right: 96,
            bottom: 8,
            height: 274,
            zIndex: 2,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              {[
                { label: 'PAX SEATING MAP', val: 'Zone A/B/C Counts', tag: 'DCS FEED' },
                { label: 'HOLD DISTRIBUTION', val: 'Fwd vs. Aft Bag Load', tag: 'RAMP SCAN' },
                { label: 'CG TRIM & ZFW', val: '24.8% MAC · Stab Trim', tag: 'RELEASED' },
              ].map((col) => (
                <div
                  key={col.label}
                  style={{
                    backgroundColor: TONES.emerald.tint,
                    border: `1.5px solid ${TONES.emerald.border}`,
                    borderRadius: 11,
                    padding: '9px 11px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <span style={{ fontSize: 11.5, fontWeight: 800, fontFamily: FONTS.mono, color: TONES.emerald.ink }}>
                    {col.tag}
                  </span>
                  <span style={{ fontSize: 14.5, fontWeight: 800, color: NEUTRALS.ink }}>{col.label}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: NEUTRALS.inkMuted }}>{col.val}</span>
                </div>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#F8FAFC',
                border: `1.5px dashed ${TONES.emerald.border}`,
                borderRadius: 10,
                padding: '8px 14px',
                fontSize: 14.5,
                color: NEUTRALS.ink,
              }}
            >
              <span>
                <strong style={{ color: TONES.emerald.ink }}>Single Source of Truth:</strong> TRC freezes hold loading at
                T+34 so Load Control transmits final Zero Fuel Weight before pushback.
              </span>
            </div>
          </div>
        </DashedModuleCard>
      </div>

      <SlideFooter left="GROUND OPERATIONS BLUEPRINT" right="03 / 07" />
    </CanvasFrame>
  )
}
