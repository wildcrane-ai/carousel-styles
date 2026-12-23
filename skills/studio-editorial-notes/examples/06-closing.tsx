import React from 'react';
import {
  CANVAS_PRESETS,
  DisplayTitle,
  FloatingCard,
  FONTS,
  PALETTE,
  SelectionHighlight,
  SlideFrame,
} from '../primitives';

export const previewCanvas = CANVAS_PRESETS.portrait45;

export default function ClosingSlide() {
  return (
    <SlideFrame>
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '84px 72px 104px',
          boxSizing: 'border-box',
        }}
      >
        {/* Compact 3-card dark/light overlapping mini-cluster */}
        <div style={{ position: 'relative', width: 588, height: 268, marginBottom: 72 }}>
          {/* Left: moody dark night cabin */}
          <FloatingCard
            rotate={-7.5}
            width={220}
            height={186}
            background={PALETTE.cardDark}
            bordered={false}
            style={{ position: 'absolute', left: 10, top: 38, zIndex: 2 }}
          >
            <img
              src="./media/plate-sleeper-night.webp"
              alt="Twilight sleeper train cabin"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </FloatingCard>

          {/* Center: crisp editorial route pass card */}
          <FloatingCard
            rotate={1.5}
            width={244}
            height={196}
            background={PALETTE.cardWhite}
            style={{
              position: 'absolute',
              left: 172,
              top: 12,
              zIndex: 3,
              padding: '20px 22px',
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
                  letterSpacing: '0.07em',
                  color: PALETTE.vermilion,
                }}
              >
                NIGHT PASS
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
                DIRECT
              </span>
            </div>

            <div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 25,
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  color: PALETTE.ink,
                  lineHeight: 1.1,
                  whiteSpace: 'nowrap',
                }}
              >
                22:00 → 08:00
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 15,
                  fontWeight: 600,
                  color: PALETTE.inkMuted,
                  marginTop: 6,
                }}
              >
                600–1,100 km sweet spot
              </div>
            </div>

            <div
              style={{
                borderTop: `1.5px solid ${PALETTE.dividerWarm}`,
                paddingTop: 10,
                fontFamily: FONTS.mono,
                fontSize: 12,
                fontWeight: 700,
                color: PALETTE.inkSecondary,
              }}
            >
              CENTRAL STATION ARRIVAL
            </div>
          </FloatingCard>

          {/* Right: bright morning dining linen */}
          <FloatingCard
            rotate={7}
            width={220}
            height={186}
            background={PALETTE.cardWhite}
            bordered={false}
            style={{ position: 'absolute', right: 10, top: 44, zIndex: 1 }}
          >
            <img
              src="./media/plate-dining-linen.webp"
              alt="Morning dining table on sleeper train"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          </FloatingCard>
        </div>

        {/* Bold 2-line synthesis headline with single-line pinned SelectionHighlight */}
        <DisplayTitle
          size={102}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
            lineHeight: 1.1,
          }}
        >
          <span>Travel far without</span>
          <span>
            <SelectionHighlight>losing the night</SelectionHighlight>
          </span>
        </DisplayTitle>

        {/* Bold 48px @ 600 centered closing reflection */}
        <p
          style={{
            margin: '58px 0 0',
            fontFamily: FONTS.sans,
            fontSize: 48,
            fontWeight: 600,
            lineHeight: 1.24,
            letterSpacing: '-0.022em',
            color: PALETTE.ink,
            textAlign: 'center',
            maxWidth: 912,
          }}
        >
          Next time a route is 600–1,100 km,
          <br />
          skip the 5 AM airport terminal
          <br />
          and wake up already downtown.
        </p>
      </div>
    </SlideFrame>
  );
}
