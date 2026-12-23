import React from 'react'
import {
  ACCENTS,
  ArrowLine,
  CanvasFrame,
  ConceptPill,
  DashedNodeBox,
  FONTS,
  NEUTRALS,
  SlideFooter,
  StepCircle,
  TONES,
} from '../primitives'

export const previewCanvas = { width: 1080, height: 1350 }

export default function Slide01Cover() {
  return (
    <CanvasFrame ratio="4:5" surface="board" dotGrid>
      {/* Cover Header Anchor */}
      <header
        style={{
          marginBottom: 20,
          paddingBottom: 18,
          borderBottom: `1.5px solid ${NEUTRALS.hairline}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'stretch', gap: 18 }}>
            <div
              style={{
                width: 10,
                borderRadius: 999,
                backgroundColor: ACCENTS.headerBar,
                flexShrink: 0,
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '5px 18px 6px',
                    borderRadius: 999,
                    backgroundColor: ACCENTS.highlightPill,
                    color: '#FFFFFF',
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: '0.01em',
                    fontFamily: FONTS.mono,
                  }}
                >
                  45-MIN BLUEPRINT
                </span>
                <span
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: NEUTRALS.inkMuted,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  NARROW-BODY GATE OPERATIONS
                </span>
              </div>
              <h1
                style={{
                  margin: 0,
                  fontSize: 54,
                  fontWeight: 800,
                  lineHeight: 1.06,
                  letterSpacing: '-0.03em',
                  color: NEUTRALS.ink,
                }}
              >
                How a 45-Minute Airport Turnaround Works
              </h1>
              <p
                style={{
                  margin: 0,
                  fontSize: 19,
                  fontWeight: 500,
                  color: NEUTRALS.inkMuted,
                  lineHeight: 1.35,
                }}
              >
                Synchronizing cabin flow, ramp equipment, fueling, and load control inside a fixed gate window.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Top KPI Telemetry Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 14,
          marginBottom: 18,
          flexShrink: 0,
        }}
      >
        {[
          { value: '45 min', label: 'Target Gate Block', tone: 'emerald' as const },
          { value: '14+ Crew', label: 'Parallel Specialists', tone: 'cobalt' as const },
          { value: '6 Flows', label: 'Concurrent Subsystems', tone: 'orange' as const },
          { value: '±90 sec', label: 'Critical Path Margin', tone: 'rose' as const },
        ].map((kpi) => {
          const c = TONES[kpi.tone]
          return (
            <div
              key={kpi.label}
              style={{
                backgroundColor: '#FFFFFF',
                border: `1.8px solid ${c.border}`,
                borderRadius: 14,
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <div
                style={{
                  fontSize: 25,
                  fontWeight: 800,
                  color: c.ink,
                  fontFamily: FONTS.mono,
                  fontVariantNumeric: 'tabular-nums',
                  lineHeight: 1.1,
                }}
              >
                {kpi.value}
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: NEUTRALS.inkMuted }}>{kpi.label}</div>
            </div>
          )
        })}
      </div>

      {/* Main End-to-End Physical Turnaround Schematic */}
      <div
        style={{
          flex: 1,
          backgroundColor: '#FFFFFF',
          border: `2px dashed ${NEUTRALS.border}`,
          borderRadius: 20,
          padding: '18px 20px 18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 14,
        }}
      >
        {/* Top Row: Zone Header + Legend */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                backgroundColor: NEUTRALS.ink,
                color: '#FFFFFF',
                borderRadius: 8,
                padding: '4px 12px',
                fontSize: 14,
                fontWeight: 800,
                fontFamily: FONTS.mono,
                letterSpacing: '0.03em',
              }}
            >
              RAMP TOPOLOGY
            </span>
            <span style={{ fontSize: 17, fontWeight: 700, color: NEUTRALS.ink }}>
              Port-Side Passenger Zone vs. Starboard Technical Servicing Zone
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 700, color: TONES.emerald.ink }}>
              <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: ACCENTS.forwardFlow }} />
              Critical Path
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, fontWeight: 700, color: NEUTRALS.inkMuted }}>
              <span style={{ width: 10, height: 10, borderRadius: 999, backgroundColor: ACCENTS.neutralFlow }} />
              Parallel GSE
            </div>
          </div>
        </div>

        {/* Center Overhead Ramp & Aircraft Vector Schematic */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: 460,
            backgroundColor: '#F8FAFC',
            borderRadius: 16,
            border: `1.5px solid ${NEUTRALS.hairline}`,
            overflow: 'hidden',
          }}
        >
          <svg width="950" height="460" viewBox="0 0 950 460" fill="none">
            {/* Terminal Gate Wall on Left */}
            <rect x="0" y="0" width="96" height="460" fill="#EEF1F6" />
            <line x1="96" y1="0" x2="96" y2="460" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="8 5" />
            <text
              x="48"
              y="230"
              textAnchor="middle"
              fill={NEUTRALS.inkMuted}
              fontSize="15"
              fontWeight="800"
              letterSpacing="0.14em"
              transform="rotate(-90 48 230)"
            >
              TERMINAL GATE B14
            </text>

            {/* Safety Envelope Circle around Aircraft */}
            <ellipse
              cx="490"
              cy="230"
              rx="295"
              ry="188"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeDasharray="7 6"
            />
            <text x="490" y="58" textAnchor="middle" fill="#64748B" fontSize="13" fontWeight="700" letterSpacing="0.06em">
              ERA — EQUIPMENT RESTRAINT AREA (CONES ON WINGTIPS &amp; NOSE)
            </text>

            {/* Jetbridge connecting Terminal to Port Forward Door */}
            <path d="M 96 154 L 280 154 L 348 198" stroke={TONES.orange.header} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" opacity="0.22" />
            <path d="M 96 154 L 280 154 L 348 198" stroke={TONES.orange.header} strokeWidth="3" strokeDasharray="7 5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="116" y="88" width="182" height="44" rx="10" fill={TONES.orange.tint} stroke={TONES.orange.border} strokeWidth="2" />
            <text x="207" y="107" textAnchor="middle" fill={TONES.orange.ink} fontSize="14" fontWeight="800">
              1. JETBRIDGE (L1)
            </text>
            <text x="207" y="124" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="12.5" fontWeight="600">
              Deplane 12m · Board 18m
            </text>

            {/* GPU + PCA Nose Connection */}
            <path d="M 218 230 L 302 230" stroke={TONES.amber.header} strokeWidth="2.6" strokeDasharray="6 4" />
            <polygon points="296,224 307,230 296,236" fill={TONES.amber.header} />
            <rect x="114" y="206" width="110" height="48" rx="10" fill={TONES.amber.tint} stroke={TONES.amber.border} strokeWidth="2" />
            <text x="169" y="226" textAnchor="middle" fill={TONES.amber.ink} fontSize="13.5" fontWeight="800">
              GPU + PCA
            </text>
            <text x="169" y="243" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="12" fontWeight="600">
              T+01 Power On
            </text>

            {/* Pushback Tug Staged */}
            <path d="M 224 316 L 312 248" stroke={NEUTRALS.inkSubtle} strokeWidth="2.2" strokeDasharray="6 4" />
            <rect x="114" y="294" width="132" height="48" rx="10" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.8" />
            <text x="180" y="314" textAnchor="middle" fill={NEUTRALS.ink} fontSize="13.5" fontWeight="800">
              PUSHBACK TUG
            </text>
            <text x="180" y="331" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="12" fontWeight="600">
              Hooks at T+40
            </text>

            {/* Aircraft Overhead Vector Silhouette (Nose facing Left) */}
            {/* Wings */}
            <path
              d="M 448 205 L 548 64 L 584 64 L 538 205 Z"
              fill="#E2E8F0"
              stroke={NEUTRALS.ink}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M 448 255 L 548 396 L 584 396 L 538 255 Z"
              fill="#E2E8F0"
              stroke={NEUTRALS.ink}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Engines */}
            <rect x="454" y="138" width="44" height="22" rx="10" fill="#CBD5E1" stroke={NEUTRALS.ink} strokeWidth="2" />
            <rect x="454" y="300" width="44" height="22" rx="10" fill="#CBD5E1" stroke={NEUTRALS.ink} strokeWidth="2" />
            {/* Horizontal Stabilizer */}
            <path
              d="M 656 218 L 714 166 L 734 166 L 706 218 Z"
              fill="#E2E8F0"
              stroke={NEUTRALS.ink}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M 656 242 L 714 294 L 734 294 L 706 242 Z"
              fill="#E2E8F0"
              stroke={NEUTRALS.ink}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Fuselage */}
            <path
              d="M 314 230 C 314 206, 344 198, 376 198 L 656 198 C 686 198, 720 214, 730 230 C 720 246, 686 262, 656 262 L 376 262 C 344 262, 314 254, 314 230 Z"
              fill="#FFFFFF"
              stroke={NEUTRALS.ink}
              strokeWidth="2.8"
            />
            {/* Cockpit Windshield */}
            <path d="M 332 216 Q 344 230 332 244" stroke={TONES.cobalt.header} strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Cabin Critical Path Arrow inside Fuselage */}
            <line x1="372" y1="230" x2="640" y2="230" stroke={ACCENTS.forwardFlow} strokeWidth="3" strokeDasharray="6 5" />
            <polygon points="636,223 650,230 636,237" fill={ACCENTS.forwardFlow} />
            <rect x="444" y="216" width="134" height="28" rx="8" fill={TONES.emerald.tint} stroke={TONES.emerald.border} strokeWidth="1.6" />
            <text x="511" y="234" textAnchor="middle" fill={TONES.emerald.ink} fontSize="13" fontWeight="800">
              CABIN · 180 PAX
            </text>

            {/* Starboard / Lower Right Service Nodes */}
            {/* Refueling Hydrant at Right Wing */}
            <path d="M 556 334 L 622 368" stroke={TONES.violet.header} strokeWidth="2.6" strokeDasharray="6 4" />
            <circle cx="554" cy="332" r="5" fill={TONES.violet.header} />
            <rect x="618" y="346" width="186" height="52" rx="10" fill={TONES.violet.tint} stroke={TONES.violet.border} strokeWidth="2" />
            <text x="711" y="367" textAnchor="middle" fill={TONES.violet.ink} fontSize="14" fontWeight="800">
              3. HYDRANT FUELER
            </text>
            <text x="711" y="385" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="12.5" fontWeight="600">
              1,200 L/m · Clear Escape Path
            </text>

            {/* Forward & Aft Cargo Belt Loaders */}
            <path d="M 412 262 L 412 372" stroke={TONES.cobalt.header} strokeWidth="2.6" strokeDasharray="6 4" />
            <polygon points="406,368 412,378 418,368" fill={TONES.cobalt.header} />
            <rect x="316" y="378" width="194" height="52" rx="10" fill={TONES.cobalt.tint} stroke={TONES.cobalt.border} strokeWidth="2" />
            <text x="413" y="399" textAnchor="middle" fill={TONES.cobalt.ink} fontSize="14" fontWeight="800">
              2. FWD / AFT CARGO
            </text>
            <text x="413" y="417" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="12.5" fontWeight="600">
              Belt Loaders · 140 Bags Swap
            </text>

            {/* Catering High-Lift (Upper Right / R2) */}
            <path d="M 618 198 L 664 134" stroke={TONES.emerald.header} strokeWidth="2.6" strokeDasharray="6 4" />
            <circle cx="618" cy="198" r="5" fill={TONES.emerald.header} />
            <rect x="646" y="84" width="198" height="52" rx="10" fill={TONES.emerald.tint} stroke={TONES.emerald.border} strokeWidth="2" />
            <text x="745" y="105" textAnchor="middle" fill={TONES.emerald.ink} fontSize="14" fontWeight="800">
              4. CATERING HIGH-LIFT
            </text>
            <text x="745" y="123" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="12.5" fontWeight="600">
              R1 / R2 Galley Cart Swap
            </text>

            {/* Water & Lavatory Service (Far Right Tail) */}
            <path d="M 702 246 L 758 246" stroke={TONES.rose.header} strokeWidth="2.6" strokeDasharray="6 4" />
            <circle cx="702" cy="246" r="5" fill={TONES.rose.header} />
            <rect x="758" y="218" width="174" height="56" rx="10" fill={TONES.rose.tint} stroke={TONES.rose.border} strokeWidth="2" />
            <text x="845" y="241" textAnchor="middle" fill={TONES.rose.ink} fontSize="14" fontWeight="800">
              5. WATER &amp; LAV
            </text>
            <text x="845" y="259" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="12.5" fontWeight="600">
              Separate Service Loops
            </text>
          </svg>
        </div>

        {/* Bottom 4-Stage End-to-End Turnaround Sequence Loop */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          {[
            {
              step: 1,
              tone: 'orange' as const,
              window: 'T+00 – T+05',
              title: 'Arrival & Secure',
              detail: 'Chocks, cones, GPU, bridge dock',
            },
            {
              step: 2,
              tone: 'cobalt' as const,
              window: 'T+05 – T+25',
              title: 'Parallel Servicing',
              detail: 'Deplane, clean, fuel, cargo, galley',
            },
            {
              step: 3,
              tone: 'emerald' as const,
              window: 'T+22 – T+40',
              title: 'Board & Balance',
              detail: 'Zone boarding, bag match, trim lock',
            },
            {
              step: 4,
              tone: 'violet' as const,
              window: 'T+40 – T+45',
              title: 'Close & Pushback',
              detail: 'Doors armed, tug release, ATC taxi',
            },
          ].map((stage, idx, arr) => {
            const c = TONES[stage.tone]
            return (
              <React.Fragment key={stage.step}>
                <DashedNodeBox
                  borderColor={c.border}
                  bg={c.tint}
                  style={{
                    flex: 1,
                    padding: '12px 13px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                    <StepCircle n={stage.step} tone={stage.tone} size={26} />
                    <span
                      style={{
                        fontSize: 12.5,
                        fontWeight: 800,
                        fontFamily: FONTS.mono,
                        color: c.ink,
                      }}
                    >
                      {stage.window}
                    </span>
                  </div>
                  <div style={{ fontSize: 16.5, fontWeight: 800, color: NEUTRALS.ink, lineHeight: 1.2 }}>
                    {stage.title}
                  </div>
                  <div style={{ fontSize: 13.5, fontWeight: 500, color: NEUTRALS.inkMuted, lineHeight: 1.3 }}>
                    {stage.detail}
                  </div>
                </DashedNodeBox>
                {idx < arr.length - 1 ? (
                  <ArrowLine direction="right" length={24} color={NEUTRALS.inkSubtle} strokeWidth={2.2} />
                ) : null}
              </React.Fragment>
            )
          })}
        </div>

        {/* Bottom Deck Index Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#F1F5F9',
            borderRadius: 12,
            padding: '10px 14px',
            gap: 10,
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 800, color: NEUTRALS.ink, whiteSpace: 'nowrap' }}>
            INSIDE THIS DECK:
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'nowrap' }}>
            <ConceptPill tone="orange" label="6 Subsystems" size="sm" />
            <ConceptPill tone="cobalt" label="Dispatch Hub" size="sm" />
            <ConceptPill tone="emerald" label="P2P vs. Hub" size="sm" />
            <ConceptPill tone="violet" label="T+00–T+45 Path" size="sm" />
            <ConceptPill tone="amber" label="9 Rules" size="sm" />
            <ConceptPill tone="rose" label="Recovery Matrix" size="sm" />
          </div>
        </div>
      </div>

      <SlideFooter left="GROUND OPERATIONS BLUEPRINT" right="01 / 07" />
    </CanvasFrame>
  )
}
