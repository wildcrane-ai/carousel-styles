import React from 'react'
import { TOKENS } from './tokens'

export interface CanvasProps {
  width?: number
  height?: number
  children: React.ReactNode
}

export function Canvas({
  width = TOKENS.canvas.width,
  height = TOKENS.canvas.height,
  children,
}: CanvasProps) {
  return (
    <div
      style={{
        position: 'relative',
        width: `${width}px`,
        height: `${height}px`,
        overflow: 'hidden',
        backgroundColor: TOKENS.colors.canvas,
        color: TOKENS.colors.inkPrimary,
        fontFamily: TOKENS.fonts.body,
        boxSizing: 'border-box',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        userSelect: 'none',
      }}
    >
      {children}
    </div>
  )
}
