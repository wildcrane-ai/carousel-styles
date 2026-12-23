import React from 'react'
import { COLORS, SPACE, TYPE } from './tokens'

export function HeroPlateFrame({
  src,
  alt,
  height = 616,
  polarity = 'light',
  marginBottom = 64,
}: {
  src: string
  alt: string
  height?: number
  polarity?: 'light' | 'dark'
  marginBottom?: number
}) {
  return (
    <div
      style={{
        width: '100%',
        height,
        padding: SPACE.plateMattePad,
        border: `1px solid ${COLORS.borderHairline}`,
        backgroundColor: COLORS.bgMatte,
        boxSizing: 'border-box',
        marginBottom,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: polarity === 'light' ? COLORS.platePaper : COLORS.plateDark,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>
    </div>
  )
}

export function CornerSpecimenHeader({
  title,
  src,
  alt,
  plateSize = 230,
  polarity = 'dark',
  marginBottom = 48,
}: {
  title: React.ReactNode
  src: string
  alt: string
  plateSize?: number
  polarity?: 'light' | 'dark'
  marginBottom?: number
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: 40,
        marginBottom,
      }}
    >
      <h2
        style={{
          margin: 0,
          paddingTop: 6,
          flex: 1,
          fontSize: TYPE.lead.size,
          fontWeight: TYPE.lead.weight,
          lineHeight: TYPE.lead.lineHeight,
          letterSpacing: TYPE.lead.tracking,
          color: COLORS.inkPrimary,
        }}
      >
        {title}
      </h2>
      <div
        style={{
          width: plateSize,
          height: plateSize,
          flexShrink: 0,
          border: `1px solid ${COLORS.borderSpecimen}`,
          backgroundColor: polarity === 'light' ? COLORS.platePaper : COLORS.plateDark,
          overflow: 'hidden',
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>
    </div>
  )
}

export function PortraitSpecimenRow({
  src,
  alt,
  title,
  titleSize = TYPE.specimenTitle.size,
  italicMeta,
  subtitle,
  polarity = 'dark',
  marginBottom = 60,
}: {
  src: string
  alt: string
  title: React.ReactNode
  titleSize?: number
  italicMeta: string
  subtitle: string
  polarity?: 'light' | 'dark'
  marginBottom?: number
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 48,
        marginBottom,
      }}
    >
      <div
        style={{
          width: 330,
          height: 496,
          flexShrink: 0,
          border: `1px solid ${COLORS.borderSpecimen}`,
          backgroundColor: polarity === 'light' ? COLORS.platePaper : COLORS.plateDark,
          overflow: 'hidden',
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </div>
      <div
        style={{
          flex: 1,
          paddingBottom: 6,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <h2
          style={{
            margin: 0,
            marginBottom: 18,
            fontSize: titleSize,
            fontWeight: TYPE.specimenTitle.weight,
            lineHeight: TYPE.specimenTitle.lineHeight,
            letterSpacing: TYPE.specimenTitle.tracking,
            color: COLORS.inkPrimary,
          }}
        >
          {title}
        </h2>
        <p
          style={{
            margin: 0,
            marginBottom: 16,
            fontSize: TYPE.metaItalic.size,
            fontStyle: 'italic',
            lineHeight: TYPE.metaItalic.lineHeight,
            color: COLORS.inkPrimary,
          }}
        >
          {italicMeta}
        </p>
        <p
          style={{
            margin: 0,
            fontSize: TYPE.caption.size,
            lineHeight: TYPE.caption.lineHeight,
            color: COLORS.inkSecondary,
          }}
        >
          {subtitle}
        </p>
      </div>
    </div>
  )
}
