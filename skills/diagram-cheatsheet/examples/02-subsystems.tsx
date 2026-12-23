import React from 'react'
import {
  ACCENTS,
  ArrowLine,
  CanvasFrame,
  ColorHeaderPanel,
  ConceptPill,
  DashedNodeBox,
  FONTS,
  NEUTRALS,
  SlideFooter,
  SlideHeader,
  TONES,
} from '../primitives'

export const previewCanvas = { width: 1080, height: 1350 }

export default function Slide02Subsystems() {
  return (
    <CanvasFrame ratio="4:5" surface="board" dotGrid>
      <SlideHeader
        title="6 Parallel Ground Subsystems"
        highlightPill="T+01 → T+43"
        subtitle="Six specialized crews work concurrently around the airframe without crossing physical safety lanes."
        seriesTag="ARCHITECTURE"
        compact
      />

      {/* 2x3 Semantic Color-Header Panel Grid */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gridTemplateRows: 'repeat(3, 1fr)',
          gap: 18,
          minHeight: 0,
        }}
      >
        {/* 1. Jetbridge & Cabin Flow (Orange) */}
        <ColorHeaderPanel tone="orange" title="1. Jetbridge & Cabin Flow" badge="T+02–T+40">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {/* Serial Pipeline Mini-Diagram */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                border: `1.5px dashed ${TONES.orange.border}`,
                padding: '12px 10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 4,
              }}
            >
              {[
                { name: 'Deplane', dur: '12m', bg: TONES.orange.chipBg },
                { name: 'Clean', dur: '10m', bg: '#FFF7ED' },
                { name: 'Board', dur: '18m', bg: TONES.orange.header, solid: true },
              ].map((s, i) => (
                <React.Fragment key={s.name}>
                  <div
                    style={{
                      flex: 1,
                      borderRadius: 10,
                      backgroundColor: s.bg,
                      border: s.solid ? 'none' : `1.5px solid ${TONES.orange.border}`,
                      padding: '9px 6px',
                      textAlign: 'center',
                    }}
                  >
                    <div style={{ fontSize: 15.5, fontWeight: 800, color: s.solid ? '#FFFFFF' : TONES.orange.ink }}>
                      {s.name}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        fontFamily: FONTS.mono,
                        color: s.solid ? 'rgba(255,255,255,0.92)' : NEUTRALS.inkMuted,
                      }}
                    >
                      {s.dur}
                    </div>
                  </div>
                  {i < 2 ? <ArrowLine direction="right" length={22} color={TONES.orange.header} /> : null}
                </React.Fragment>
              ))}
            </div>

            {/* Boarding Zone Bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: TONES.orange.ink, whiteSpace: 'nowrap' }}>
                ZONES:
              </span>
              {['Pre', 'Grp 1–2', 'Grp 3–4', 'Gate Bag'].map((z) => (
                <span
                  key={z}
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    fontSize: 12.5,
                    fontWeight: 700,
                    padding: '5px 4px',
                    borderRadius: 7,
                    backgroundColor: '#FFFFFF',
                    border: `1.2px solid ${TONES.orange.border}`,
                    color: NEUTRALS.ink,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {z}
                </span>
              ))}
            </div>

            {/* Throughput Telemetry Strip */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#FFFFFF',
                borderRadius: 9,
                padding: '6px 10px',
                border: `1.2px solid ${TONES.orange.border}`,
                fontSize: 12.5,
                fontWeight: 700,
                fontFamily: FONTS.mono,
                color: TONES.orange.ink,
              }}
            >
              <span>EXIT: ~15 PAX/MIN</span>
              <span>BOARD: ~10 PAX/MIN</span>
            </div>
          </div>

          <div style={{ fontSize: 15, fontWeight: 500, color: NEUTRALS.ink, lineHeight: 1.35 }}>
            <strong style={{ fontWeight: 800, color: TONES.orange.ink }}>Critical path owner:</strong> single-aisle
            boarding speed sets the hard floor for gate departure.
          </div>
        </ColorHeaderPanel>

        {/* 2. Baggage & Cargo Handling (Cobalt) */}
        <ColorHeaderPanel tone="cobalt" title="2. Baggage & Cargo Holds" badge="T+04–T+36">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                border: `1.5px dashed ${TONES.cobalt.border}`,
                padding: '10px 12px',
              }}
            >
              {/* Pub-Sub Belt Loader Schematic */}
              <svg width="424" height="122" viewBox="0 0 424 122" fill="none" style={{ width: '100%', height: 'auto' }}>
                <rect x="4" y="10" width="98" height="44" rx="9" fill={TONES.cobalt.chipBg} stroke={TONES.cobalt.border} strokeWidth="1.8" />
                <text x="53" y="29" textAnchor="middle" fill={TONES.cobalt.ink} fontSize="13.5" fontWeight="800">FWD HOLD</text>
                <text x="53" y="45" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="11.5" fontWeight="600">Local Bags</text>

                <rect x="4" y="66" width="98" height="44" rx="9" fill={TONES.cobalt.chipBg} stroke={TONES.cobalt.border} strokeWidth="1.8" />
                <text x="53" y="85" textAnchor="middle" fill={TONES.cobalt.ink} fontSize="13.5" fontWeight="800">AFT HOLD</text>
                <text x="53" y="101" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="11.5" fontWeight="600">Hot Transfer</text>

                <line x1="104" y1="32" x2="150" y2="55" stroke={ACCENTS.returnFlow} strokeWidth="2.2" strokeDasharray="5 4" />
                <line x1="104" y1="88" x2="150" y2="65" stroke={ACCENTS.forwardFlow} strokeWidth="2.2" strokeDasharray="5 4" />

                <rect x="150" y="26" width="122" height="68" rx="10" fill={TONES.cobalt.tint} stroke={TONES.cobalt.header} strokeWidth="2" strokeDasharray="6 4" />
                <text x="211" y="47" textAnchor="middle" fill={TONES.cobalt.ink} fontSize="13" fontWeight="800">BELT LOADER</text>
                <rect x="164" y="58" width="26" height="22" rx="4" fill={TONES.cobalt.header} />
                <rect x="198" y="58" width="26" height="22" rx="4" fill={TONES.cobalt.border} />
                <rect x="232" y="58" width="26" height="22" rx="4" fill={TONES.cobalt.header} />

                <line x1="274" y1="50" x2="318" y2="32" stroke={TONES.cobalt.header} strokeWidth="2.2" strokeDasharray="5 4" />
                <polygon points="312,28 322,31 316,39" fill={TONES.cobalt.header} />
                <line x1="274" y1="70" x2="318" y2="88" stroke={TONES.cobalt.header} strokeWidth="2.2" strokeDasharray="5 4" />
                <polygon points="316,81 322,89 312,92" fill={TONES.cobalt.header} />

                <rect x="322" y="10" width="98" height="44" rx="9" fill="#FFFFFF" stroke={TONES.cobalt.border} strokeWidth="1.8" />
                <text x="371" y="29" textAnchor="middle" fill={NEUTRALS.ink} fontSize="13" fontWeight="800">BAG CLAIM</text>
                <text x="371" y="45" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="11.5" fontWeight="600">&lt;15m Target</text>

                <rect x="322" y="66" width="98" height="44" rx="9" fill="#FFFFFF" stroke={TONES.cobalt.border} strokeWidth="1.8" />
                <text x="371" y="85" textAnchor="middle" fill={NEUTRALS.ink} fontSize="13" fontWeight="800">SORT PIER</text>
                <text x="371" y="101" textAnchor="middle" fill={NEUTRALS.inkMuted} fontSize="11.5" fontWeight="600">Weight Scan</text>
              </svg>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#FFFFFF',
                borderRadius: 9,
                padding: '6px 10px',
                border: `1.2px solid ${TONES.cobalt.border}`,
                fontSize: 12.5,
                fontWeight: 700,
                fontFamily: FONTS.mono,
                color: TONES.cobalt.ink,
              }}
            >
              <span>AVG LOAD: 140 BAGS</span>
              <span>HOLD LOCK: T+35</span>
            </div>
          </div>

          <div style={{ fontSize: 15, fontWeight: 500, color: NEUTRALS.ink, lineHeight: 1.35 }}>
            <strong style={{ fontWeight: 800, color: TONES.cobalt.ink }}>Dual-hold balance:</strong> aft hold unloads
            priority transfers first while scanned outbound bags update trim.
          </div>
        </ColorHeaderPanel>

        {/* 3. Refueling Operations (Violet) */}
        <ColorHeaderPanel tone="violet" title="3. Under-Wing Refueling" badge="T+08–T+26">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {[
              { step: '01', name: 'Static Bonding Clamp & Safety Cone', tag: 'GROUND' },
              { step: '02', name: 'Hydrant Pit → Pressure Cart Hookup', tag: '1,200 L/m' },
              { step: '03', name: 'Wing Tank Pre-Set & Flow Monitor', tag: 'JET-A1' },
              { step: '04', name: 'Digital Fuel Slip → Cockpit ACARS', tag: 'SIGN-OFF' },
            ].map((layer, idx) => (
              <div
                key={layer.step}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: '#FFFFFF',
                  border: `1.5px ${idx === 2 ? 'solid' : 'dashed'} ${TONES.violet.border}`,
                  borderRadius: 9,
                  padding: '7px 10px',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      fontSize: 12.5,
                      fontWeight: 800,
                      fontFamily: FONTS.mono,
                      color: '#FFFFFF',
                      backgroundColor: TONES.violet.header,
                      borderRadius: 6,
                      padding: '2px 6px',
                    }}
                  >
                    {layer.step}
                  </span>
                  <span style={{ fontSize: 13.8, fontWeight: 700, color: NEUTRALS.ink }}>{layer.name}</span>
                </div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    fontFamily: FONTS.mono,
                    color: TONES.violet.ink,
                    backgroundColor: TONES.violet.chipBg,
                    padding: '2px 7px',
                    borderRadius: 6,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {layer.tag}
                </span>
              </div>
            ))}
          </div>

          <div style={{ fontSize: 15, fontWeight: 500, color: NEUTRALS.ink, lineHeight: 1.35 }}>
            <strong style={{ fontWeight: 800, color: TONES.violet.ink }}>Fueling with pax:</strong> requires open
            jetbridge, clear slide exits, and unfastened seatbelts.
          </div>
        </ColorHeaderPanel>

        {/* 4. Catering & Galley Swap (Emerald) */}
        <ColorHeaderPanel tone="emerald" title="4. Catering & Galley Swap" badge="T+06–T+24">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                border: `1.5px dashed ${TONES.emerald.border}`,
                padding: '11px 12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <div
                style={{
                  backgroundColor: TONES.emerald.header,
                  color: '#FFFFFF',
                  borderRadius: 9,
                  padding: '6px 16px',
                  fontSize: 14,
                  fontWeight: 800,
                }}
              >
                HIGH-LIFT SCISSOR TRUCK (STARBOARD)
              </div>
              <svg width="340" height="24" viewBox="0 0 340 24" fill="none">
                <path d="M 170 2 L 170 11 L 78 11 L 78 20" stroke={TONES.emerald.header} strokeWidth="2.2" strokeDasharray="5 3" />
                <path d="M 170 11 L 262 11 L 262 20" stroke={TONES.emerald.header} strokeWidth="2.2" strokeDasharray="5 3" />
                <polygon points="73,17 78,24 83,17" fill={TONES.emerald.header} />
                <polygon points="257,17 262,24 267,17" fill={TONES.emerald.header} />
              </svg>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, width: '100%' }}>
                <DashedNodeBox borderColor={TONES.emerald.border} bg={TONES.emerald.tint} style={{ padding: '8px 10px' }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: TONES.emerald.ink }}>R1 Forward Galley</div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: NEUTRALS.inkMuted }}>Offload waste · Load sealed</div>
                </DashedNodeBox>
                <DashedNodeBox borderColor={TONES.emerald.border} bg={TONES.emerald.tint} style={{ padding: '8px 10px' }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: TONES.emerald.ink }}>R2 Aft Galley</div>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: NEUTRALS.inkMuted }}>Security seal · Ice &amp; bev</div>
                </DashedNodeBox>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#FFFFFF',
                borderRadius: 9,
                padding: '6px 10px',
                border: `1.2px solid ${TONES.emerald.border}`,
                fontSize: 12.5,
                fontWeight: 700,
                fontFamily: FONTS.mono,
                color: TONES.emerald.ink,
              }}
            >
              <span>SWAP: 6–8 CARTS</span>
              <span>SECURITY SEAL VERIFIED</span>
            </div>
          </div>

          <div style={{ fontSize: 15, fontWeight: 500, color: NEUTRALS.ink, lineHeight: 1.35 }}>
            <strong style={{ fontWeight: 800, color: TONES.emerald.ink }}>Opposite-side docking:</strong> starboard
            service doors keep heavy carts clear of passenger traffic.
          </div>
        </ColorHeaderPanel>

        {/* 5. Ground Power & Air (Amber) */}
        <ColorHeaderPanel tone="amber" title="5. Ground Power & Air (GPU)" badge="T+01–T+43">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 12,
                border: `1.5px dashed ${TONES.amber.border}`,
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 164 }}>
                <ConceptPill tone="amber" label="400Hz Bridge GPU" size="sm" style={{ justifyContent: 'flex-start' }} />
                <ConceptPill tone="amber" label="PCA Cooling Hose" size="sm" style={{ justifyContent: 'flex-start' }} />
                <ConceptPill tone="emerald" label="APU OFF · -85% Burn" size="sm" solid />
              </div>

              <svg width="234" height="128" viewBox="0 0 234 128" fill="none">
                <circle cx="152" cy="64" r="60" fill={TONES.amber.tint} stroke={TONES.amber.border} strokeWidth="1.8" strokeDasharray="5 4" />
                <circle cx="152" cy="64" r="39" fill={TONES.amber.chipBg} stroke={TONES.amber.header} strokeWidth="2" />
                <circle cx="152" cy="64" r="19" fill={TONES.amber.header} />
                <text x="152" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">BUS</text>
                <text x="152" y="19" textAnchor="middle" fill={TONES.amber.ink} fontSize="10.5" fontWeight="800">CABIN AIR</text>
                <text x="152" y="114" textAnchor="middle" fill={TONES.amber.ink} fontSize="10.5" fontWeight="800">AVIONICS</text>

                <line x1="6" y1="36" x2="86" y2="54" stroke={TONES.amber.header} strokeWidth="2.4" strokeDasharray="5 4" />
                <polygon points="81,48 90,55 79,58" fill={TONES.amber.header} />
                <line x1="6" y1="92" x2="86" y2="74" stroke={TONES.amber.header} strokeWidth="2.4" strokeDasharray="5 4" />
                <polygon points="79,70 90,73 81,80" fill={TONES.amber.header} />
              </svg>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#FFFFFF',
                borderRadius: 9,
                padding: '6px 10px',
                border: `1.2px solid ${TONES.amber.border}`,
                fontSize: 12.5,
                fontWeight: 700,
                fontFamily: FONTS.mono,
                color: TONES.amber.ink,
              }}
            >
              <span>HOOKUP: &lt;90 SEC</span>
              <span>APU RESTART: T+40</span>
            </div>
          </div>

          <div style={{ fontSize: 15, fontWeight: 500, color: NEUTRALS.ink, lineHeight: 1.35 }}>
            <strong style={{ fontWeight: 800, color: TONES.amber.ink }}>First plug, last pull:</strong> rapid 90-second
            hookup lets pilots shut down the jet APU at the gate.
          </div>
        </ColorHeaderPanel>

        {/* 6. Water, Lavatory & Walkaround (Rose) */}
        <ColorHeaderPanel tone="rose" title="6. Water, Lav & Inspection" badge="T+05–T+35">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            {[
              { code: 'WATER', title: 'Potable Tank Fill', note: 'Dedicated sanitary truck & pressure test' },
              { code: 'WASTE', title: 'Lavatory Drain & Flush', note: 'Isolated aft panel; zero cross-coupling' },
              { code: 'CHECK', title: 'Pilot 360° Walkaround', note: 'Tires, brakes, pitot probes, fan blades' },
            ].map((item) => (
              <div
                key={item.code}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: `1.5px solid ${TONES.rose.border}`,
                  borderRadius: 10,
                  padding: '8px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 999,
                    backgroundColor: TONES.rose.header,
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  ✓
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                    <span style={{ fontSize: 14.5, fontWeight: 800, color: NEUTRALS.ink }}>{item.title}</span>
                    <span
                      style={{
                        fontSize: 11.5,
                        fontWeight: 800,
                        fontFamily: FONTS.mono,
                        color: TONES.rose.ink,
                        backgroundColor: TONES.rose.chipBg,
                        padding: '1px 6px',
                        borderRadius: 5,
                      }}
                    >
                      {item.code}
                    </span>
                  </div>
                  <div style={{ fontSize: 12.8, fontWeight: 500, color: NEUTRALS.inkMuted }}>{item.note}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: 15, fontWeight: 500, color: NEUTRALS.ink, lineHeight: 1.35 }}>
            <strong style={{ fontWeight: 800, color: TONES.rose.ink }}>Airworthiness gate:</strong> any tire wear or
            panel latch defect escalates immediately to line maintenance.
          </div>
        </ColorHeaderPanel>
      </div>

      <SlideFooter left="GROUND OPERATIONS BLUEPRINT" right="02 / 07" />
    </CanvasFrame>
  )
}
