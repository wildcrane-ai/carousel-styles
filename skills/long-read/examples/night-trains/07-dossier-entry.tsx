import React from 'react';
import {
  PaperPage,
  RunningHeader,
  Headline,
  HairlineMetaStrip,
  DossierSection,
  BrandFooter,
  CANVAS,
  GRID,
} from '../../primitives';

export const previewCanvas = CANVAS.ratio4x5;

export default function Slide07DossierEntry() {
  return (
    <PaperPage width={1080} height={1350} paper="grey" lang="en">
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
        <Headline variant="article" lang="en" style={{ marginTop: 42 }}>
          Case File 04: Inside the Track-Access Toll Trap
        </Headline>
        <HairlineMetaStrip
          label="Corridor:"
          value="Brussels – Vienna · 1,150 km · 3 Infrastructure Managers"
          lang="en"
          style={{ marginTop: 22 }}
        />
        <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column', gap: 28 }}>
          <DossierSection heading="The Fee Asymmetry" lang="en" serif>
            National rail agencies bill operators per train-kilometre at every border. On
            cross-border sleepers, track-access tolls alone absorb up to 35% of operating
            costs—while competing short-haul airlines pay zero kerosene tax.
          </DossierSection>
          <DossierSection heading="The Maintenance Squeeze" lang="en" serif>
            Decades of deferred renewal pushed major engineering into the 23:00–05:00 window.
            Because closures are often posted after annual passenger timetables lock, overnight
            routes carry the steepest cancellation risk.
          </DossierSection>
          <DossierSection heading="The Rolling-Stock Bottleneck" lang="en" serif>
            Modern sleeper fleets demand multi-voltage traction and country-by-country safety
            certification. Only Austria’s ÖBB placed early volume orders; challengers fight over
            a shrinking pool of forty-year-old leased coaches.
          </DossierSection>
        </div>
      </div>
      <BrandFooter
        brand="meridian."
        source="TRANSIT LAB · EUROPEAN RAIL INFRASTRUCTURE DOSSIER 2025"
        lang="en"
        bottom={GRID.padBottom4x5}
      />
    </PaperPage>
  );
}
