import React from 'react'
import {
  ACCENTS,
  ArrowLine,
  CanvasFrame,
  ConceptPill,
  FONTS,
  NEUTRALS,
  NotchedSectionBox,
  SlideFooter,
  SlideHeader,
  StepCircle,
  TONES,
  type SemanticTone,
} from '../primitives'

export const previewCanvas = { width: 1080, height: 1350 }

interface SequenceStep {
  n: number
  time: string
  from: number // 0..3 actor column index
  to: number
  label: string
  sublabel: string
  tone: SemanticTone
}

const ACTORS = [
  { name: 'Flight Deck', sub: 'Capt / ACARS', tone: 'cobalt' as const, x: 118 },
  { name: 'TRC Hub', sub: 'Turnaround Lead', tone: 'orange' as const, x: 368 },
  { name: 'Gate & Cabin', sub: 'Agents / Purser', tone: 'emerald' as const, x: 618 },
  { name: 'Ramp & Fuel', sub: 'Cargo / Hydrant', tone: 'violet' as const, x: 856 },
]

const STEPS: SequenceStep[] = [
  {
    n: 1,
    time: 'T+00',
    from: 0,
    to: 3,
    label: 'Parking Brake Set & Anti-Collision Beacon OFF',
    sublabel: 'Chocks in · Cones placed · GPU plugs in (<90s)',
    tone: 'cobalt',
  },
  {
    n: 2,
    time: 'T+02',
    from: 1,
    to: 2,
    label: 'Bridge Docked → Open L1 & Start Deplaning',
    sublabel: '180 pax exit single aisle (~15 pax/min = 12 min)',
    tone: 'orange',
  },
  {
    n: 3,
    time: 'T+06',
    from: 0,
    to: 3,
    label: 'Confirm Block Fuel Uplift & Open Cargo Holds',
    sublabel: 'Hydrant flow + fwd/aft belt unload + R1/R2 catering',
    tone: 'violet',
  },
  {
    n: 4,
    time: 'T+14',
    from: 2,
    to: 1,
    label: 'Last Pax Off → Release Cabin Cleaning',
    sublabel: '4 cleaners clear rows 1–30 + security sweep (10m)',
    tone: 'emerald',
  },
  {
    n: 5,
    time: 'T+24',
    from: 2,
    to: 1,
    label: 'Cabin Ready Sign-Off → Start Boarding',
    sublabel: 'Fuel done T+26 · Outbound bags scanned into holds',
    tone: 'emerald',
  },
  {
    n: 6,
    time: 'T+36',
    from: 3,
    to: 0,
    label: 'Holds Sealed & Final Loadsheet Sent',
    sublabel: 'Standby closed T+35 · ZFW & CG trim locked in FMC',
    tone: 'violet',
  },
  {
    n: 7,
    time: 'T+42–45',
    from: 1,
    to: 0,
    label: 'L1 Door Closed → Pushback Release',
    sublabel: 'GPU pulled · Tug hooked · Beacon ON · ATC push',
    tone: 'orange',
  },
]

export default function Slide05CriticalPath() {
  return (
    <CanvasFrame ratio="4:5" surface="pure" dotGrid={false}>
      <SlideHeader
        title="Minute-by-Minute Critical Path"
        highlightPill="T+00 → T+45"
        subtitle="Only four serial passenger tasks define the 45-minute floor—every other service runs in parallel slack."
        seriesTag="SEQUENCE"
        compact
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 18, minHeight: 0 }}>
        {/* Top Row: Two Notched Anatomy Panels */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 18, flexShrink: 0 }}>
          {/* 1. Critical Path Anatomy */}
          <NotchedSectionBox index={1} title="Critical Path Budget (45m)">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
                <ConceptPill tone="orange" label="Deplane 12m" size="sm" />
                <ArrowLine direction="right" length={22} color={NEUTRALS.ink} dashed={false} strokeWidth={2} />
                <ConceptPill tone="emerald" label="Clean 10m" size="sm" />
                <ArrowLine direction="right" length={22} color={NEUTRALS.ink} dashed={false} strokeWidth={2} />
                <ConceptPill tone="cobalt" label="Board 18m" size="sm" solid />
                <ArrowLine direction="right" length={22} color={NEUTRALS.ink} dashed={false} strokeWidth={2} />
                <ConceptPill tone="violet" label="Close 5m" size="sm" />
              </div>

              {/* Parallel Slack Bar */}
              <div
                style={{
                  backgroundColor: '#F8FAFC',
                  border: `1.5px dashed ${NEUTRALS.border}`,
                  borderRadius: 10,
                  padding: '8px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 800, color: NEUTRALS.inkMuted, fontFamily: FONTS.mono }}>
                  <span>PARALLEL SLACK TRACKS (NON-CRITICAL)</span>
                  <span>FINISH BY T+36</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                  {[
                    { name: 'Fuel 18m', tone: 'violet' as const },
                    { name: 'Cargo 28m', tone: 'cobalt' as const },
                    { name: 'Galley 18m', tone: 'amber' as const },
                  ].map((t) => (
                    <div
                      key={t.name}
                      style={{
                        backgroundColor: TONES[t.tone].tint,
                        border: `1.2px solid ${TONES[t.tone].border}`,
                        color: TONES[t.tone].ink,
                        borderRadius: 7,
                        padding: '4px 8px',
                        fontSize: 13,
                        fontWeight: 800,
                        textAlign: 'center',
                      }}
                    >
                      {t.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </NotchedSectionBox>

          {/* 2. Hard Gate Cutoffs */}
          <NotchedSectionBox index={2} title="Hard Gate Cutoffs">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {[
                { t: 'T+14', label: 'Cabin Clear', note: 'Cleaning starts immediately', tone: 'emerald' as const },
                { t: 'T+35', label: 'No-Show Lock', note: 'Pull missing pax bags', tone: 'rose' as const },
                { t: 'T+42', label: 'Door Armed', note: 'Bridge off · Tug ready', tone: 'orange' as const },
              ].map((g) => (
                <div
                  key={g.t}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    backgroundColor: TONES[g.tone].tint,
                    border: `1.4px solid ${TONES[g.tone].border}`,
                    borderRadius: 9,
                    padding: '6px 10px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      backgroundColor: TONES[g.tone].header,
                      padding: '2px 7px',
                      borderRadius: 6,
                      flexShrink: 0,
                    }}
                  >
                    {g.t}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <span style={{ fontSize: 14, fontWeight: 800, color: NEUTRALS.ink }}>{g.label}: </span>
                    <span style={{ fontSize: 13.5, fontWeight: 500, color: NEUTRALS.inkMuted }}>{g.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </NotchedSectionBox>
        </div>

        {/* Bottom Large Panel: 3. Actor Lifeline Sequence */}
        <NotchedSectionBox index={3} title="7-Step Turnaround Handoff Sequence" style={{ flex: 1, minHeight: 0 }}>
          <div style={{ position: 'relative', flex: 1, width: '100%', minHeight: 0 }}>
            {/* Actor Column Headers */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 14,
                position: 'relative',
                zIndex: 2,
                marginBottom: 10,
              }}
            >
              {ACTORS.map((actor) => {
                const c = TONES[actor.tone]
                return (
                  <div
                    key={actor.name}
                    style={{
                      backgroundColor: c.tint,
                      border: `2px solid ${c.header}`,
                      borderRadius: 12,
                      padding: '8px 10px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: 16.5, fontWeight: 800, color: c.ink, lineHeight: 1.15 }}>{actor.name}</div>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: NEUTRALS.inkMuted, marginTop: 2 }}>
                      {actor.sub}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* SVG Lifelines + Numbered Sequence Arrows */}
            <svg
              width="952"
              height="745"
              viewBox="0 0 952 745"
              fill="none"
              style={{ width: '100%', height: 'calc(100% - 62px)', display: 'block' }}
            >
              {/* 4 Vertical Actor Lifelines */}
              {ACTORS.map((actor, idx) => {
                const x = 112 + idx * 242
                return (
                  <line
                    key={actor.name}
                    x1={x}
                    y1={4}
                    x2={x}
                    y2={735}
                    stroke={idx === 1 ? ACCENTS.lifeline : TONES[actor.tone].border}
                    strokeWidth="3"
                    strokeDasharray="8 6"
                  />
                )
              })}

              {/* 7 Horizontal Sequence Rows */}
              {STEPS.map((step, rowIdx) => {
                const y = 52 + rowIdx * 102
                const xFrom = 112 + step.from * 242
                const xTo = 112 + step.to * 242
                const goingRight = xTo > xFrom
                const minX = Math.min(xFrom, xTo)
                const maxX = Math.max(xFrom, xTo)
                const midX = (minX + maxX) / 2
                const c = TONES[step.tone]

                // Label box positioned centered on connector (clamped inside viewBox)
                const boxW = Math.max(468, maxX - minX - 40)
                const boxX = Math.max(18, Math.min(952 - boxW - 18, midX - boxW / 2))
                const pillW = step.time.length > 4 ? 72 : 52

                return (
                  <g key={step.n}>
                    {/* Horizontal Dashed Connector */}
                    <line
                      x1={goingRight ? xFrom + 16 : xFrom - 16}
                      y1={y}
                      x2={goingRight ? xTo - 12 : xTo + 12}
                      y2={y}
                      stroke={c.header}
                      strokeWidth="2.8"
                      strokeDasharray="7 5"
                    />

                    {/* Arrowhead */}
                    {goingRight ? (
                      <polygon points={`${xTo - 14},${y - 7} ${xTo - 1},${y} ${xTo - 14},${y + 7}`} fill={c.header} />
                    ) : (
                      <polygon points={`${xTo + 14},${y - 7} ${xTo + 1},${y} ${xTo + 14},${y + 7}`} fill={c.header} />
                    )}

                    {/* Source Node Anchor Circle */}
                    <circle cx={xFrom} cy={y} r="6.5" fill={c.header} stroke="#FFFFFF" strokeWidth="2" />

                    {/* Label Card sitting cleanly above the arrow */}
                    <rect
                      x={boxX}
                      y={y - 44}
                      width={boxW}
                      height={36}
                      rx="9"
                      fill="#FFFFFF"
                      stroke={c.border}
                      strokeWidth="1.8"
                    />
                    {/* Timestamp Pill inside Label Card */}
                    <rect
                      x={boxX + 6}
                      y={y - 38}
                      width={pillW}
                      height={24}
                      rx="6"
                      fill={c.header}
                    />
                    <text
                      x={boxX + 6 + pillW / 2}
                      y={y - 22}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="12.5"
                      fontWeight="800"
                      fontFamily={FONTS.mono}
                    >
                      {step.time}
                    </text>

                    {/* Primary Step Title */}
                    <text
                      x={boxX + 16 + pillW}
                      y={y - 21}
                      fill={NEUTRALS.ink}
                      fontSize="14.2"
                      fontWeight="800"
                    >
                      {step.label}
                    </text>

                    {/* Sublabel below the arrow */}
                    <rect
                      x={boxX + 12}
                      y={y + 8}
                      width={boxW - 24}
                      height={24}
                      rx="6"
                      fill={c.tint}
                    />
                    <text
                      x={boxX + boxW / 2}
                      y={y + 24}
                      textAnchor="middle"
                      fill={c.ink}
                      fontSize="12.8"
                      fontWeight="700"
                    >
                      {step.sublabel}
                    </text>

                    {/* Circular Step Number Badge on Source Anchor */}
                    <circle cx={xFrom} cy={y} r="15" fill={c.header} stroke="#FFFFFF" strokeWidth="2.5" />
                    <text
                      x={xFrom}
                      y={y + 5}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="14"
                      fontWeight="800"
                    >
                      {step.n}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>
        </NotchedSectionBox>
      </div>

      <SlideFooter left="GROUND OPERATIONS BLUEPRINT" right="05 / 07" />
    </CanvasFrame>
  )
}
