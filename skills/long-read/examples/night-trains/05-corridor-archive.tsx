import React from 'react';
import {
  PaperPage,
  RunningHeader,
  Headline,
  DossierEntryList,
  BrandFooter,
  CANVAS,
  GRID,
} from '../../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function Slide05CorridorArchive() {
  return (
    <PaperPage
      width={1080}
      height={1350}
      paper="white"
      lang="en"
      watermarkSrc="./media/halftone-station.webp"
      watermarkOpacity={0.045}
    >
      <div
        style={{
          padding: `${GRID.padTop4x5}px ${GRID.padX}px ${GRID.footerReserve4x5}px`,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <RunningHeader
          title="Night Trains & Track Space"
          variant="inline"
          lang="en"
        />
        <Headline variant="article" lang="en" style={{ marginTop: 46 }}>
          Five Corridors Where Midnight Capacity Breaks Down
        </Headline>
        <DossierEntryList
          lang="en"
          serif
          gap={22}
          style={{ marginTop: 34 }}
          entries={[
            {
              lead: 'Paris – Berlin (1,050 km):',
              body: 'Suspended for months in 2024 after overlapping French and German overnight engineering shut key Rhine Valley paths.',
            },
            {
              lead: 'Vienna – Paris (1,400 km):',
              body: 'Repeatedly diverted onto secondary freight lines, adding up to ninety minutes while border locomotive changes erase timetable slack.',
            },
            {
              lead: 'Brussels – Prague (920 km):',
              body: 'Run by open-access entrant European Sleeper with leased 1980s couchettes because new multi-voltage coaches carry four-year lead times.',
            },
            {
              lead: 'Zurich – Amsterdam (860 km):',
              body: 'Among Europe’s highest-load sleepers, yet chronically exposed to Rhine corridor congestion where cargo convoys hold priority.',
            },
            {
              lead: 'Milan – Munich (590 km):',
              body: 'Bottlenecked across the Brenner Pass until the base tunnel opens, forcing night services behind steep-gradient freight climbs.',
            },
          ]}
        />
      </div>
      <BrandFooter
        partner="TRANSIT LAB"
        brand="meridian."
        lang="en"
        bottom={GRID.padBottom4x5}
      />
    </PaperPage>
  );
}
