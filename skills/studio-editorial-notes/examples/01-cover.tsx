import React from 'react';
import {
  CANVAS_PRESETS,
  DisplayTitle,
  FloatingCard,
  FONTS,
  PALETTE,
  SelectionHighlight,
  SlideFrame,
  TYPE_SCALE,
} from '../primitives';

export const previewCanvas = CANVAS_PRESETS.portrait45;

export default function CoverSlide() {
  return (
    <SlideFrame>
      {/* Upper 3-card tonal-contrast overlapping fan */}
      <div
        style={{
          position: 'absolute',
          top: 56,
          left: 0,
          right: 0,
          height: 318,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div style={{ position: 'relative', width: 880, height: 318 }}>
          {/* Left: moody dark sleeper cabin photography */}
          <FloatingCard
            rotate={-8}
            width={284}
            height={224}
            background={PALETTE.cardDark}
            bordered={false}
            style={{ position: 'absolute', left: 14, top: 44, zIndex: 2 }}
          >
            <img
              src="./media/plate-sleeper-night.webp"
              alt="Twilight sleeper train cabin"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </FloatingCard>

          {/* Center: crisp white editorial route ticket specimen */}
          <FloatingCard
            rotate={1.2}
            width={286}
            height={234}
            background={PALETTE.cardWhite}
            style={{
              position: 'absolute',
              left: 297,
              top: 10,
              zIndex: 1,
              padding: '20px 26px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  color: PALETTE.vermilion,
                }}
              >
                NJ 469 · SLEEPER
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  fontWeight: 600,
                  color: PALETTE.inkMuted,
                }}
              >
                CAR 274
              </span>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 27,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  color: PALETTE.ink,
                }}
              >
                ZÜRICH HB
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  fontWeight: 600,
                  color: PALETTE.vermilion,
                  margin: '5px 0',
                }}
              >
                ↓ 754 KM OVERNIGHT
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 27,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.05,
                  color: PALETTE.ink,
                }}
              >
                WIEN HBF
              </div>
            </div>

            <div
              style={{
                borderTop: `1.5px dashed ${PALETTE.dividerWarm}`,
                paddingTop: 11,
                display: 'flex',
                justifyContent: 'center',
                gap: 24,
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 600,
                color: PALETTE.inkSecondary,
              }}
            >
              <span>DEP 21:40</span>
              <span>ARR 07:55</span>
            </div>
          </FloatingCard>

          {/* Right: bright daylight Alpine viaduct train photography */}
          <FloatingCard
            rotate={7}
            width={286}
            height={224}
            background={PALETTE.cardWhite}
            bordered={false}
            style={{ position: 'absolute', right: 14, top: 44, zIndex: 3 }}
          >
            <img
              src="./media/plate-alpine-day.webp"
              alt="Daylight Alpine train crossing stone viaduct"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </FloatingCard>
        </div>
      </div>

      {/* Middle typography band */}
      <div
        style={{
          position: 'absolute',
          top: 448,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 10,
        }}
      >
        <DisplayTitle
          size={112}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            lineHeight: 1.08,
          }}
        >
          <span>
            Why night{' '}
            <SelectionHighlight endHandle={false}>trains</SelectionHighlight>
          </span>
          <span>
            <SelectionHighlight startHandle={false}>beat short</SelectionHighlight>{' '}
            flights
          </span>
        </DisplayTitle>

        <p
          style={{
            margin: '38px 0 0',
            fontFamily: FONTS.sans,
            ...TYPE_SCALE.coverSubtitle,
            fontSize: 56,
            color: PALETTE.vermilion,
            maxWidth: 920,
          }}
        >
          How overnight rail wins back
          <br />
          600–1,100 km European corridors
        </p>
      </div>

      {/* Lower 3-card tonal-contrast overlapping fan */}
      <div
        style={{
          position: 'absolute',
          bottom: 58,
          left: 0,
          right: 0,
          height: 318,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div style={{ position: 'relative', width: 900, height: 318 }}>
          {/* Left: warm-cream berth specification specimen */}
          <FloatingCard
            rotate={6}
            width={284}
            height={224}
            background="#FAF6EC"
            style={{
              position: 'absolute',
              left: 16,
              top: 42,
              zIndex: 2,
              padding: '18px 20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  color: PALETTE.inkSecondary,
                  letterSpacing: '0.05em',
                }}
              >
                BERTH SPEC · GEN 2
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 11,
                  fontWeight: 700,
                  color: PALETTE.cobaltText,
                  backgroundColor: PALETTE.iceBluePill,
                  padding: '3px 8px',
                  borderRadius: 999,
                }}
              >
                38 dB
              </span>
            </div>

            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: '-0.025em',
                color: PALETTE.ink,
                lineHeight: 1.15,
              }}
            >
              Private Mini Cabin
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {[
                ['Mattress', '195 × 74 cm'],
                ['Lighting', '2700K lamp'],
                ['Privacy', 'NFC shutter'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    borderTop: `1px solid ${PALETTE.dividerWarm}`,
                    paddingTop: 6,
                    fontFamily: FONTS.mono,
                    fontSize: 12,
                  }}
                >
                  <span style={{ color: PALETTE.inkMuted, fontWeight: 500 }}>{k}</span>
                  <span style={{ color: PALETTE.ink, fontWeight: 700 }}>{v}</span>
                </div>
              ))}
            </div>
          </FloatingCard>

          {/* Center: dark editorial night timetable poster */}
          <FloatingCard
            rotate={-5.5}
            width={304}
            height={236}
            background={PALETTE.cardDark}
            bordered={false}
            style={{
              position: 'absolute',
              left: 300,
              top: 62,
              zIndex: 3,
              padding: '20px 22px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              color: '#F9F8F6',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: PALETTE.vermilion,
                }}
              >
                NIGHT TIMETABLE
              </span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 11, color: '#9CA3AF' }}>
                EUR · 2026
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                ['PARIS → WIEN', '19:12 – 10:13'],
                ['ZÜRICH → HAMBURG', '21:59 – 08:20'],
                ['BRUSSELS → PRAGUE', '19:22 – 10:56'],
              ].map(([route, time]) => (
                <div
                  key={route}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    borderBottom: '1px solid rgba(255,255,255,0.12)',
                    paddingBottom: 7,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: '-0.01em',
                      color: '#FFFFFF',
                    }}
                  >
                    {route}
                  </span>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#C5DDF8',
                    }}
                  >
                    {time}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 11,
                fontWeight: 600,
                color: '#9CA3AF',
                letterSpacing: '0.04em',
              }}
            >
              CITY CENTER TO CITY CENTER
            </div>
          </FloatingCard>

          {/* Right: bright morning dining car linen photography */}
          <FloatingCard
            rotate={7}
            width={284}
            height={224}
            background={PALETTE.cardWhite}
            bordered={false}
            style={{ position: 'absolute', right: 16, top: 38, zIndex: 1 }}
          >
            <img
              src="./media/plate-dining-linen.webp"
              alt="Morning espresso and croissant on train dining table"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </FloatingCard>
        </div>
      </div>
    </SlideFrame>
  );
}
