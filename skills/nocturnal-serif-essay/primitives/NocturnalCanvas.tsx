import React from 'react'
import './fonts.css'
import { CANVAS_4_5, COLORS, FONTS, SPACE, type CanvasSize } from './tokens'

export interface NocturnalCanvasProps {
  canvas?: CanvasSize
  align?: 'center' | 'top' | 'between'
  paddingY?: number
  children: React.ReactNode
}

export function NocturnalCanvas({
  canvas = CANVAS_4_5,
  align = 'center',
  paddingY,
  children,
}: NocturnalCanvasProps) {
  const isTall = canvas.height > 1380
  const padY = paddingY ?? (isTall ? SPACE.marginYTall : SPACE.marginY)

  const justifyContent =
    align === 'top' ? 'flex-start' : align === 'between' ? 'space-between' : 'center'

  return (
    <div
      style={{
        width: canvas.width,
        height: canvas.height,
        backgroundColor: COLORS.bgCanvas,
        color: COLORS.inkPrimary,
        fontFamily: FONTS.serif,
        fontVariantNumeric: 'lining-nums proportional-nums',
        boxSizing: 'border-box',
        padding: `${padY}px ${SPACE.marginX}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent,
        overflow: 'hidden',
        position: 'relative',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        textRendering: 'optimizeLegibility',
      }}
    >
      {children}
    </div>
  )
}
