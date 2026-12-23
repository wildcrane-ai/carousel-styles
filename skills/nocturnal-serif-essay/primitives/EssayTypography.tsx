import React from 'react'
import { COLORS, SPACE, TYPE } from './tokens'

export function DisplayTitle({
  children,
  size = TYPE.display.size,
  marginBottom = 30,
}: {
  children: React.ReactNode
  size?: number
  marginBottom?: number
}) {
  return (
    <h1
      style={{
        margin: 0,
        marginBottom,
        fontSize: size,
        fontWeight: TYPE.display.weight,
        lineHeight: TYPE.display.lineHeight,
        letterSpacing: TYPE.display.tracking,
        color: COLORS.inkPrimary,
      }}
    >
      {children}
    </h1>
  )
}

export function CoverSubtitle({
  children,
  size = TYPE.coverSubtitle.size,
}: {
  children: React.ReactNode
  size?: number
}) {
  return (
    <p
      style={{
        margin: 0,
        fontSize: size,
        fontWeight: TYPE.coverSubtitle.weight,
        lineHeight: TYPE.coverSubtitle.lineHeight,
        letterSpacing: TYPE.coverSubtitle.tracking,
        color: COLORS.inkPrimary,
      }}
    >
      {children}
    </p>
  )
}

export function LeadHeading({
  children,
  size = TYPE.lead.size,
  marginBottom = SPACE.headingGap,
  maxWidth,
}: {
  children: React.ReactNode
  size?: number
  marginBottom?: number
  maxWidth?: number | string
}) {
  return (
    <h2
      style={{
        margin: 0,
        marginBottom,
        maxWidth,
        fontSize: size,
        fontWeight: TYPE.lead.weight,
        lineHeight: TYPE.lead.lineHeight,
        letterSpacing: TYPE.lead.tracking,
        color: COLORS.inkPrimary,
      }}
    >
      {children}
    </h2>
  )
}

export function EssayParagraph({
  children,
  bold = false,
  secondary = false,
  compact = false,
  marginBottom = SPACE.paragraphGap,
}: {
  children: React.ReactNode
  bold?: boolean
  secondary?: boolean
  compact?: boolean
  marginBottom?: number
}) {
  const scale = compact ? TYPE.compact : TYPE.body
  return (
    <p
      style={{
        margin: 0,
        marginBottom,
        fontSize: scale.size,
        fontWeight: bold ? 600 : scale.weight,
        lineHeight: scale.lineHeight,
        letterSpacing: scale.tracking,
        color: bold ? COLORS.inkBright : secondary ? COLORS.inkSecondary : COLORS.inkPrimary,
      }}
    >
      {children}
    </p>
  )
}

export function LeadInItem({
  lead,
  body,
  compact = false,
  marginBottom,
}: {
  lead: string
  body: string
  compact?: boolean
  marginBottom?: number
}) {
  const scale = compact ? TYPE.compact : TYPE.body
  return (
    <p
      style={{
        margin: 0,
        marginBottom: marginBottom ?? (compact ? SPACE.compactGap : SPACE.paragraphGap - 4),
        fontSize: scale.size,
        fontWeight: scale.weight,
        lineHeight: scale.lineHeight,
        letterSpacing: scale.tracking,
        color: COLORS.inkPrimary,
      }}
    >
      <strong style={{ fontWeight: 600, color: COLORS.inkBright }}>{lead}</strong> {body}
    </p>
  )
}

export function NumberedStepList({
  items,
  marginBottom = SPACE.paragraphGap + 4,
}: {
  items: string[]
  marginBottom?: number
}) {
  return (
    <ol
      style={{
        margin: 0,
        marginBottom,
        padding: 0,
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
      }}
    >
      {items.map((item, idx) => (
        <li
          key={idx}
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            fontSize: TYPE.body.size,
            lineHeight: TYPE.body.lineHeight,
            letterSpacing: TYPE.body.tracking,
            color: COLORS.inkPrimary,
          }}
        >
          <span
            style={{
              width: 52,
              flexShrink: 0,
              color: COLORS.inkPrimary,
            }}
          >
            {idx + 1}.
          </span>
          <span style={{ flex: 1 }}>{item}</span>
        </li>
      ))}
    </ol>
  )
}

export function ItalicQuote({
  children,
  size = TYPE.quote.size,
  marginBottom = 56,
}: {
  children: React.ReactNode
  size?: number
  marginBottom?: number
}) {
  return (
    <blockquote
      style={{
        margin: 0,
        marginBottom,
        fontSize: size,
        fontStyle: 'italic',
        fontWeight: TYPE.quote.weight,
        lineHeight: TYPE.quote.lineHeight,
        letterSpacing: TYPE.quote.tracking,
        color: COLORS.inkPrimary,
      }}
    >
      {children}
    </blockquote>
  )
}

export function AphorismBlock({
  children,
  size = TYPE.aphorism.size,
}: {
  children: React.ReactNode
  size?: number
}) {
  return (
    <p
      style={{
        margin: 0,
        fontSize: size,
        fontWeight: TYPE.aphorism.weight,
        lineHeight: TYPE.aphorism.lineHeight,
        letterSpacing: TYPE.aphorism.tracking,
        color: COLORS.inkPrimary,
      }}
    >
      {children}
    </p>
  )
}

export function ClosingReflection({
  children,
  marginTop = 18,
}: {
  children: React.ReactNode
  marginTop?: number
}) {
  return (
    <p
      style={{
        margin: 0,
        marginTop,
        fontSize: TYPE.closing.size,
        fontWeight: TYPE.closing.weight,
        lineHeight: TYPE.closing.lineHeight,
        letterSpacing: TYPE.closing.tracking,
        color: COLORS.inkPrimary,
      }}
    >
      {children}
    </p>
  )
}

export function AttributionLine({ children }: { children: React.ReactNode }) {
  return (
    <p
      style={{
        margin: 0,
        fontSize: TYPE.caption.size,
        fontWeight: TYPE.caption.weight,
        lineHeight: TYPE.caption.lineHeight,
        letterSpacing: TYPE.caption.tracking,
        color: COLORS.inkSecondary,
      }}
    >
      {children}
    </p>
  )
}
