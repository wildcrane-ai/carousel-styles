import React from 'react';
import {
  CANVAS_PRESETS,
  EvidenceCard,
  FONTS,
  PALETTE,
  PillBadge,
  SourceCaption,
  SplitCanvas,
  TYPE_SCALE,
} from '../primitives';

export const previewCanvas = CANVAS_PRESETS.portrait45;

const AIRPORT_STEPS = [
  { time: '04:30', step: 'Pre-dawn alarm & highway cab', note: '45 min transfer', tag: 'SLEEP CUT' },
  { time: '05:20', step: 'Bag drop & security liquids queue', note: '35 min standing', tag: 'FRICTION' },
  { time: '06:15', step: 'Terminal sprint & bus gate wait', note: '55 min limbo', tag: 'FRAGMENTED' },
  { time: '07:10', step: '80-min cramped cabin hop', note: 'Upright seat', tag: 'NO REST' },
  { time: '09:05', step: 'Airport rail into central Vienna', note: '35 min transfer', tag: 'EXHAUSTED' },
];

export default function StackedCompareSlide() {
  return (
    <SplitCanvas
      topRatio={0.5}
      top={
        <div
          style={{
            padding: '28px 84px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
          }}
        >
          {/* Upper heading + muted DEFAULT pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <h2
              style={{
                margin: 0,
                fontFamily: FONTS.sans,
                ...TYPE_SCALE.sectionTitle,
                color: PALETTE.ink,
              }}
            >
              5 AM Airport Routine
            </h2>
            <PillBadge tone="muted">DEFAULT</PillBadge>
          </div>

          {/* Crisp legible boarding/transfer friction specimen card */}
          <EvidenceCard
            padding="26px 32px"
            style={{
              width: 840,
              background: PALETTE.cardWhite,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: 16,
                borderBottom: `1.5px solid ${PALETTE.dividerWarm}`,
                marginBottom: 8,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  color: PALETTE.inkSecondary,
                }}
              >
                ZRH <span style={{ fontFamily: FONTS.sans }}>→</span> VIE · 07:10 SHORT-HAUL FLIGHT
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: PALETTE.vermilion,
                }}
              >
                5H 10M DOOR-TO-DOOR · 0 MIN SLEEP
              </span>
            </div>

            {AIRPORT_STEPS.map((item, idx) => (
              <div
                key={item.time}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '86px 1fr 164px 124px',
                  alignItems: 'center',
                  padding: '13px 0',
                  borderBottom:
                    idx < AIRPORT_STEPS.length - 1 ? `1px solid ${PALETTE.dividerWarm}` : 'none',
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: PALETTE.inkMuted,
                  }}
                >
                  {item.time}
                </span>
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 21,
                    fontWeight: 600,
                    letterSpacing: '-0.015em',
                    color: PALETTE.ink,
                  }}
                >
                  {item.step}
                </span>
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 17,
                    fontWeight: 500,
                    color: PALETTE.inkMuted,
                    textAlign: 'right',
                    paddingRight: 16,
                  }}
                >
                  {item.note}
                </span>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    color: PALETTE.inkSecondary,
                    backgroundColor: '#F3F2F0',
                    padding: '6px 10px',
                    borderRadius: 6,
                    textAlign: 'center',
                  }}
                >
                  {item.tag}
                </span>
              </div>
            ))}
          </EvidenceCard>
        </div>
      }
      bottom={
        <div
          style={{
            padding: '28px 84px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
          }}
        >
          {/* Lower heading + ice-blue DISTINCT pill */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
            <h2
              style={{
                margin: 0,
                fontFamily: FONTS.sans,
                ...TYPE_SCALE.sectionTitle,
                color: PALETTE.ink,
              }}
            >
              Board at 10 PM, Wake in Vienna
            </h2>
            <PillBadge tone="highlight">DISTINCT</PillBadge>
          </div>

          {/* Elevated full-width editorial showcase card */}
          <EvidenceCard
            padding={0}
            style={{
              width: 880,
              height: 410,
              display: 'grid',
              gridTemplateColumns: '448px 1fr',
              background: PALETTE.cardWhite,
            }}
          >
            {/* Left rich moody photography */}
            <div style={{ position: 'relative', height: '100%', overflow: 'hidden', background: PALETTE.cardDark }}>
              <img
                src="./media/plate-sleeper-night.webp"
                alt="Quiet twilight sleeper train cabin"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>

            {/* Right calm architectural itinerary panel */}
            <div
              style={{
                padding: '32px 34px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: PALETTE.cardWhite,
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    color: PALETTE.vermilion,
                    marginBottom: 14,
                  }}
                >
                  NIGHTJET NJ 469 · PRIVATE CABIN
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 44,
                      fontWeight: 700,
                      letterSpacing: '-0.035em',
                      color: PALETTE.ink,
                    }}
                  >
                    21:40
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 30,
                      fontWeight: 600,
                      color: PALETTE.inkMuted,
                    }}
                  >
                    →
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 44,
                      fontWeight: 700,
                      letterSpacing: '-0.035em',
                      color: PALETTE.ink,
                    }}
                  >
                    07:55
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 20,
                    fontWeight: 600,
                    color: PALETTE.inkSecondary,
                    marginTop: 8,
                  }}
                >
                  Zürich HB to Wien Hauptbahnhof
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13.5,
                    fontWeight: 600,
                    color: PALETTE.inkMuted,
                    marginTop: 6,
                  }}
                >
                  10H 15M OVERNIGHT · ZERO TRANSFERS
                </div>
              </div>

              <div
                style={{
                  borderTop: `1.5px solid ${PALETTE.dividerWarm}`,
                  paddingTop: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 13,
                }}
              >
                {[
                  ['01', '7.5 hours flat horizontal sleep'],
                  ['02', 'Warm espresso & croissant at 07:15'],
                  ['03', 'Step out 6 min from central meetings'],
                ].map(([num, text]) => (
                  <div key={num} style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 15,
                        fontWeight: 700,
                        color: PALETTE.cobaltText,
                      }}
                    >
                      {num}
                    </span>
                    <span
                      style={{
                        fontFamily: FONTS.sans,
                        fontSize: 19,
                        fontWeight: 600,
                        letterSpacing: '-0.015em',
                        color: PALETTE.ink,
                      }}
                    >
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </EvidenceCard>

          <SourceCaption align="center">
            One city-center boarding. Zero security queues. Full workday intact.
          </SourceCaption>
        </div>
      }
    />
  );
}
