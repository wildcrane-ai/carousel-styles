import React from 'react';
import { COLORS } from './tokens';

export interface SplitBandProps {
  src: string;
  alt: string;
  height: number | string;
  backgroundColor?: string;
  objectPosition?: string;
  style?: React.CSSProperties;
}

export const SplitBand: React.FC<SplitBandProps> = ({
  src,
  alt,
  height,
  backgroundColor = COLORS.darkPlate,
  objectPosition = 'center center',
  style,
}) => (
  <div
    style={{
      width: '100%',
      height,
      overflow: 'hidden',
      backgroundColor,
      position: 'relative',
      ...style,
    }}
  >
    <img
      src={src}
      alt={alt}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition,
      }}
    />
  </div>
);

export interface OrganicPlateProps {
  src: string;
  alt: string;
  height: number | string;
  blendMultiply?: boolean;
  brightenPaper?: boolean;
  objectFit?: 'cover' | 'contain';
  objectPosition?: string;
  style?: React.CSSProperties;
}

export const OrganicPlate: React.FC<OrganicPlateProps> = ({
  src,
  alt,
  height,
  blendMultiply = true,
  brightenPaper = false,
  objectFit = 'cover',
  objectPosition = 'center center',
  style,
}) => (
  <div
    style={{
      width: '100%',
      height,
      overflow: 'hidden',
      position: 'relative',
      ...style,
    }}
  >
    <img
      src={src}
      alt={alt}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit,
        objectPosition,
        mixBlendMode: blendMultiply ? 'multiply' : 'normal',
        filter: brightenPaper ? 'brightness(1.06) contrast(1.05)' : undefined,
      }}
    />
  </div>
);

export interface VignettePlateProps {
  src: string;
  alt: string;
  width?: number | string;
  maxWidth?: number | string;
  maxHeight?: number | string;
  align?: 'center' | 'left' | 'right';
  blendMultiply?: boolean;
  brightenPaper?: boolean;
  style?: React.CSSProperties;
}

export const VignettePlate: React.FC<VignettePlateProps> = ({
  src,
  alt,
  width,
  maxWidth = 860,
  maxHeight = 620,
  align = 'center',
  blendMultiply = true,
  brightenPaper = false,
  style,
}) => {
  const justifyContent =
    align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center';
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        justifyContent,
        alignItems: 'center',
        ...style,
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          display: 'block',
          width: width ?? 'auto',
          maxWidth,
          maxHeight,
          height: 'auto',
          objectFit: 'contain',
          mixBlendMode: blendMultiply ? 'multiply' : 'normal',
          filter: brightenPaper ? 'brightness(1.06) contrast(1.05)' : undefined,
        }}
      />
    </div>
  );
};
