import React from 'react';
import { LAYOUT, PALETTE } from './tokens';

const TORN_EDGE_PATH =
  'M-4,-4 L1084,-4 L1084,44 L1060,41 L1044,48 L1026,45 L1005,53 L984,42 L966,38 L948,47 L925,44 L905,34 L882,38 L864,48 L845,45 L828,32 L808,35 L786,44 L764,49 L742,40 L720,46 L698,37 L676,43 L654,52 L630,44 L608,49 L584,38 L560,42 L538,51 L516,46 L494,35 L472,41 L448,48 L424,39 L402,45 L378,53 L354,42 L332,47 L308,36 L284,44 L262,51 L238,43 L214,48 L192,38 L168,45 L146,52 L122,42 L98,47 L76,39 L52,46 L28,41 L12,48 L-4,45 Z';

export function TornEdgeCoverPhoto({
  src,
  alt = '',
  height = 700,
  objectPosition = 'center center',
  ground = PALETTE.obsidian,
}: {
  src: string;
  alt?: string;
  height?: number;
  objectPosition?: string;
  ground?: string;
}) {
  // Offset the photo below y=0 so sub-pixel scaling on mobile never bleeds sky above the torn mask.
  const photoInsetTop = 16;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height,
        marginTop: 'auto',
        backgroundColor: ground,
        overflow: 'hidden',
        flexShrink: 0,
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          position: 'absolute',
          top: photoInsetTop,
          left: 0,
          width: '100%',
          height: `calc(100% - ${photoInsetTop}px)`,
          objectFit: 'cover',
          objectPosition,
          display: 'block',
        }}
      />
      <svg
        viewBox="0 0 1080 62"
        preserveAspectRatio="none"
        aria-hidden
        style={{
          position: 'absolute',
          top: 0,
          left: -2,
          width: 'calc(100% + 4px)',
          height: 62,
          display: 'block',
          pointerEvents: 'none',
        }}
      >
        <path d={TORN_EDGE_PATH} fill={ground} />
      </svg>
    </div>
  );
}

export function DocumentaryPlate({
  src,
  alt = '',
  height = 460,
  width = '100%',
  objectPosition = 'center center',
  style,
}: {
  src: string;
  alt?: string;
  height?: number;
  width?: number | string;
  objectPosition?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        width,
        height,
        overflow: 'hidden',
        borderRadius: 0,
        backgroundColor: '#141414',
        flexShrink: 0,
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

export function PhotoDiptych({
  leftSrc,
  rightSrc,
  leftAlt = '',
  rightAlt = '',
  leftPosition = 'center center',
  rightPosition = 'center center',
  height = 500,
  gap = LAYOUT.diptychGap,
  style,
}: {
  leftSrc: string;
  rightSrc: string;
  leftAlt?: string;
  rightAlt?: string;
  leftPosition?: string;
  rightPosition?: string;
  height?: number;
  gap?: number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap,
        width: '100%',
        flexShrink: 0,
        ...style,
      }}
    >
      <DocumentaryPlate src={leftSrc} alt={leftAlt} height={height} objectPosition={leftPosition} />
      <DocumentaryPlate
        src={rightSrc}
        alt={rightAlt}
        height={height}
        objectPosition={rightPosition}
      />
    </div>
  );
}

export function SkyWashBackdrop({
  src,
  alt = '',
  washRgb = '27, 62, 102',
  objectPosition = 'center bottom',
}: {
  src: string;
  alt?: string;
  washRgb?: string;
  objectPosition?: string;
}) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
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
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `linear-gradient(180deg, rgba(${washRgb}, 0.94) 0%, rgba(${washRgb}, 0.86) 36%, rgba(${washRgb}, 0.54) 56%, rgba(${washRgb}, 0.08) 74%, rgba(0, 0, 0, 0.14) 100%)`,
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}

export function AtmosphericBackdrop({
  src,
  alt = '',
  brightness = 0.36,
  objectPosition = 'center center',
}: {
  src: string;
  alt?: string;
  brightness?: number;
  objectPosition?: string;
}) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          filter: `grayscale(1) brightness(${brightness}) contrast(1.18)`,
          display: 'block',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(8,8,8,0.54) 0%, rgba(8,8,8,0.28) 50%, rgba(8,8,8,0.62) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}

export function MonochromeMontageBackdrop({
  leftSrc,
  rightSrc,
  brightness = 0.32,
}: {
  leftSrc: string;
  rightSrc: string;
  brightness?: number;
}) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          width: '100%',
          height: '100%',
        }}
      >
        <img
          src={leftSrc}
          alt=""
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: `grayscale(1) brightness(${brightness}) contrast(1.16)`,
            display: 'block',
          }}
        />
        <img
          src={rightSrc}
          alt=""
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: `grayscale(1) brightness(${brightness}) contrast(1.16)`,
            display: 'block',
          }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(8,8,8,0.54) 0%, rgba(8,8,8,0.34) 50%, rgba(8,8,8,0.64) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}

export interface PrecisionBarItem {
  label: string;
  valueLabel: string;
  percent: number;
  highlight?: boolean;
  note?: string;
}

export function PrecisionBarLedger({
  items,
  accentColor = PALETTE.signalGold,
  style,
}: {
  items: PrecisionBarItem[];
  accentColor?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        borderTop: `1px solid ${PALETTE.hairline}`,
        ...style,
      }}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            padding: '26px 0',
            borderBottom: `1px solid ${PALETTE.hairline}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              gap: 24,
            }}
          >
            <span
              style={{
                fontSize: 28,
                lineHeight: 1.2,
                fontWeight: item.highlight ? 700 : 500,
                color: item.highlight ? PALETTE.inkPrimary : PALETTE.inkBody,
                letterSpacing: '-0.015em',
              }}
            >
              {item.label}
            </span>
            <span
              style={{
                fontSize: 32,
                lineHeight: 1.1,
                fontWeight: 700,
                fontVariantNumeric: 'tabular-nums',
                color: item.highlight ? accentColor : PALETTE.inkPrimary,
                letterSpacing: '-0.02em',
                flexShrink: 0,
              }}
            >
              {item.valueLabel}
            </span>
          </div>
          <div
            style={{
              width: '100%',
              height: 12,
              backgroundColor: 'rgba(255, 255, 255, 0.12)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${Math.max(2, Math.min(100, item.percent))}%`,
                height: '100%',
                backgroundColor: item.highlight ? accentColor : 'rgba(247, 247, 245, 0.55)',
              }}
            />
          </div>
          {item.note && (
            <span
              style={{
                fontSize: 21,
                lineHeight: 1.32,
                color: PALETTE.inkMuted,
              }}
            >
              {item.note}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
