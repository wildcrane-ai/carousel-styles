import React from 'react';
import { Canvas } from './Canvas';
import { INK, LAYOUT, PAPER, TYPE_SCALE, type RatioKey } from './tokens';

export interface EssaySlideProps {
  body: React.ReactNode;
  index?: string;
  secondaryBody?: React.ReactNode;
  hairline?: boolean;
  motif?: React.ReactNode;
  closing?: boolean;
  ratio?: RatioKey;
  paper?: string;
  ink?: string;
  darkSurface?: boolean;
  cjk?: boolean;
}

export const EssaySlide: React.FC<EssaySlideProps> = ({
  body,
  index,
  secondaryBody,
  hairline = Boolean(secondaryBody),
  motif,
  closing = false,
  ratio = '4:5',
  paper = PAPER.parchment,
  ink,
  darkSurface = false,
  cjk = false,
}) => {
  const resolvedInk = ink ?? (darkSurface ? INK.inverted : INK.primary);
  const resolvedHairline = darkSurface ? INK.hairlineInverted : INK.hairline;
  const bodyType = cjk ? TYPE_SCALE.cjkBody : closing ? TYPE_SCALE.closing : TYPE_SCALE.body;
  const maxWidth = closing ? LAYOUT.closingMaxWidth : LAYOUT.bodyMaxWidth;
  const padY = ratio === '3:4' ? 250 : 220;

  return (
    <Canvas ratio={ratio} background={paper} ink={resolvedInk} cjk={cjk}>
      <div
        style={{
          flex: 1,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: `${padY}px 110px`,
        }}
      >
        {motif ? (
          <div
            style={{
              marginBottom: 68,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {motif}
          </div>
        ) : null}

        {index ? (
          <div
            style={{
              fontSize: TYPE_SCALE.index.fontSize,
              fontWeight: TYPE_SCALE.index.fontWeight,
              lineHeight: TYPE_SCALE.index.lineHeight,
              letterSpacing: TYPE_SCALE.index.letterSpacing,
              color: resolvedInk,
              textAlign: 'center',
              marginBottom: LAYOUT.indexGap,
            }}
          >
            {index}
          </div>
        ) : null}

        <p
          style={{
            maxWidth,
            fontSize: bodyType.fontSize,
            fontWeight: bodyType.fontWeight,
            lineHeight: bodyType.lineHeight,
            letterSpacing: bodyType.letterSpacing,
            color: resolvedInk,
            textAlign: 'center',
            textWrap: 'balance',
          }}
        >
          {body}
        </p>

        {secondaryBody ? (
          <>
            {hairline ? (
              <div
                style={{
                  width: LAYOUT.hairlineWidth,
                  height: 1,
                  backgroundColor: resolvedHairline,
                  margin: `${LAYOUT.hairlineGap}px 0`,
                }}
              />
            ) : (
              <div style={{ height: 40 }} />
            )}
            <p
              style={{
                maxWidth: maxWidth - 20,
                fontSize: cjk ? TYPE_SCALE.cjkBody.fontSize - 2 : TYPE_SCALE.secondaryBody.fontSize,
                fontWeight: TYPE_SCALE.secondaryBody.fontWeight,
                lineHeight: cjk ? TYPE_SCALE.cjkBody.lineHeight : TYPE_SCALE.secondaryBody.lineHeight,
                letterSpacing: bodyType.letterSpacing,
                color: resolvedInk,
                textAlign: 'center',
                textWrap: 'balance',
              }}
            >
              {secondaryBody}
            </p>
          </>
        ) : null}
      </div>
    </Canvas>
  );
};
