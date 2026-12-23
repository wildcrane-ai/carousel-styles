import React from 'react'
import { TOKENS, type HighlightTone, type StageBackdropVariant } from './tokens'

/* -------------------------------------------------------------------------- */
/* 1. PhotoStage — Full-bleed candid documentary photography                  */
/* -------------------------------------------------------------------------- */

export interface PhotoStageProps {
  src: string
  alt?: string
  objectPosition?: string
  /** Optional subtle shade along bottom edge for bright photography. */
  subtleBottomShade?: boolean
}

export function PhotoStage({
  src,
  alt = '',
  objectPosition = 'center center',
  subtleBottomShade = false,
}: PhotoStageProps) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', backgroundColor: '#111111' }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          display: 'block',
        }}
      />
      {subtleBottomShade ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: TOKENS.gradients.bottomFade,
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. PhotoComparisonStage — Side-by-side documentary before/after photos     */
/* -------------------------------------------------------------------------- */

export interface PhotoComparisonPanel {
  src: string
  alt?: string
  label: string
  objectPosition?: string
  tone?: HighlightTone | 'neutral'
}

export interface PhotoComparisonStageProps {
  left: PhotoComparisonPanel
  right: PhotoComparisonPanel
}

export function PhotoComparisonStage({ left, right }: PhotoComparisonStageProps) {
  const renderBadge = (label: string, tone: HighlightTone | 'neutral' = 'neutral') => {
    const accent =
      tone === 'green'
        ? TOKENS.colors.positive
        : tone === 'red'
          ? TOKENS.colors.friction
          : TOKENS.colors.inkPrimary
    return (
      <div
        style={{
          position: 'absolute',
          top: '22px',
          left: '22px',
          padding: '8px 16px',
          backgroundColor: 'rgba(0, 0, 0, 0.82)',
          color: accent,
          fontFamily: TOKENS.fonts.body,
          fontSize: '18px',
          fontWeight: 700,
          letterSpacing: '0.04em',
          borderRadius: '6px',
        }}
      >
        {label}
      </div>
    )
  }

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3px',
        backgroundColor: '#000000',
      }}
    >
      {[left, right].map((panel, idx) => (
        <div
          key={idx}
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            backgroundColor: '#111111',
          }}
        >
          <img
            src={panel.src}
            alt={panel.alt ?? ''}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: panel.objectPosition ?? 'center center',
              display: 'block',
            }}
          />
          {renderBadge(panel.label, panel.tone)}
        </div>
      ))}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. StudioStage — Domain-agnostic backdrop canvas for structured visuals    */
/* -------------------------------------------------------------------------- */

export interface StudioStageProps {
  variant?: StageBackdropVariant
  padding?: string
  align?: 'center' | 'stretch'
  children: React.ReactNode
}

const BACKDROP_MAP: Record<StageBackdropVariant, string> = {
  neutral: TOKENS.gradients.neutral,
  skySlate: TOKENS.gradients.skySlate,
  tealSlate: TOKENS.gradients.tealSlate,
  stoneSlate: TOKENS.gradients.stoneSlate,
  paper: TOKENS.colors.stagePaper,
  dark: TOKENS.colors.stageDarkBg,
}

export function StudioStage({
  variant = 'neutral',
  padding = `${TOKENS.spacing.stagePadY}px ${TOKENS.spacing.stagePadX}px`,
  align = 'center',
  children,
}: StudioStageProps) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: BACKDROP_MAP[variant],
        padding,
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: align,
        justifyContent: 'center',
        overflow: 'hidden',
        color: variant === 'dark' ? TOKENS.colors.inkPrimary : TOKENS.colors.stageDarkInk,
      }}
    >
      {children}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 4. FramedCard — Utilitarian ('raw') or elevated ('polished') artifact card */
/* -------------------------------------------------------------------------- */

export interface FramedCardProps {
  tone?: 'raw' | 'polished'
  width?: string
  height?: string
  padding?: string
  backgroundColor?: string
  children: React.ReactNode
}

export function FramedCard({
  tone = 'polished',
  width = '100%',
  height = '100%',
  padding = '0px',
  backgroundColor = tone === 'raw' ? '#F8F8F8' : '#FFFFFF',
  children,
}: FramedCardProps) {
  const isRaw = tone === 'raw'

  return (
    <div
      style={{
        width,
        height,
        padding,
        boxSizing: 'border-box',
        backgroundColor,
        borderRadius: `${isRaw ? TOKENS.radii.rawCard : TOKENS.radii.polishedCard}px`,
        border: isRaw ? '2px solid #1E1E1E' : '1px solid rgba(255, 255, 255, 0.30)',
        boxShadow: isRaw ? TOKENS.shadows.rawCard : TOKENS.shadows.polishedCard,
        overflow: 'hidden',
        color: TOKENS.colors.stageDarkInk,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {children}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 5. OpticalMacroLens — Scanlines + peripheral vignette depth-of-field lens  */
/* -------------------------------------------------------------------------- */

export interface OpticalMacroLensProps {
  children: React.ReactNode
  /** Focal center of sharpness (default '46% 50%'). */
  focusOrigin?: string
  /** Optional subtle scanline texture (default true). */
  scanlines?: boolean
}

export function OpticalMacroLens({
  children,
  focusOrigin = '46% 50%',
  scanlines = true,
}: OpticalMacroLensProps) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#D8DCE2',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transform: 'scale(1.015)',
          filter: 'contrast(0.95) saturate(0.88)',
        }}
      >
        {children}
      </div>

      {scanlines ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(20,24,30,0.055) 0px, rgba(20,24,30,0.055) 1px, rgba(255,255,255,0.025) 1px, rgba(255,255,255,0.025) 3.5px)',
            pointerEvents: 'none',
          }}
        />
      ) : null}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 66% 60% at ${focusOrigin}, rgba(0,0,0,0) 36%, rgba(16,18,22,0.28) 74%, rgba(0,0,0,0.66) 100%)`,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          boxShadow: 'inset 0 0 64px 18px rgba(10, 12, 16, 0.40)',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 6. InkAnnotation — Hand-drawn curved brush arrow + bold editorial callout  */
/* -------------------------------------------------------------------------- */

export interface InkAnnotationProps {
  lines: string[]
  direction?: 'left' | 'right' | 'down-left' | 'up-left'
  ink?: 'dark' | 'light'
  fontSize?: number
  align?: 'center' | 'left' | 'right'
}

export function InkAnnotation({
  lines,
  direction = 'left',
  ink = 'dark',
  fontSize = 42,
  align = 'center',
}: InkAnnotationProps) {
  const stroke = ink === 'dark' ? TOKENS.colors.stageDarkInk : TOKENS.colors.inkPrimary

  const arrowTransform: Record<NonNullable<InkAnnotationProps['direction']>, string> = {
    left: 'none',
    right: 'scaleX(-1)',
    'down-left': 'rotate(-34deg)',
    'up-left': 'rotate(24deg)',
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
        gap: '10px',
      }}
    >
      <svg
        width="172"
        height="102"
        viewBox="0 0 196 116"
        fill="none"
        style={{
          transform: arrowTransform[direction],
          display: 'block',
          overflow: 'visible',
        }}
      >
        <path
          d="M156 104 C 148 56, 108 32, 30 38"
          stroke={stroke}
          strokeWidth="10.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M52 14 C 40 24, 30 33, 20 39 C 34 46, 46 53, 60 58"
          stroke={stroke}
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>

      <div
        style={{
          fontFamily: TOKENS.fonts.body,
          fontSize: `${fontSize}px`,
          fontWeight: 800,
          lineHeight: 1.18,
          letterSpacing: '-0.025em',
          color: stroke,
          textAlign: align,
        }}
      >
        {lines.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 7. DocumentaryDataBar — Restrained horizontal breakdown / scale bars       */
/* -------------------------------------------------------------------------- */

export interface DataBarItem {
  label: string
  valueLabel: string
  /** Percentage 0–100 governing visual bar length. */
  percent: number
  note?: string
  emphasis?: HighlightTone | 'neutral'
}

export interface DocumentaryDataBarProps {
  kicker?: string
  title: string
  items: DataBarItem[]
  footnote?: string
}

export function DocumentaryDataBar({
  kicker,
  title,
  items,
  footnote,
}: DocumentaryDataBarProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: '30px 34px',
        boxSizing: 'border-box',
        fontFamily: TOKENS.fonts.body,
        color: TOKENS.colors.stageDarkInk,
      }}
    >
      <div>
        {kicker ? (
          <div
            style={{
              fontSize: '15px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: TOKENS.colors.stageMutedInk,
              marginBottom: '6px',
            }}
          >
            {kicker}
          </div>
        ) : null}
        <h2
          style={{
            margin: 0,
            fontSize: '28px',
            fontWeight: 800,
            lineHeight: 1.22,
            letterSpacing: '-0.02em',
            color: TOKENS.colors.stageDarkInk,
          }}
        >
          {title}
        </h2>
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '24px',
          marginTop: '18px',
        }}
      >
        {items.map((item) => {
          const barColor =
            item.emphasis === 'red'
              ? TOKENS.colors.friction
              : item.emphasis === 'green'
                ? TOKENS.colors.positive
                : '#1F242D'
          const valueColor =
            item.emphasis === 'red'
              ? TOKENS.colors.frictionDark
              : item.emphasis === 'green'
                ? TOKENS.colors.positiveDark
                : TOKENS.colors.stageDarkInk

          return (
            <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: '12px',
                }}
              >
                <span style={{ fontSize: '20px', fontWeight: 700, color: TOKENS.colors.stageDarkInk }}>
                  {item.label}
                  {item.note ? (
                    <span
                      style={{
                        fontSize: '15px',
                        fontWeight: 500,
                        color: TOKENS.colors.stageMutedInk,
                        marginLeft: '10px',
                      }}
                    >
                      {item.note}
                    </span>
                  ) : null}
                </span>
                <span
                  style={{
                    fontSize: '22px',
                    fontWeight: 800,
                    color: valueColor,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.valueLabel}
                </span>
              </div>

              <div
                style={{
                  width: '100%',
                  height: '18px',
                  backgroundColor: '#E5E7EB',
                  borderRadius: '4px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${Math.max(4, Math.min(100, item.percent))}%`,
                    height: '100%',
                    backgroundColor: barColor,
                    borderRadius: '4px',
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {footnote ? (
        <div
          style={{
            marginTop: '18px',
            paddingTop: '12px',
            borderTop: `1px solid ${TOKENS.colors.stageHairline}`,
            fontSize: '15px',
            fontWeight: 500,
            color: TOKENS.colors.stageMutedInk,
          }}
        >
          {footnote}
        </div>
      ) : null}
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 8. DocumentaryTimeline — Clean chronological milestone strip               */
/* -------------------------------------------------------------------------- */

export interface TimelineStep {
  period: string
  title: string
  detail: string
  metric?: string
  active?: boolean
}

export interface DocumentaryTimelineProps {
  kicker?: string
  title: string
  steps: TimelineStep[]
  accentTone?: HighlightTone
}

export function DocumentaryTimeline({
  kicker,
  title,
  steps,
  accentTone = 'green',
}: DocumentaryTimelineProps) {
  const accent = accentTone === 'green' ? TOKENS.colors.positive : TOKENS.colors.friction
  const accentText = accentTone === 'green' ? TOKENS.colors.positiveDark : TOKENS.colors.frictionDark

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: '32px 38px',
        boxSizing: 'border-box',
        fontFamily: TOKENS.fonts.body,
        color: TOKENS.colors.stageDarkInk,
      }}
    >
      <div>
        {kicker ? (
          <div
            style={{
              fontSize: '15px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: TOKENS.colors.stageMutedInk,
              marginBottom: '6px',
            }}
          >
            {kicker}
          </div>
        ) : null}
        <h2
          style={{
            margin: 0,
            fontSize: '30px',
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </h2>
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '14px',
          marginTop: '24px',
        }}
      >
        {steps.map((step, idx) => (
          <div
            key={step.period}
            style={{
              display: 'grid',
              gridTemplateColumns: '132px 24px 1fr auto',
              alignItems: 'center',
              gap: '14px',
              padding: '15px 18px',
              borderRadius: '12px',
              backgroundColor: step.active ? '#F2FBF7' : '#F8F9FA',
              border: step.active ? `1.5px solid ${accent}` : '1px solid #E5E7EB',
            }}
          >
            <div
              style={{
                fontSize: '16px',
                fontWeight: 800,
                color: step.active ? accentText : TOKENS.colors.stageMutedInk,
                paddingTop: '2px',
              }}
            >
              {step.period}
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                paddingTop: '6px',
              }}
            >
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: step.active ? accent : '#1F242D',
                }}
              />
              {idx < steps.length - 1 ? (
                <div
                  style={{
                    width: '2px',
                    height: '28px',
                    backgroundColor: '#D1D5DB',
                    marginTop: '6px',
                  }}
                />
              ) : null}
            </div>

            <div>
              <div style={{ fontSize: '21px', fontWeight: 800, lineHeight: 1.25 }}>{step.title}</div>
              <div
                style={{
                  fontSize: '16px',
                  fontWeight: 500,
                  color: TOKENS.colors.stageMutedInk,
                  marginTop: '4px',
                  lineHeight: 1.38,
                }}
              >
                {step.detail}
              </div>
            </div>

            {step.metric ? (
              <div
                style={{
                  fontSize: '19px',
                  fontWeight: 800,
                  color: step.active ? accentText : TOKENS.colors.stageDarkInk,
                  whiteSpace: 'nowrap',
                  paddingTop: '2px',
                }}
              >
                {step.metric}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 9. SplitComparisonCard — Structured two-column editorial contrast          */
/* -------------------------------------------------------------------------- */

export interface ComparisonColumn {
  heading: string
  subtitle?: string
  rows: { label: string; value: string }[]
  tone?: HighlightTone | 'neutral'
}

export interface SplitComparisonCardProps {
  title?: string
  left: ComparisonColumn
  right: ComparisonColumn
}

export function SplitComparisonCard({ title, left, right }: SplitComparisonCardProps) {
  const renderCol = (col: ComparisonColumn, idx: number) => {
    const barColor =
      col.tone === 'red'
        ? TOKENS.colors.friction
        : col.tone === 'green'
          ? TOKENS.colors.positive
          : '#1F242D'
    const accentText =
      col.tone === 'red'
        ? TOKENS.colors.frictionDark
        : col.tone === 'green'
          ? TOKENS.colors.positiveDark
          : TOKENS.colors.stageDarkInk

    return (
      <div
        key={idx}
        style={{
          flex: 1,
          backgroundColor: '#FFFFFF',
          borderRadius: '14px',
          border: '1px solid #DDE1E7',
          boxShadow: '0 12px 28px rgba(0,0,0,0.08)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ height: '6px', backgroundColor: barColor }} />
        <div style={{ padding: '24px 26px', display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ fontSize: '26px', fontWeight: 800, color: accentText, lineHeight: 1.2 }}>
            {col.heading}
          </div>
          {col.subtitle ? (
            <div
              style={{
                fontSize: '16px',
                fontWeight: 500,
                color: TOKENS.colors.stageMutedInk,
                marginTop: '6px',
              }}
            >
              {col.subtitle}
            </div>
          ) : null}

          <div
            style={{
              marginTop: '24px',
              paddingTop: '18px',
              borderTop: '1px solid #E5E7EB',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '14px',
              flex: 1,
            }}
          >
            {col.rows.map((row, rowIdx) => (
              <div
                key={row.label}
                style={{
                  paddingBottom: rowIdx < col.rows.length - 1 ? '14px' : '0px',
                  borderBottom: rowIdx < col.rows.length - 1 ? '1px solid #ECEEF2' : 'none',
                }}
              >
                <div
                  style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: TOKENS.colors.stageMutedInk,
                    marginBottom: '4px',
                  }}
                >
                  {row.label}
                </div>
                <div
                  style={{
                    fontSize: '21px',
                    fontWeight: 700,
                    color: TOKENS.colors.stageDarkInk,
                    lineHeight: 1.3,
                  }}
                >
                  {row.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
        fontFamily: TOKENS.fonts.body,
      }}
    >
      {title ? (
        <div
          style={{
            fontSize: '28px',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: TOKENS.colors.stageDarkInk,
          }}
        >
          {title}
        </div>
      ) : null}
      <div style={{ display: 'flex', gap: '22px', flex: 1, minHeight: 0 }}>
        {renderCol(left, 0)}
        {renderCol(right, 1)}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 10. QuoteStage — Quiet high-contrast typographic / stat breather           */
/* -------------------------------------------------------------------------- */

export interface QuoteStageProps {
  eyebrow?: string
  statement: React.ReactNode
  attribution?: string
  theme?: 'dark' | 'paper'
}

export function QuoteStage({
  eyebrow,
  statement,
  attribution,
  theme = 'dark',
}: QuoteStageProps) {
  const isDark = theme === 'dark'

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: isDark ? TOKENS.colors.stageDarkBg : TOKENS.colors.stagePaper,
        color: isDark ? TOKENS.colors.inkPrimary : TOKENS.colors.stageDarkInk,
        padding: '54px 72px',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: '24px',
      }}
    >
      {eyebrow ? (
        <div
          style={{
            fontFamily: TOKENS.fonts.body,
            fontSize: '18px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            color: isDark ? TOKENS.colors.inkMuted : TOKENS.colors.stageMutedInk,
          }}
        >
          {eyebrow}
        </div>
      ) : null}

      <div
        style={{
          fontFamily: TOKENS.fonts.display,
          fontSize: '64px',
          fontWeight: 900,
          lineHeight: 1.18,
          letterSpacing: '-0.02em',
        }}
      >
        {statement}
      </div>

      {attribution ? (
        <div
          style={{
            fontFamily: TOKENS.fonts.body,
            fontSize: '20px',
            fontWeight: 500,
            color: isDark ? TOKENS.colors.inkMuted : TOKENS.colors.stageMutedInk,
            paddingTop: '8px',
          }}
        >
          {attribution}
        </div>
      ) : null}
    </div>
  )
}
