import React from 'react'
import { ACCENTS, CANVAS_SIZES, FONTS, LAYOUT, NEUTRALS, TONES, type AspectRatioKey, type SemanticTone } from './tokens'

export interface CanvasFrameProps {
  ratio?: AspectRatioKey
  surface?: 'board' | 'pure'
  dotGrid?: boolean
  children: React.ReactNode
}

export function CanvasFrame({
  ratio = '4:5',
  surface = 'board',
  dotGrid = true,
  children,
}: CanvasFrameProps) {
  const { width, height } = CANVAS_SIZES[ratio]
  const bg = surface === 'pure' ? NEUTRALS.canvasPure : NEUTRALS.canvas

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: bg,
        backgroundImage: dotGrid
          ? 'radial-gradient(rgba(24, 30, 39, 0.065) 1.25px, transparent 1.25px)'
          : undefined,
        backgroundSize: dotGrid ? '24px 24px' : undefined,
        color: NEUTRALS.ink,
        fontFamily: FONTS.sans,
        display: 'flex',
        flexDirection: 'column',
        padding: `${LAYOUT.padTop}px ${LAYOUT.padX}px ${LAYOUT.padBottom}px`,
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  )
}

export interface ComparePillSpec {
  label: string
  tone: SemanticTone
}

export interface SlideHeaderProps {
  title?: React.ReactNode
  comparePills?: [ComparePillSpec, ComparePillSpec]
  highlightPill?: string
  seriesTag?: string
  subtitle?: string
  showDivider?: boolean
  barColor?: string
  compact?: boolean
  variant?: 'inner' | 'cover'
}

export function SlideHeader({
  title,
  comparePills,
  highlightPill,
  seriesTag,
  subtitle,
  showDivider = true,
  barColor = ACCENTS.headerBar,
  compact = false,
  variant = 'inner',
}: SlideHeaderProps) {
  const isCover = variant === 'cover'
  const titleSize = isCover ? 52 : compact ? 36 : 40

  return (
    <header
      style={{
        marginBottom: compact ? 16 : 22,
        paddingBottom: showDivider ? (compact ? 14 : 18) : 0,
        borderBottom: showDivider ? `1.5px solid ${NEUTRALS.hairline}` : 'none',
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 16, minWidth: 0 }}>
          <div
            style={{
              width: 10,
              minHeight: subtitle ? 54 : 44,
              alignSelf: 'stretch',
              borderRadius: 999,
              backgroundColor: barColor,
              flexShrink: 0,
            }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, minWidth: 0 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 12,
                fontSize: titleSize,
                fontWeight: 800,
                lineHeight: isCover ? 1.08 : 1.12,
                letterSpacing: isCover ? '-0.03em' : '-0.025em',
                color: NEUTRALS.ink,
              }}
            >
              {comparePills ? (
                <>
                  <span
                    style={{
                      padding: '4px 18px 6px',
                      borderRadius: 14,
                      backgroundColor: TONES[comparePills[0].tone].chipBg,
                      border: `1.5px solid ${TONES[comparePills[0].tone].border}`,
                      color: TONES[comparePills[0].tone].ink,
                    }}
                  >
                    {comparePills[0].label}
                  </span>
                  <span style={{ fontSize: 28, fontWeight: 700, color: NEUTRALS.inkSubtle }}>vs.</span>
                  <span
                    style={{
                      padding: '4px 18px 6px',
                      borderRadius: 14,
                      backgroundColor: TONES[comparePills[1].tone].chipBg,
                      border: `1.5px solid ${TONES[comparePills[1].tone].border}`,
                      color: TONES[comparePills[1].tone].ink,
                    }}
                  >
                    {comparePills[1].label}
                  </span>
                </>
              ) : (
                <span>{title}</span>
              )}
              {highlightPill ? (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '4px 18px 6px',
                    borderRadius: 999,
                    backgroundColor: ACCENTS.highlightPill,
                    color: '#FFFFFF',
                    fontSize: compact ? 30 : 33,
                    fontWeight: 800,
                    lineHeight: 1.1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {highlightPill}
                </span>
              ) : null}
            </div>
            {subtitle ? (
              <div
                style={{
                  fontSize: 17,
                  fontWeight: 500,
                  color: NEUTRALS.inkMuted,
                  lineHeight: 1.3,
                }}
              >
                {subtitle}
              </div>
            ) : null}
          </div>
        </div>

        {seriesTag ? (
          <div
            style={{
              flexShrink: 0,
              padding: '7px 14px',
              borderRadius: 10,
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${NEUTRALS.border}`,
              fontSize: 14,
              fontWeight: 700,
              color: NEUTRALS.inkMuted,
              letterSpacing: '0.02em',
              fontFamily: FONTS.mono,
            }}
          >
            {seriesTag}
          </div>
        ) : null}
      </div>
    </header>
  )
}

export interface SlideFooterProps {
  left: string
  right: string
}

export function SlideFooter({ left, right }: SlideFooterProps) {
  return (
    <footer
      style={{
        marginTop: 'auto',
        paddingTop: 14,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: 13.5,
        fontWeight: 600,
        color: NEUTRALS.inkSubtle,
        letterSpacing: '0.02em',
        fontVariantNumeric: 'tabular-nums',
        flexShrink: 0,
      }}
    >
      <span>{left}</span>
      <span style={{ fontFamily: FONTS.mono }}>{right}</span>
    </footer>
  )
}
