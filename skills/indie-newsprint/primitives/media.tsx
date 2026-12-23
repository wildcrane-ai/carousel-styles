import React from 'react';
import { COLORS, EditorialLang, FONTS, GRID } from './tokens';

export interface FramedBoxProps {
  bg?: string;
  padding?: string | number;
  border?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function FramedBox({
  bg = COLORS.cardWhite,
  padding = '36px 40px',
  border = true,
  children,
  style,
}: FramedBoxProps) {
  return (
    <div
      style={{
        backgroundColor: bg,
        border: border ? `${GRID.borderWeight}px solid ${COLORS.rule}` : 'none',
        borderRadius: GRID.radius,
        padding,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export interface PhotoFrameProps {
  src: string;
  alt: string;
  height: number | string;
  bordered?: boolean;
  objectPosition?: string;
  style?: React.CSSProperties;
}

export function PhotoFrame({
  src,
  alt,
  height,
  bordered = false,
  objectPosition = 'center center',
  style,
}: PhotoFrameProps) {
  return (
    <div
      style={{
        width: '100%',
        height,
        overflow: 'hidden',
        borderRadius: GRID.radius,
        border: bordered ? `${GRID.borderWeight}px solid ${COLORS.rule}` : 'none',
        backgroundColor: '#D6D4CE',
        ...style,
      }}
    >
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
    </div>
  );
}

export interface SplitPhotoFrameProps {
  leftSrc: string;
  leftAlt: string;
  rightSrc: string;
  rightAlt: string;
  leftLabel?: string;
  rightLabel?: string;
  leftObjectPosition?: string;
  rightObjectPosition?: string;
  height: number;
  gap?: number;
  bordered?: boolean;
  lang?: EditorialLang;
}

export function SplitPhotoFrame({
  leftSrc,
  leftAlt,
  rightSrc,
  rightAlt,
  leftLabel,
  rightLabel,
  leftObjectPosition = 'center center',
  rightObjectPosition = 'center center',
  height,
  gap = 0,
  bordered = false,
  lang = 'en',
}: SplitPhotoFrameProps) {
  const renderPane = (src: string, alt: string, objectPosition: string, label?: string) => (
    <div
      style={{
        position: 'relative',
        flex: 1,
        height: '100%',
        overflow: 'hidden',
        borderRadius: GRID.radius,
        border: bordered ? `${GRID.borderWeight}px solid ${COLORS.rule}` : 'none',
        backgroundColor: '#D6D4CE',
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition, display: 'block' }}
      />
      {label && (
        <span
          style={{
            position: 'absolute',
            top: 18,
            left: 20,
            fontFamily: FONTS.sans[lang],
            fontSize: 28,
            fontWeight: 500,
            color: COLORS.white,
            textShadow: '0 2px 10px rgba(0, 0, 0, 0.65)',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );

  return (
    <div style={{ width: '100%', height, display: 'flex', gap }}>
      {renderPane(leftSrc, leftAlt, leftObjectPosition, leftLabel)}
      {renderPane(rightSrc, rightAlt, rightObjectPosition, rightLabel)}
    </div>
  );
}

export interface CircularMedallionProps {
  src: string;
  alt: string;
  size?: number;
  objectPosition?: string;
  style?: React.CSSProperties;
}

export function CircularMedallion({
  src,
  alt,
  size = 330,
  objectPosition = 'center center',
  style,
}: CircularMedallionProps) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        border: `${GRID.borderWeight}px solid ${COLORS.rule}`,
        backgroundColor: '#D6D4CE',
        ...style,
      }}
    >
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
    </div>
  );
}

export interface PhotoScrimProps {
  anchor?: 'top' | 'bottom';
}

export function PhotoScrim({ anchor = 'top' }: PhotoScrimProps) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        background: anchor === 'bottom' ? COLORS.scrimBottom : COLORS.scrimTop,
        pointerEvents: 'none',
      }}
    />
  );
}
