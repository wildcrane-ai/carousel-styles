import React from 'react';
import {
  CANVAS_PRESETS,
  FloatingCard,
  FONTS,
  PALETTE,
  SlideFrame,
  SlideTitle,
} from '../primitives';

export const previewCanvas = CANVAS_PRESETS.portrait45;

export default function ShowcaseGallerySlide() {
  return (
    <SlideFrame>
      {/* Centered editorial header */}
      <div
        style={{
          padding: '68px 84px 0',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 36,
            fontWeight: 500,
            letterSpacing: '-0.02em',
            color: PALETTE.inkMuted,
            marginBottom: 14,
          }}
        >
          1/4
        </div>
        <SlideTitle align="center" size={88} style={{ lineHeight: 1.05 }}>
          Built for Actual Sleep
        </SlideTitle>
        <div
          style={{
            fontFamily: FONTS.sans,
            fontSize: 38,
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: PALETTE.inkSecondary,
            marginTop: 18,
          }}
        >
          Inside next-gen European night trains
        </div>
      </div>

      {/* Lower ~68% canvas: 5 layered dark & light overlapping showcase cards */}
      <div
        style={{
          position: 'absolute',
          top: 328,
          left: 52,
          right: 52,
          bottom: 54,
        }}
      >
        {/* Card 1 (Top-Left, Dark Moody Plate): Sleeper cabin at twilight */}
        <FloatingCard
          rotate={-5}
          width={492}
          height={370}
          background={PALETTE.cardDark}
          bordered={false}
          style={{ position: 'absolute', left: 10, top: 18, zIndex: 2 }}
        >
          <img
            src="./media/plate-sleeper-night.webp"
            alt="Twilight sleeper cabin with warm reading lamp"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </FloatingCard>

        {/* Card 2 (Top-Right, Clean White Architectural Spec Card — top-loaded so lower overlap never slices text) */}
        <FloatingCard
          rotate={4.2}
          width={448}
          height={350}
          background={PALETTE.cardWhite}
          style={{
            position: 'absolute',
            right: 8,
            top: 4,
            zIndex: 1,
            padding: '24px 26px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13.5,
                fontWeight: 700,
                letterSpacing: '0.07em',
                color: PALETTE.vermilion,
              }}
            >
              NIGHTJET GEN-2 · SPEC
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 12.5,
                fontWeight: 700,
                color: PALETTE.cobaltText,
                backgroundColor: PALETTE.iceBluePill,
                padding: '4px 10px',
                borderRadius: 999,
              }}
            >
              SOLO POD
            </span>
          </div>

          <div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 29,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: PALETTE.ink,
                lineHeight: 1.1,
              }}
            >
              Acoustic Capsule
              <br />
              Architecture
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 16,
                fontWeight: 500,
                color: PALETTE.inkMuted,
                marginTop: 6,
              }}
            >
              Engineered for uninterrupted REM sleep
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginTop: 2 }}>
            {[
              ['Noise floor', '38 dB damped'],
              ['Berth size', '195 × 74 cm flat'],
              ['Privacy lock', 'Private NFC shutter'],
            ].map(([label, value]) => (
              <div
                key={label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: `1px solid ${PALETTE.dividerWarm}`,
                  paddingTop: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 15.5,
                    fontWeight: 500,
                    color: PALETTE.inkSecondary,
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14.5,
                    fontWeight: 700,
                    color: PALETTE.ink,
                  }}
                >
                  {value}
                </span>
              </div>
            ))}
          </div>
        </FloatingCard>

        {/* Card 3 (Middle-Left, Bright Daylight Dining Plate) */}
        <FloatingCard
          rotate={3.2}
          width={436}
          height={322}
          background={PALETTE.cardWhite}
          bordered={false}
          style={{ position: 'absolute', left: 28, top: 356, zIndex: 4 }}
        >
          <img
            src="./media/plate-dining-linen.webp"
            alt="Morning espresso and croissant in train dining car"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </FloatingCard>

        {/* Card 4 (Middle-Right, Bright Daylight Alpine Viaduct Plate) */}
        <FloatingCard
          rotate={-3.2}
          width={474}
          height={340}
          background={PALETTE.cardWhite}
          bordered={false}
          style={{ position: 'absolute', right: 12, top: 348, zIndex: 3 }}
        >
          <img
            src="./media/plate-alpine-day.webp"
            alt="Modern European train crossing stone mountain viaduct"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </FloatingCard>

        {/* Card 5 (Bottom-Center, Dark High-Contrast Route Timetable Specimen) */}
        <FloatingCard
          rotate={1.2}
          width={764}
          height={278}
          background={PALETTE.cardDark}
          bordered={false}
          style={{
            position: 'absolute',
            left: '50%',
            marginLeft: -382,
            bottom: 8,
            zIndex: 5,
            padding: '24px 32px',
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
                fontSize: 14.5,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: PALETTE.vermilion,
              }}
            >
              CORE OVERNIGHT NETWORK · 600–1,100 KM
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 600,
                color: '#9CA3AF',
              }}
            >
              DIRECT DOWNTOWN ARRIVAL
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              columnGap: 40,
              rowGap: 16,
            }}
          >
            {[
              ['Zürich → Vienna', '21:40 – 07:55', '754 km'],
              ['Paris → Berlin', '19:12 – 08:26', '1,054 km'],
              ['Amsterdam → Zürich', '20:28 – 08:05', '815 km'],
              ['Munich → Rome', '20:09 – 09:20', '918 km'],
            ].map(([route, time, dist]) => (
              <div
                key={route}
                style={{
                  borderBottom: '1px solid rgba(255,255,255,0.12)',
                  paddingBottom: 11,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 19,
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      color: '#FFFFFF',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {route}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 12.5,
                      fontWeight: 500,
                      color: '#9CA3AF',
                      marginTop: 2,
                    }}
                  >
                    {dist}
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: PALETTE.iceBlue,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {time}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: FONTS.mono,
              fontSize: 12.5,
              fontWeight: 600,
              color: '#9CA3AF',
            }}
          >
            <span>BOARD AFTER DINNER</span>
            <span style={{ color: '#F9F8F6' }}>WAKE BEFORE FIRST MEETING</span>
          </div>
        </FloatingCard>
      </div>
    </SlideFrame>
  );
}
