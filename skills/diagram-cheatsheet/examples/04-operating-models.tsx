import React from 'react'
import {
  ACCENTS,
  BidirectionalFlow,
  CanvasFrame,
  ConceptPill,
  DashedNodeBox,
  FONTS,
  NEUTRALS,
  SlideFooter,
  TONES,
} from '../primitives'

export const previewCanvas = { width: 1080, height: 1350 }

export default function Slide04OperatingModels() {
  return (
    <CanvasFrame ratio="4:5" surface="board" dotGrid>
      {/* Custom A vs B Comparison Header with Pastel Pills */}
      <header
        style={{
          marginBottom: 20,
          paddingBottom: 16,
          borderBottom: `1.5px solid ${NEUTRALS.hairline}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 10,
                height: 54,
                borderRadius: 999,
                backgroundColor: ACCENTS.headerBar,
                flexShrink: 0,
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: 36,
                  fontWeight: 800,
                  letterSpacing: '-0.025em',
                  color: NEUTRALS.ink,
                  lineHeight: 1.1,
                }}
              >
                <span
                  style={{
                    backgroundColor: '#D9E8FF',
                    color: TONES.cobalt.ink,
                    padding: '3px 16px 5px',
                    borderRadius: 999,
                    border: `1.5px solid ${TONES.cobalt.border}`,
                  }}
                >
                  Point-to-Point
                </span>
                <span style={{ color: NEUTRALS.inkSubtle, fontSize: 28, fontWeight: 700 }}>vs.</span>
                <span
                  style={{
                    backgroundColor: '#FFE2CC',
                    color: TONES.orange.ink,
                    padding: '3px 16px 5px',
                    borderRadius: 999,
                    border: `1.5px solid ${TONES.orange.border}`,
                  }}
                >
                  Hub-and-Spoke
                </span>
              </div>
              <div style={{ fontSize: 16.5, fontWeight: 500, color: NEUTRALS.inkMuted }}>
                Why low-cost turnarounds run in 25 minutes while banked hub flights need 45–60 minutes.
              </div>
            </div>
          </div>

          <div
            style={{
              padding: '7px 13px',
              borderRadius: 10,
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${NEUTRALS.border}`,
              fontSize: 13.5,
              fontWeight: 700,
              color: NEUTRALS.inkMuted,
              fontFamily: FONTS.mono,
              flexShrink: 0,
            }}
          >
            COMPARISON
          </div>
        </div>
      </header>

      {/* Stacked L-Notched Comparison Zones */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20, minHeight: 0 }}>
        {/* MODEL A: Point-to-Point */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            borderRadius: 20,
            border: `2.4px dashed ${TONES.cobalt.border}`,
            backgroundColor: '#FFFFFF',
            padding: '18px 22px 18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          {/* Top L-Notched Zone Title + 3-Part Anatomy Pills */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  backgroundColor: TONES.cobalt.header,
                  color: '#FFFFFF',
                  border: `2px solid ${NEUTRALS.ink}`,
                  borderRadius: 10,
                  padding: '5px 14px',
                  fontSize: 18,
                  fontWeight: 800,
                }}
              >
                A · Point-to-Point (LCC)
              </span>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  fontFamily: FONTS.mono,
                  color: TONES.emerald.ink,
                  backgroundColor: TONES.emerald.tint,
                  border: `1.5px solid ${TONES.emerald.border}`,
                  padding: '4px 10px',
                  borderRadius: 8,
                }}
              >
                TARGET: 25–30 MIN
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ConceptPill tone="cobalt" label="Dual Airstairs" size="sm" />
              <ConceptPill tone="emerald" label="Zero Transfers" size="sm" />
              <ConceptPill tone="violet" label="Single Fleet" size="sm" />
            </div>
          </div>

          {/* Center Bidirectional Flow Architecture */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              borderRadius: 14,
              border: `1.5px solid ${NEUTRALS.hairline}`,
              padding: '18px 18px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              {/* Origin Gate Node */}
              <DashedNodeBox
                borderColor={TONES.cobalt.header}
                bg={TONES.cobalt.tint}
                style={{ width: 228, padding: '12px 14px' }}
              >
                <div style={{ fontSize: 13, fontWeight: 800, fontFamily: FONTS.mono, color: TONES.cobalt.ink }}>
                  DIRECT GATE WALK
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: NEUTRALS.ink, marginTop: 2 }}>
                  Front + Rear Stairs
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 500, color: NEUTRALS.inkMuted, marginTop: 4 }}>
                  Pre-queued pax board immediately after cabin sweep.
                </div>
              </DashedNodeBox>

              {/* Bidirectional Flow */}
              <BidirectionalFlow
                width={205}
                forwardLabel="Deplane + Board (18m)"
                returnLabel="Cabin Crew Tidy (4m)"
              />

              {/* Self-Contained Ramp Node */}
              <DashedNodeBox
                borderColor={TONES.emerald.header}
                bg={TONES.emerald.tint}
                style={{ width: 266, padding: '12px 14px' }}
              >
                <div style={{ fontSize: 13, fontWeight: 800, fontFamily: FONTS.mono, color: TONES.emerald.ink }}>
                  ISOLATED TURNAROUND
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: NEUTRALS.ink, marginTop: 2 }}>
                  Local Bags &amp; Bulk Load
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 500, color: NEUTRALS.inkMuted, marginTop: 4 }}>
                  No connecting bag sort; fuel + local bulk unload finish in 15m.
                </div>
              </DashedNodeBox>
            </div>

            {/* Compact Timeline Comparison Strip */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 800, fontFamily: FONTS.mono, color: TONES.cobalt.ink, width: 64 }}>
                25m BAR
              </span>
              <div style={{ flex: 1, display: 'flex', height: 22, borderRadius: 7, overflow: 'hidden', border: `1.2px solid ${TONES.cobalt.border}` }}>
                <div style={{ width: '28%', backgroundColor: TONES.cobalt.chipBg, color: TONES.cobalt.ink, fontSize: 11.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Deplane 7m
                </div>
                <div style={{ width: '16%', backgroundColor: TONES.emerald.chipBg, color: TONES.emerald.ink, fontSize: 11.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Tidy 4m
                </div>
                <div style={{ width: '44%', backgroundColor: TONES.cobalt.header, color: '#FFFFFF', fontSize: 11.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Dual-Door Board 11m
                </div>
                <div style={{ width: '12%', backgroundColor: '#CBD5E1', color: NEUTRALS.ink, fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  3m
                </div>
              </div>
            </div>

            {/* Curved SVG Callout Strip */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
              <svg width="42" height="22" viewBox="0 0 42 22" fill="none" style={{ flexShrink: 0 }}>
                <path d="M 6 2 Q 6 16 34 16" stroke={ACCENTS.forwardFlow} strokeWidth="2.2" strokeDasharray="4 3" />
                <polygon points="31,11 40,16 31,21" fill={ACCENTS.forwardFlow} />
              </svg>
              <div style={{ flex: 1, fontSize: 14.5, color: NEUTRALS.ink, fontWeight: 500 }}>
                <strong style={{ color: TONES.emerald.ink }}>Why it&apos;s fast:</strong> Every leg is decoupled—zero
                waiting for inbound feeder flights, no transfer baggage sorting, and standardized 737/A320 ground gear.
              </div>
            </div>
          </div>

          {/* Bottom Metrics Strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            {[
              { k: 'AIRCRAFT UTIL.', v: '11–12 hrs/day' },
              { k: 'TRANSFER BAGS', v: '0% (Direct Only)' },
              { k: 'BUFFER MARGIN', v: 'Low (±4 min)' },
              { k: 'DELAY RIPPLE', v: 'Same Tail Only' },
            ].map((m) => (
              <div
                key={m.k}
                style={{
                  backgroundColor: TONES.cobalt.tint,
                  borderRadius: 10,
                  padding: '8px 10px',
                  border: `1.2px solid ${TONES.cobalt.border}`,
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 800, fontFamily: FONTS.mono, color: TONES.cobalt.ink }}>
                  {m.k}
                </div>
                <div style={{ fontSize: 15, fontWeight: 800, color: NEUTRALS.ink, marginTop: 2 }}>{m.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* MODEL B: Hub-and-Spoke */}
        <div
          style={{
            flex: 1,
            position: 'relative',
            borderRadius: 20,
            border: `2.4px dashed ${TONES.orange.border}`,
            backgroundColor: '#FFFFFF',
            padding: '18px 22px 18px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 14,
          }}
        >
          {/* Top L-Notched Zone Title + 3-Part Anatomy Pills */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span
                style={{
                  backgroundColor: TONES.orange.header,
                  color: '#FFFFFF',
                  border: `2px solid ${NEUTRALS.ink}`,
                  borderRadius: 10,
                  padding: '5px 14px',
                  fontSize: 18,
                  fontWeight: 800,
                }}
              >
                B · Hub-and-Spoke (Banked)
              </span>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 800,
                  fontFamily: FONTS.mono,
                  color: TONES.orange.ink,
                  backgroundColor: TONES.orange.tint,
                  border: `1.5px solid ${TONES.orange.border}`,
                  padding: '4px 10px',
                  borderRadius: 8,
                }}
              >
                TARGET: 45–60 MIN
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ConceptPill tone="orange" label="Single Jetbridge" size="sm" />
              <ConceptPill tone="rose" label="Bag Sort Matrix" size="sm" />
              <ConceptPill tone="amber" label="Wave Banking" size="sm" />
            </div>
          </div>

          {/* Center Bidirectional Flow Architecture */}
          <div
            style={{
              backgroundColor: '#F8FAFC',
              borderRadius: 14,
              border: `1.5px solid ${NEUTRALS.hairline}`,
              padding: '18px 18px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              {/* Inbound Feeder Wave */}
              <DashedNodeBox
                borderColor={TONES.orange.header}
                bg={TONES.orange.tint}
                style={{ width: 228, padding: '12px 14px' }}
              >
                <div style={{ fontSize: 13, fontWeight: 800, fontFamily: FONTS.mono, color: TONES.orange.ink }}>
                  ARRIVAL BANK WAVE
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: NEUTRALS.ink, marginTop: 2 }}>
                  30+ Feeder Flights
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 500, color: NEUTRALS.inkMuted, marginTop: 4 }}>
                  Single jetbridge + full catering + deep cabin turnaround.
                </div>
              </DashedNodeBox>

              {/* Bidirectional Flow */}
              <BidirectionalFlow
                width={205}
                forwardLabel="Pax & Hot-Tail Bags"
                returnLabel="Late Feeder Hold / PPBM"
              />

              {/* Hub Sort & Outbound Wave */}
              <DashedNodeBox
                borderColor={TONES.rose.header}
                bg={TONES.rose.tint}
                style={{ width: 266, padding: '12px 14px' }}
              >
                <div style={{ fontSize: 13, fontWeight: 800, fontFamily: FONTS.mono, color: TONES.rose.ink }}>
                  HUB NETWORK SYNC
                </div>
                <div style={{ fontSize: 18, fontWeight: 800, color: NEUTRALS.ink, marginTop: 2 }}>
                  Sort Pier &amp; ULD Swap
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 500, color: NEUTRALS.inkMuted, marginTop: 4 }}>
                  40–65% transfer bags cross-loaded across concourses before lock.
                </div>
              </DashedNodeBox>
            </div>

            {/* Compact Timeline Comparison Strip */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 800, fontFamily: FONTS.mono, color: TONES.orange.ink, width: 64 }}>
                45m BAR
              </span>
              <div style={{ flex: 1, display: 'flex', height: 22, borderRadius: 7, overflow: 'hidden', border: `1.2px solid ${TONES.orange.border}` }}>
                <div style={{ width: '27%', backgroundColor: TONES.orange.chipBg, color: TONES.orange.ink, fontSize: 11.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Deplane 12m
                </div>
                <div style={{ width: '22%', backgroundColor: TONES.amber.chipBg, color: TONES.amber.ink, fontSize: 11.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Clean + Galley 10m
                </div>
                <div style={{ width: '40%', backgroundColor: TONES.orange.header, color: '#FFFFFF', fontSize: 11.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  Single-Bridge Board + Bag Sync 18m
                </div>
                <div style={{ width: '11%', backgroundColor: '#CBD5E1', color: NEUTRALS.ink, fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  5m
                </div>
              </div>
            </div>

            {/* Curved SVG Callout Strip */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
              <svg width="42" height="22" viewBox="0 0 42 22" fill="none" style={{ flexShrink: 0 }}>
                <path d="M 6 2 Q 6 16 34 16" stroke={ACCENTS.returnFlow} strokeWidth="2.2" strokeDasharray="4 3" />
                <polygon points="31,11 40,16 31,21" fill={ACCENTS.returnFlow} />
              </svg>
              <div style={{ flex: 1, fontSize: 14.5, color: NEUTRALS.ink, fontWeight: 500 }}>
                <strong style={{ color: TONES.rose.ink }}>Why it needs 45m+:</strong> Minimum Connection Time (MCT)
                couples dozens of flights—one late feeder forces hold-or-go decisions and positive bag-match offloads.
              </div>
            </div>
          </div>

          {/* Bottom Metrics Strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            {[
              { k: 'AIRCRAFT UTIL.', v: '9–10 hrs/day' },
              { k: 'TRANSFER BAGS', v: '40–65% Volume' },
              { k: 'BUFFER MARGIN', v: 'Built into Bank' },
              { k: 'DELAY RIPPLE', v: 'Multi-Flight Wave' },
            ].map((m) => (
              <div
                key={m.k}
                style={{
                  backgroundColor: TONES.orange.tint,
                  borderRadius: 10,
                  padding: '8px 10px',
                  border: `1.2px solid ${TONES.orange.border}`,
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 800, fontFamily: FONTS.mono, color: TONES.orange.ink }}>
                  {m.k}
                </div>
                <div style={{ fontSize: 15, fontWeight: 800, color: NEUTRALS.ink, marginTop: 2 }}>{m.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <SlideFooter left="GROUND OPERATIONS BLUEPRINT" right="04 / 07" />
    </CanvasFrame>
  )
}
