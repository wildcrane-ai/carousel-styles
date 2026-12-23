import React from 'react';
import { CANVAS } from './tokens';

export interface CoverPhotoBackdropProps {
  src: string;
  alt?: string;
  objectPosition?: string;
  scrimOpacity?: number;
}

export function CoverPhotoBackdrop({
  src,
  alt = '',
  objectPosition = 'center center',
  scrimOpacity = 0.78,
}: CoverPhotoBackdropProps) {
  return (
    <>
      <img
        src={src}
        alt={alt}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          display: 'block',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: Math.round(CANVAS.height * 0.52),
          background: `linear-gradient(to top, rgba(0,0,0,${scrimOpacity}) 0%, rgba(0,0,0,${(scrimOpacity * 0.76).toFixed(2)}) 18%, rgba(0,0,0,${(scrimOpacity * 0.44).toFixed(2)}) 38%, rgba(0,0,0,${(scrimOpacity * 0.16).toFixed(2)}) 62%, rgba(0,0,0,${(scrimOpacity * 0.04).toFixed(2)}) 82%, rgba(0,0,0,0) 100%)`,
          pointerEvents: 'none',
        }}
      />
    </>
  );
}

export interface ClosingSpotArtProps {
  src: string;
  alt?: string;
  width?: number;
  darkCanvas?: boolean;
  style?: React.CSSProperties;
}

export function ClosingSpotArt({
  src,
  alt = '',
  width = 390,
  darkCanvas = false,
  style,
}: ClosingSpotArtProps) {
  return (
    <img
      src={src}
      alt={alt}
      style={{
        width,
        height: 'auto',
        display: 'block',
        objectFit: 'contain',
        mixBlendMode: darkCanvas ? 'screen' : 'multiply',
        filter: darkCanvas ? 'invert(1) contrast(1.25)' : 'contrast(1.15)',
        ...style,
      }}
    />
  );
}
