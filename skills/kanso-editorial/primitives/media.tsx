import React from 'react';
import { KANSO_COLORS, KANSO_RADII, KANSO_SPACING } from './tokens';

export interface BentoTileProps {
  gridColumn?: string;
  gridRow?: string;
  src?: string;
  alt?: string;
  objectPosition?: string;
  backgroundColor?: string;
  children?: React.ReactNode;
}

export function BentoTile({
  gridColumn,
  gridRow,
  src,
  alt = '',
  objectPosition = 'center center',
  backgroundColor = KANSO_COLORS.surfaceMuted,
  children,
}: BentoTileProps) {
  return (
    <div
      style={{
        gridColumn,
        gridRow,
        borderRadius: KANSO_RADII.bento,
        overflow: 'hidden',
        backgroundColor,
        position: 'relative',
        width: '100%',
        height: '100%',
      }}
    >
      {src ? (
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
      ) : (
        children
      )}
    </div>
  );
}

export interface GalleryBentoProps {
  columns: string;
  rows: string;
  height?: number;
  gap?: number;
  children: React.ReactNode;
}

/**
 * Asymmetric rounded-corner multi-tile editorial gallery grid (16px radius, 12px gutters).
 */
export function GalleryBento({
  columns,
  rows,
  height = 700,
  gap = KANSO_SPACING.bentoGap,
  children,
}: GalleryBentoProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: columns,
        gridTemplateRows: rows,
        gap,
        width: '100%',
        height,
      }}
    >
      {children}
    </div>
  );
}

export interface MuseumPlateItem {
  src: string;
  alt: string;
  gridColumn?: string;
  gridRow?: string;
  objectPosition?: string;
}

export interface MuseumPlateGridProps {
  items: MuseumPlateItem[];
  columns?: string;
  rows?: string;
  height?: number;
  gap?: number;
}

/**
 * Sharp-cornered (0px radius) museum catalog photographic spread with fine hairline white seams.
 */
export function MuseumPlateGrid({
  items,
  columns = '1fr',
  rows = '1fr',
  height = 760,
  gap = KANSO_SPACING.plateGap,
}: MuseumPlateGridProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: columns,
        gridTemplateRows: rows,
        gap,
        width: '100%',
        height,
      }}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            gridColumn: item.gridColumn,
            gridRow: item.gridRow,
            borderRadius: KANSO_RADII.plate,
            overflow: 'hidden',
            backgroundColor: KANSO_COLORS.surfaceMuted,
            width: '100%',
            height: '100%',
          }}
        >
          <img
            src={item.src}
            alt={item.alt}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: item.objectPosition ?? 'center center',
              display: 'block',
            }}
          />
        </div>
      ))}
    </div>
  );
}
