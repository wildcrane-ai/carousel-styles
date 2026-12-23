import React from 'react'
import { Canvas } from './Canvas'
import { TOKENS } from './tokens'

export interface CoverSlideProps {
  imageSrc?: string
  imageAlt?: string
  imagePosition?: string
  /** Optional custom visual background when not using a photo path directly. */
  backgroundNode?: React.ReactNode
  /** Optional subtle top-right series or creator mark. */
  seriesTitle?: string
  seriesSubtitle?: string
  /** Headline lines (use <CoverMetric> for the single emerald climax phrase). */
  headline: React.ReactNode
  /** Bottom swipe prompt, e.g. "Swipe for the full story →". */
  swipeCue?: string
  /** Primary language optical preset (default 'en'). */
  locale?: 'en' | 'zh'
  width?: number
  height?: number
}

export function CoverMetric({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        color: TOKENS.colors.positive,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  )
}

export function CoverSlide({
  imageSrc,
  imageAlt = '',
  imagePosition = 'center 20%',
  backgroundNode,
  seriesTitle,
  seriesSubtitle,
  headline,
  swipeCue = 'Swipe for the full story →',
  locale = 'en',
  width = TOKENS.canvas.width,
  height = TOKENS.canvas.height,
}: CoverSlideProps) {
  const isEn = locale === 'en'

  return (
    <Canvas width={width} height={height}>
      {/* Full-bleed documentary portrait layer */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#111111',
        }}
      >
        {backgroundNode ? (
          backgroundNode
        ) : imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: imagePosition,
              display: 'block',
              filter: 'contrast(1.04) saturate(0.92) brightness(0.90)',
            }}
          />
        ) : null}
      </div>

      {/* Smooth documentary dark vignette fading into pure #000000 at bottom */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: TOKENS.gradients.coverScrim,
          pointerEvents: 'none',
        }}
      />

      {/* Optional top-right creator / series watermark */}
      {seriesTitle ? (
        <div
          style={{
            position: 'absolute',
            top: '28px',
            right: '34px',
            textAlign: 'right',
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.body,
              fontSize: '26px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              lineHeight: 1.05,
              textShadow: '0 2px 10px rgba(0,0,0,0.45)',
            }}
          >
            {seriesTitle}
          </div>
          {seriesSubtitle ? (
            <div
              style={{
                fontFamily: TOKENS.fonts.body,
                fontSize: '14px',
                fontWeight: 500,
                color: TOKENS.colors.inkMuted,
                marginTop: '3px',
                letterSpacing: '0.02em',
              }}
            >
              {seriesSubtitle}
            </div>
          ) : null}
        </div>
      ) : null}

      {/* Lower headline block + swipe cue */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          paddingLeft: `${TOKENS.spacing.coverPadX}px`,
          paddingRight: `${TOKENS.spacing.coverPadX}px`,
          paddingBottom: `${TOKENS.spacing.coverBottomPad}px`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 2,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: TOKENS.fonts.display,
            fontSize: isEn ? '86px' : '74px',
            fontWeight: 900,
            lineHeight: isEn ? 1.02 : 1.13,
            letterSpacing: isEn ? '-0.01em' : '-0.02em',
            textTransform: isEn ? 'uppercase' : 'none',
            color: TOKENS.colors.inkPrimary,
            textShadow: '0 4px 24px rgba(0, 0, 0, 0.55)',
            maxWidth: '936px',
          }}
        >
          {headline}
        </h1>

        <div
          style={{
            marginTop: `${TOKENS.spacing.coverHeadlineToCta}px`,
            fontFamily: TOKENS.fonts.body,
            fontSize: isEn ? '28px' : '26px',
            fontWeight: 500,
            letterSpacing: isEn ? '0em' : '0.04em',
            color: TOKENS.colors.inkPrimary,
            lineHeight: 1.2,
          }}
        >
          {swipeCue}
        </div>
      </div>
    </Canvas>
  )
}
