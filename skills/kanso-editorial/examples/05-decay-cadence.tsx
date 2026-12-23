import React from 'react';
import {
  EditorialBody,
  GalleryFrame,
  KANSO_COLORS,
  KANSO_FONTS,
  RhythmicDotMatrix,
  SplitToneHeading,
} from '../primitives';

export const previewCanvas = { width: 1080, height: 1440 };

export default function DecayCadenceSlide() {
  return (
    <GalleryFrame background="warm" indexLabel="#04" indexTone="ink" cornerTag="餘韻">
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          paddingTop: 36,
        }}
      >
        <SplitToneHeading
          firstLine="Measured Decay,"
          secondLine="Not Dead Silence"
          fontSize={78}
          weight={400}
        />

        <div style={{ marginTop: 28 }}>
          <EditorialBody
            fontSize={27}
            maxWidth={700}
            paragraphs={[
              'Great spaces do not swallow sound instantly; they let acoustic energy taper in measured intervals. Early reflections build intimacy within fifty milliseconds, while a tailored reverberation tail warms each voice before returning cleanly to stillness.',
            ]}
          />
        </div>

        <div style={{ marginTop: 'auto', paddingBottom: 20 }}>
          <RhythmicDotMatrix
            dotRadius={16}
            groupGap={92}
            groups={[
              { cols: 7, rows: 8, gapX: 14, gapY: 16 },
              { cols: 4, rows: 8, gapX: 30, gapY: 16 },
              { cols: 2, rows: 8, gapX: 50, gapY: 16, accent: true },
            ]}
          />

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              width: 824,
              marginTop: 26,
              fontFamily: KANSO_FONTS.sans,
              fontWeight: 500,
              fontSize: 16,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: KANSO_COLORS.inkSecondary,
            }}
          >
            <span>0 ms — Direct Impulse</span>
            <span>50 ms — Early Reflection</span>
            <span style={{ color: KANSO_COLORS.accentCrimson }}>0.7 s — RT60 Tail</span>
          </div>
        </div>
      </div>
    </GalleryFrame>
  );
}
