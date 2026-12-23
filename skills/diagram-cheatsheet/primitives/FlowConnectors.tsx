import React from 'react'
import { ACCENTS, NEUTRALS } from './tokens'

export interface ArrowLineProps {
  direction?: 'right' | 'left' | 'down' | 'up'
  length?: number
  color?: string
  dashed?: boolean
  label?: string
  strokeWidth?: number
}

export function ArrowLine({
  direction = 'right',
  length = 64,
  color = ACCENTS.neutralFlow,
  dashed = true,
  label,
  strokeWidth = 2.2,
}: ArrowLineProps) {
  const isHoriz = direction === 'right' || direction === 'left'
  const w = isHoriz ? length : 16
  const h = isHoriz ? 16 : length
  const dash = dashed ? '6 4' : undefined

  const renderSvg = () => {
    if (direction === 'right') {
      return (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
          <line x1={2} y1={8} x2={w - 10} y2={8} stroke={color} strokeWidth={strokeWidth} strokeDasharray={dash} />
          <polygon points={`${w - 11},3 ${w - 1},8 ${w - 11},13`} fill={color} />
        </svg>
      )
    }
    if (direction === 'left') {
      return (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
          <line x1={10} y1={8} x2={w - 2} y2={8} stroke={color} strokeWidth={strokeWidth} strokeDasharray={dash} />
          <polygon points={`11,3 1,8 11,13`} fill={color} />
        </svg>
      )
    }
    if (direction === 'down') {
      return (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
          <line x1={8} y1={2} x2={8} y2={h - 10} stroke={color} strokeWidth={strokeWidth} strokeDasharray={dash} />
          <polygon points={`3,${h - 11} 8,${h - 1} 13,${h - 11}`} fill={color} />
        </svg>
      )
    }
    return (
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
        <line x1={8} y1={10} x2={8} y2={h - 2} stroke={color} strokeWidth={strokeWidth} strokeDasharray={dash} />
        <polygon points={`3,11 8,1 13,11`} fill={color} />
      </svg>
    )
  }

  return (
    <div
      style={{
        display: 'inline-flex',
        flexDirection: isHoriz ? 'column' : 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        flexShrink: 0,
      }}
    >
      {label ? (
        <span
          style={{
            fontSize: 13.5,
            fontWeight: 600,
            color: NEUTRALS.inkMuted,
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
      ) : null}
      {renderSvg()}
    </div>
  )
}

export interface BidirectionalFlowProps {
  forwardLabel: string
  returnLabel: string
  width?: number
}

export function BidirectionalFlow({
  forwardLabel,
  returnLabel,
  width = 160,
}: BidirectionalFlowProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6,
        flexShrink: 0,
      }}
    >
      <ArrowLine
        direction="right"
        length={width}
        color={ACCENTS.forwardFlow}
        label={forwardLabel}
        strokeWidth={2.4}
      />
      <ArrowLine
        direction="left"
        length={width}
        color={ACCENTS.returnFlow}
        label={returnLabel}
        strokeWidth={2.4}
      />
    </div>
  )
}
