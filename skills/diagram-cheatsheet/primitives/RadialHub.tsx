import React from 'react'
import { NEUTRALS, TONES, type SemanticTone } from './tokens'

export interface RadialSegment {
  label: string[]
  tone: SemanticTone
}

export interface RadialDonutHubProps {
  centerLines: string[]
  segments: RadialSegment[]
  size?: number
  innerRadiusRatio?: number
  startAngle?: number
}

export function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  }
}

export function getRadialAnchor(
  cx: number,
  cy: number,
  radius: number,
  index: number,
  count: number,
  startAngle = 0,
) {
  const step = 360 / count
  return polarToCartesian(cx, cy, radius, startAngle + index * step + step / 2)
}

function sectorPath(
  cx: number,
  cy: number,
  rOuter: number,
  rInner: number,
  startDeg: number,
  endDeg: number,
) {
  const p1 = polarToCartesian(cx, cy, rOuter, startDeg)
  const p2 = polarToCartesian(cx, cy, rOuter, endDeg)
  const p3 = polarToCartesian(cx, cy, rInner, endDeg)
  const p4 = polarToCartesian(cx, cy, rInner, startDeg)
  const large = endDeg - startDeg > 180 ? 1 : 0
  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${rOuter} ${rOuter} 0 ${large} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${rInner} ${rInner} 0 ${large} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ')
}

export function RadialDonutHub({
  centerLines,
  segments,
  size = 330,
  innerRadiusRatio = 0.43,
  startAngle = 0,
}: RadialDonutHubProps) {
  const cx = size / 2
  const cy = size / 2
  const rOuter = size * 0.47
  const rInner = rOuter * innerRadiusRatio
  const step = 360 / segments.length
  const labelRadius = (rOuter + rInner) / 2

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ overflow: 'visible', flexShrink: 0 }}
    >
      <circle
        cx={cx}
        cy={cy + 3}
        r={rOuter + 2}
        fill="rgba(15, 23, 42, 0.08)"
      />
      <circle cx={cx} cy={cy} r={rOuter + 2} fill="#FFFFFF" />
      {segments.map((seg, idx) => {
        const start = startAngle + idx * step
        const end = startAngle + (idx + 1) * step
        const mid = start + step / 2
        const pos = polarToCartesian(cx, cy, labelRadius, mid)
        const fill = TONES[seg.tone].header
        const lineHeight = 18
        const startY = pos.y - ((seg.label.length - 1) * lineHeight) / 2

        return (
          <g key={idx}>
            <path
              d={sectorPath(cx, cy, rOuter, rInner, start, end)}
              fill={fill}
              stroke="#FFFFFF"
              strokeWidth={3}
            />
            {seg.label.map((line, lIdx) => (
              <text
                key={lIdx}
                x={pos.x}
                y={startY + lIdx * lineHeight}
                textAnchor="middle"
                dominantBaseline="central"
                fill="#FFFFFF"
                fontSize={15}
                fontWeight={700}
              >
                {line}
              </text>
            ))}
          </g>
        )
      })}
      <circle cx={cx} cy={cy} r={rInner} fill="#FFFFFF" />
      {centerLines.map((line, idx) => {
        const lh = 22
        const startY = cy - ((centerLines.length - 1) * lh) / 2
        return (
          <text
            key={idx}
            x={cx}
            y={startY + idx * lh}
            textAnchor="middle"
            dominantBaseline="central"
            fill={NEUTRALS.ink}
            fontSize={19}
            fontWeight={800}
          >
            {line}
          </text>
        )
      })}
    </svg>
  )
}
