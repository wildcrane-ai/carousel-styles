import React from 'react';
import {
  BodyParagraph,
  GoldSpan,
  LeadHeading,
  MonochromeMontageBackdrop,
  RATIO_3_4,
  SlideFrame,
  SourceLine,
  ThesisBlock,
} from '../primitives';

export const previewCanvas = RATIO_3_4;

export default function Slide06Closing() {
  return (
    <SlideFrame
      tone="obsidian"
      paddingTop={116}
      paddingBottom={72}
      backdrop={
        <MonochromeMontageBackdrop
          leftSrc="./plate-cover.webp"
          rightSrc="./plate-field.webp"
        />
      }
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 44,
        }}
      >
        <LeadHeading size={54} align="center" overPhoto style={{ maxWidth: 920 }}>
          Ending the shortage means
          <br />
          treating sand as a finite resource.
        </LeadHeading>

        <BodyParagraph size={36} align="center" overPhoto style={{ maxWidth: 880 }}>
          Practical substitutes already work at scale: crushed-rock manufactured sand from quarry
          byproducts, recycled demolition concrete, and binding river-basin dredging caps enforced
          with satellite monitoring.
        </BodyParagraph>

        <ThesisBlock size={45} align="center" overPhoto style={{ maxWidth: 900 }}>
          <GoldSpan>Sand is no longer free dirt.</GoldSpan> Pricing its true ecological cost is the
          only way to keep bridges, deltas, and cities intact.
        </ThesisBlock>
      </div>

      <SourceLine align="center">
        Sources: UNEP/GRID-Geneva, Nature Sustainability, USGS Mineral Commodity Summaries.
      </SourceLine>
    </SlideFrame>
  );
}
