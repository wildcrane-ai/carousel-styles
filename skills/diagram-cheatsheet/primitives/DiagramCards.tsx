import React from 'react'
import { FONTS, LAYOUT, NEUTRALS, TONES, type SemanticTone } from './tokens'

export interface ColorHeaderPanelProps {
  tone: SemanticTone
  title: string
  badge?: string
  children: React.ReactNode
  style?: React.CSSProperties
}

export function ColorHeaderPanel({
  tone,
  title,
  badge,
  children,
  style,
}: ColorHeaderPanelProps) {
  const c = TONES[tone]
  return (
    <div
      style={{
        borderRadius: LAYOUT.radiusPanel,
        border: `1.8px solid ${c.border}`,
        backgroundColor: c.tint,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      <div
        style={{
          backgroundColor: c.header,
          color: '#FFFFFF',
          padding: '11px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: '-0.015em',
            lineHeight: 1.2,
          }}
        >
          {title}
        </span>
        {badge ? (
          <span
            style={{
              fontSize: 13,
              fontWeight: 700,
              fontFamily: FONTS.mono,
              padding: '2px 9px',
              borderRadius: 999,
              backgroundColor: 'rgba(255,255,255,0.22)',
              color: '#FFFFFF',
            }}
          >
            {badge}
          </span>
        ) : null}
      </div>
      <div
        style={{
          padding: '16px 16px 14px',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {children}
      </div>
    </div>
  )
}

export interface DashedModuleCardProps {
  tone: SemanticTone
  title: string
  tabAlign?: 'left' | 'center'
  children: React.ReactNode
  style?: React.CSSProperties
}

export function DashedModuleCard({
  tone,
  title,
  tabAlign = 'center',
  children,
  style,
}: DashedModuleCardProps) {
  const c = TONES[tone]
  return (
    <div
      style={{
        position: 'relative',
        paddingTop: 20,
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: tabAlign === 'center' ? '50%' : 18,
          transform: tabAlign === 'center' ? 'translateX(-50%)' : undefined,
          backgroundColor: c.header,
          color: '#FFFFFF',
          border: `2px solid ${NEUTRALS.ink}`,
          borderRadius: 10,
          padding: '6px 18px',
          fontSize: 18,
          fontWeight: 700,
          whiteSpace: 'nowrap',
          zIndex: 2,
          letterSpacing: '-0.01em',
        }}
      >
        {title}
      </div>
      <div
        style={{
          flex: 1,
          borderRadius: 16,
          border: `2.2px dashed ${c.border}`,
          backgroundColor: '#FFFFFF',
          padding: '30px 16px 14px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </div>
  )
}

export interface NotchedSectionBoxProps {
  index: string | number
  title: string
  children: React.ReactNode
  style?: React.CSSProperties
}

export function NotchedSectionBox({
  index,
  title,
  children,
  style,
}: NotchedSectionBoxProps) {
  return (
    <div
      style={{
        position: 'relative',
        paddingTop: 15,
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: NEUTRALS.canvasPure,
          padding: '0 14px',
          fontSize: 22,
          fontWeight: 800,
          color: NEUTRALS.ink,
          letterSpacing: '-0.02em',
          whiteSpace: 'nowrap',
          zIndex: 2,
        }}
      >
        {index}. {title}
      </div>
      <div
        style={{
          flex: 1,
          borderRadius: 16,
          border: `2.6px solid ${NEUTRALS.ink}`,
          backgroundColor: NEUTRALS.canvasPure,
          padding: '26px 18px 16px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {children}
      </div>
    </div>
  )
}

export interface NumberedMatrixCardProps {
  index: number
  title: string
  children: React.ReactNode
  borderColor?: string
  style?: React.CSSProperties
}

export function NumberedMatrixCard({
  index,
  title,
  children,
  borderColor = NEUTRALS.matrixBlue,
  style,
}: NumberedMatrixCardProps) {
  return (
    <div
      style={{
        position: 'relative',
        paddingTop: 18,
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 40,
          height: 40,
          borderRadius: 999,
          backgroundColor: '#FFFFFF',
          border: `2.5px solid ${borderColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 19,
          fontWeight: 800,
          color: NEUTRALS.ink,
          fontVariantNumeric: 'tabular-nums',
          zIndex: 2,
          boxShadow: '0 3px 8px rgba(15, 23, 42, 0.06)',
        }}
      >
        {index}
      </div>
      <div
        style={{
          flex: 1,
          borderRadius: 22,
          border: `2.6px solid ${borderColor}`,
          backgroundColor: '#FFFFFF',
          padding: '28px 14px 14px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div
          style={{
            fontSize: 18.5,
            fontWeight: 800,
            color: NEUTRALS.ink,
            textAlign: 'center',
            lineHeight: 1.2,
            letterSpacing: '-0.015em',
          }}
        >
          {title}
        </div>
        <div style={{ width: '100%', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {children}
        </div>
      </div>
    </div>
  )
}

export interface ConceptPillProps {
  tone: SemanticTone
  label: string
  solid?: boolean
  size?: 'sm' | 'md'
  style?: React.CSSProperties
}

export function ConceptPill({
  tone,
  label,
  solid = false,
  size = 'md',
  style,
}: ConceptPillProps) {
  const c = TONES[tone]
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: size === 'sm' ? '4px 11px' : '6px 14px',
        borderRadius: LAYOUT.radiusPill,
        backgroundColor: solid ? c.header : c.chipBg,
        border: solid ? 'none' : `1.5px solid ${c.border}`,
        color: solid ? '#FFFFFF' : c.ink,
        fontSize: size === 'sm' ? 14 : 15.5,
        fontWeight: 700,
        lineHeight: 1.2,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {label}
    </span>
  )
}

export interface StepCircleProps {
  n: number | string
  tone?: SemanticTone
  size?: number
  style?: React.CSSProperties
}

export function StepCircle({ n, tone = 'emerald', size = 28, style }: StepCircleProps) {
  const c = TONES[tone]
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        backgroundColor: c.header,
        color: '#FFFFFF',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: Math.round(size * 0.54),
        fontWeight: 800,
        fontVariantNumeric: 'tabular-nums',
        flexShrink: 0,
        ...style,
      }}
    >
      {n}
    </span>
  )
}

export interface DashedNodeBoxProps {
  children: React.ReactNode
  borderColor?: string
  bg?: string
  style?: React.CSSProperties
}

export function DashedNodeBox({
  children,
  borderColor = '#64748B',
  bg = '#FFFFFF',
  style,
}: DashedNodeBoxProps) {
  return (
    <div
      style={{
        borderRadius: LAYOUT.radiusBox,
        border: `1.6px dashed ${borderColor}`,
        backgroundColor: bg,
        padding: '10px 14px',
        ...style,
      }}
    >
      {children}
    </div>
  )
}
