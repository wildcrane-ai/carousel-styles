import React from 'react';
import { COLORS, LAYOUT, MOTION } from './tokens';

export const isVideoPath = (src?: string) => Boolean(src && /\.(mp4|webm|mov)(\?.*)?$/i.test(src));

export interface MediaPlateProps {
  src?: string;
  alt?: string;
  /** Optional absolute coordinates; omit both x and y to lay out naturally inside flex/grid containers. */
  x?: number;
  y?: number;
  width?: number | string;
  height?: number | string;
  aspectRatio?: string;
  /** Sharp 0px by default for editorial photography; pass non-zero radius only when framing UI captures. */
  radius?: number;
  /** Enables the 8 s seamless sinusoidal Ken Burns drift loop on still photographs. */
  drift?: boolean;
  driftSeconds?: number;
  objectPosition?: string;
  placeholderLabel?: string;
  lightTheme?: boolean;
  shadow?: string;
  style?: React.CSSProperties;
}

export function MediaPlate({
  src,
  alt = '',
  x,
  y,
  width = '100%',
  height,
  aspectRatio,
  radius = 0,
  drift = false,
  driftSeconds = MOTION.driftLoopSeconds,
  objectPosition = 'center center',
  placeholderLabel = 'Photo or seamless looping video',
  lightTheme = false,
  shadow,
  style,
}: MediaPlateProps) {
  const video = isVideoPath(src);
  const absolute = x !== undefined || y !== undefined;

  return (
    <div
      data-mono-media={video ? 'video' : drift ? 'drift' : 'still'}
      style={{
        position: absolute ? 'absolute' : 'relative',
        left: x,
        top: y,
        width,
        height,
        aspectRatio,
        overflow: 'hidden',
        borderRadius: radius,
        boxShadow: shadow,
        background: lightTheme ? COLORS.placeholderLight : COLORS.placeholderDark,
        flexShrink: 0,
        ...style,
      }}
    >
      {!src ? (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
            textAlign: 'center',
            fontSize: 22,
            color: lightTheme ? COLORS.mutedOnLight : COLORS.mutedOnDark,
          }}
        >
          {placeholderLabel}
        </div>
      ) : video ? (
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition,
            display: 'block',
          }}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition,
            display: 'block',
            animation: drift ? `mono-slow-drift ${driftSeconds}s ease-in-out infinite` : undefined,
            willChange: drift ? 'transform' : undefined,
          }}
        />
      )}
    </div>
  );
}

/**
 * Optional soft-elevated neutral light panel (24px radius) for interactive sheets,
 * structured comparison matrices, or software UI captures on #FFFFFF pages.
 */
export function ElevatedSurface({
  children,
  bleedRight = false,
  padding = 0,
  background = '#FAFAFA',
  style,
}: {
  children: React.ReactNode;
  bleedRight?: boolean;
  padding?: number | string;
  background?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        position: 'relative',
        borderRadius: bleedRight ? `${LAYOUT.elevatedRadius}px 0 0 ${LAYOUT.elevatedRadius}px` : LAYOUT.elevatedRadius,
        overflow: 'hidden',
        background,
        border: `1px solid ${COLORS.elevatedBorder}`,
        boxShadow: COLORS.elevatedShadow,
        padding,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
