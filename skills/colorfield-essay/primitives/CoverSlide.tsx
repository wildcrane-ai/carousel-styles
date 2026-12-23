import React from 'react';
import { Canvas } from './Canvas';
import { CANVAS_SIZE, INK, LAYOUT, PAPER, TYPE_SCALE, type RatioKey } from './tokens';

export interface CoverSlideProps {
  title: React.ReactNode;
  mode?: 'colorfield' | 'inset-plate';
  ratio?: RatioKey;
  paper?: string;
  ink?: string;
  artwork?: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  monochrome?: boolean;
  cjk?: boolean;
}

export const CoverSlide: React.FC<CoverSlideProps> = ({
  title,
  mode = 'colorfield',
  ratio = '4:5',
  paper = mode === 'inset-plate' ? PAPER.sandBlush : PAPER.parchment,
  ink = INK.primary,
  artwork,
  imageSrc,
  imageAlt = '',
  monochrome = true,
  cjk = false,
}) => {
  const { width, coverStageHeight, coverBandHeight } = CANVAS_SIZE[ratio];
  const titleType = cjk ? TYPE_SCALE.cjkCoverTitle : TYPE_SCALE.coverTitle;
  const insetTop = ratio === '3:4' ? 120 : LAYOUT.insetMarginTop;

  return (
    <Canvas ratio={ratio} background={paper} ink={ink} cjk={cjk}>
      <div
        style={{
          width,
          height: coverStageHeight,
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding:
            mode === 'inset-plate'
              ? `${insetTop}px ${LAYOUT.insetMarginX}px ${LAYOUT.insetMarginBottom}px`
              : 0,
        }}
      >
        {mode === 'inset-plate' && imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              borderRadius: 0,
              filter: monochrome ? 'grayscale(100%) contrast(0.96) brightness(0.98)' : undefined,
            }}
          />
        ) : (
          artwork
        )}
      </div>

      <div
        style={{
          width,
          height: coverBandHeight,
          backgroundColor: paper,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 96px',
        }}
      >
        <h1
          style={{
            maxWidth: LAYOUT.coverTitleMaxWidth,
            fontSize: titleType.fontSize,
            fontWeight: titleType.fontWeight,
            lineHeight: titleType.lineHeight,
            letterSpacing: titleType.letterSpacing,
            color: ink,
            textAlign: 'center',
            textWrap: 'balance',
          }}
        >
          {title}
        </h1>
      </div>
    </Canvas>
  );
};
