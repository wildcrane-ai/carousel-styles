import React from 'react';
import {
  ACCENTS,
  CANVAS,
  COLORS,
  CondensedHeadline,
  DeckStatement,
  DoubleRuleMasthead,
  FramedBox,
  GRID,
  NewsprintPage,
  SplitPhotoFrame,
} from '../primitives';

export const previewCanvas = CANVAS.ratio3x4;

export default function CoverSlide() {
  const accent = ACCENTS.marigold;

  return (
    <NewsprintPage width={previewCanvas.width} height={previewCanvas.height} surface="warmStock">
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: `${GRID.topY}px ${GRID.marginX}px ${GRID.bottomY}px`,
        }}
      >
        <DoubleRuleMasthead left="THE CIVIC FOLIO" right="URBAN COMMONS" boldRight />

        <div style={{ marginTop: 26 }}>
          <FramedBox bg={COLORS.cardWhite} padding="34px 32px 32px">
            <CondensedHeadline size={102} lineHeight={0.94} align="center">
              THE LAST FREE
              <br />
              ROOM IN THE CITY
            </CondensedHeadline>
          </FramedBox>
        </div>

        <div style={{ marginTop: 18 }}>
          <SplitPhotoFrame
            leftSrc="./photos/cover-left.webp"
            leftAlt="Two readers studying quietly across an oak library table"
            rightSrc="./photos/cover-right.webp"
            rightAlt="Sunlit multi-story modern public library atrium with timber bookshelves"
            leftObjectPosition="center 35%"
            rightObjectPosition="center 35%"
            height={520}
            gap={12}
            bordered
          />
        </div>

        <div style={{ marginTop: 18 }}>
          <FramedBox bg={accent.bg} padding="36px 40px">
            <DeckStatement size={56} color={accent.ink}>
              Why public libraries remain{' '}
              <strong style={{ fontWeight: 700 }}>our last unpaid third place</strong>—and how to
              keep them alive.
            </DeckStatement>
          </FramedBox>
        </div>

        <div
          style={{
            marginTop: 'auto',
            width: '100%',
            height: GRID.ruleWeight,
            backgroundColor: COLORS.rule,
          }}
        />
      </div>
    </NewsprintPage>
  );
}
