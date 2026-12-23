import React from 'react'
import { Canvas } from './Canvas'
import { TOKENS, type HighlightTone } from './tokens'

export interface HighlightProps {
  tone: HighlightTone
  children: React.ReactNode
  nowrap?: boolean
}

export function Highlight({ tone, children, nowrap = false }: HighlightProps) {
  return (
    <span
      style={{
        color: tone === 'green' ? TOKENS.colors.positive : TOKENS.colors.friction,
        whiteSpace: nowrap ? 'nowrap' : undefined,
      }}
    >
      {children}
    </span>
  )
}

export interface SplitSlideProps {
  /** Upper ~2/3 documentary evidence stage. */
  stage: React.ReactNode
  /** Lower ~1/3 spoken narrative beats (typically 3 short beats). */
  beats: React.ReactNode[]
  /** Primary language optical preset (default 'en'). */
  locale?: 'en' | 'zh'
  width?: number
  height?: number
}

export function SplitSlide({
  stage,
  beats,
  locale = 'en',
  width = TOKENS.canvas.width,
  height = TOKENS.canvas.height,
}: SplitSlideProps) {
  const isEn = locale === 'en'

  return (
    <Canvas width={width} height={height}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
        }}
      >
        {/* Upper ~2/3 visual evidence stage (grows to fill remaining height above adaptive black bar) */}
        <div
          style={{
            position: 'relative',
            flex: '1 1 0%',
            minHeight: 0,
            width: '100%',
            overflow: 'hidden',
          }}
        >
          {stage}
        </div>

        {/* Lower ~1/3 pure-black subtitle bar: razor-sharp horizontal cut, zero border */}
        <div
          style={{
            flex: '0 0 auto',
            width: '100%',
            backgroundColor: TOKENS.colors.canvas,
            paddingTop: `${TOKENS.spacing.captionPadTop}px`,
            paddingLeft: `${TOKENS.spacing.captionPadLeft}px`,
            paddingRight: `${TOKENS.spacing.captionPadRight}px`,
            paddingBottom: `${TOKENS.spacing.captionPadBottom}px`,
            display: 'flex',
            flexDirection: 'column',
            gap: `${TOKENS.spacing.captionBeatGap}px`,
            boxSizing: 'border-box',
          }}
        >
          {beats.map((beat, idx) => (
            <p
              key={idx}
              style={{
                margin: 0,
                fontFamily: TOKENS.fonts.body,
                fontSize: isEn ? '33px' : '31px',
                fontWeight: 500,
                lineHeight: isEn ? 1.35 : 1.44,
                letterSpacing: isEn ? '-0.005em' : '0.01em',
                color: TOKENS.colors.inkPrimary,
                textAlign: 'left',
              }}
            >
              {beat}
            </p>
          ))}
        </div>
      </div>
    </Canvas>
  )
}
