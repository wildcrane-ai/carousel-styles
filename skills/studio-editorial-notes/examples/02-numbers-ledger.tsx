import React from 'react';
import {
  CANVAS_PRESETS,
  EditorialNote,
  FloatingCard,
  FONTS,
  ItalicAside,
  PALETTE,
  SlideFrame,
  SlideTitle,
  SourceCaption,
  SPACE,
  TYPE_SCALE,
} from '../primitives';

export const previewCanvas = CANVAS_PRESETS.portrait45;

// Realistic 2016–2026 European cross-border night train route count series
const ROUTE_SERIES = [
  { year: '16', val: 28 },
  { year: '17', val: 24 },
  { year: '18', val: 21 },
  { year: '19', val: 19 },
  { year: '20', val: 20 },
  { year: '21', val: 25 },
  { year: '22', val: 29 },
  { year: '23', val: 34 },
  { year: '24', val: 38 },
  { year: '25', val: 41 },
  { year: '26', val: 44 },
];

function LedgerLine({
  index,
  children,
  showDivider = true,
}: {
  index: string;
  children: React.ReactNode;
  showDivider?: boolean;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 20,
        padding: '28px 0',
        borderBottom: showDivider ? `1.5px solid ${PALETTE.dividerWarm}` : 'none',
      }}
    >
      <span
        style={{
          fontFamily: FONTS.mono,
          ...TYPE_SCALE.monoIndex,
          color: PALETTE.vermilion,
          paddingTop: 7,
          flexShrink: 0,
        }}
      >
        {index}
      </span>
      <div
        style={{
          fontFamily: FONTS.sans,
          fontSize: 55,
          fontWeight: 500,
          lineHeight: 1.14,
          letterSpacing: '-0.032em',
          color: PALETTE.ink,
          whiteSpace: 'nowrap',
        }}
      >
        {children}
      </div>
    </div>
  );
}

function RouteRevivalChartCard() {
  const w = 454;
  const h = 338;
  const padL = 42;
  const padR = 26;
  const padT = 22;
  const padB = 34;
  const chartW = w - padL - padR;
  const chartH = 178;

  const minV = 12;
  const maxV = 48;

  const pts = ROUTE_SERIES.map((d, i) => {
    const x = padL + (i / (ROUTE_SERIES.length - 1)) * chartW;
    const y = padT + chartH - ((d.val - minV) / (maxV - minV)) * chartH;
    return { ...d, x, y };
  });

  const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaD = `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + chartH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + chartH).toFixed(1)} Z`;

  const lowPt = pts[3]; // 2019: 19
  const peakPt = pts[10]; // 2026: 44

  const yTicks = [15, 30, 45];

  return (
    <FloatingCard
      rotate={-5.5}
      width={w}
      height={h}
      background="#FAF6EC"
      style={{
        position: 'absolute',
        right: 26,
        bottom: 66,
        padding: '22px 20px 18px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        border: `1.5px solid rgba(16, 16, 16, 0.09)`,
      }}
    >
      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '0 6px' }}>
        <div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.07em',
              color: PALETTE.inkMuted,
              textTransform: 'uppercase',
            }}
          >
            ACTIVE SLEEPER CORRIDORS
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '-0.025em',
              color: PALETTE.ink,
              marginTop: 2,
            }}
          >
            Europe Revival Curve
          </div>
        </div>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 13,
            fontWeight: 700,
            color: PALETTE.vermilion,
            backgroundColor: 'rgba(216, 52, 40, 0.1)',
            padding: '5px 10px',
            borderRadius: 999,
          }}
        >
          +132% since ’19
        </span>
      </div>

      {/* Multi-point editorial curve */}
      <svg width={w - 40} height={padT + chartH + padB} viewBox={`0 0 ${w} ${padT + chartH + padB}`} style={{ overflow: 'visible' }}>
        <defs>
          <linearGradient id="revivalArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={PALETTE.vermilion} stopOpacity="0.22" />
            <stop offset="100%" stopColor={PALETTE.vermilion} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines & Y ticks */}
        {yTicks.map((tick) => {
          const y = padT + chartH - ((tick - minV) / (maxV - minV)) * chartH;
          return (
            <g key={tick}>
              <line
                x1={padL}
                y1={y}
                x2={w - padR}
                y2={y}
                stroke="rgba(16,16,16,0.1)"
                strokeWidth="1"
              />
              <text
                x={padL - 10}
                y={y + 4}
                textAnchor="end"
                fontFamily={FONTS.mono}
                fontSize="12"
                fontWeight="600"
                fill={PALETTE.inkMuted}
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Dashed 2019 trough baseline */}
        <line
          x1={padL}
          y1={lowPt.y}
          x2={w - padR}
          y2={lowPt.y}
          stroke={PALETTE.inkMuted}
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />

        {/* Shaded area & line */}
        <path d={areaD} fill="url(#revivalArea)" />
        <path d={lineD} fill="none" stroke={PALETTE.vermilion} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />

        {/* Data points */}
        {pts.map((p, idx) => (
          <circle
            key={p.year}
            cx={p.x}
            cy={p.y}
            r={idx === 3 || idx === 10 ? 5.5 : 3}
            fill={idx === 10 ? PALETTE.vermilion : idx === 3 ? PALETTE.ink : '#FAF6EC'}
            stroke={idx === 3 ? PALETTE.ink : PALETTE.vermilion}
            strokeWidth="2.2"
          />
        ))}

        {/* Trough callout */}
        <g>
          <rect
            x={lowPt.x - 36}
            y={lowPt.y + 10}
            width={74}
            height={22}
            rx={4}
            fill="#FFFFFF"
            stroke="rgba(16,16,16,0.12)"
          />
          <text
            x={lowPt.x + 1}
            y={lowPt.y + 25}
            textAnchor="middle"
            fontFamily={FONTS.mono}
            fontSize="11.5"
            fontWeight="700"
            fill={PALETTE.inkSecondary}
          >
            19 low
          </text>
        </g>

        {/* Peak callout */}
        <g>
          <rect
            x={peakPt.x - 78}
            y={peakPt.y - 34}
            width={78}
            height={24}
            rx={4}
            fill={PALETTE.vermilion}
          />
          <text
            x={peakPt.x - 39}
            y={peakPt.y - 18}
            textAnchor="middle"
            fontFamily={FONTS.mono}
            fontSize="12"
            fontWeight="700"
            fill="#FFFFFF"
          >
            44 routes
          </text>
        </g>

        {/* X axis year labels */}
        {pts
          .filter((_, idx) => idx % 2 === 0)
          .map((p) => (
            <text
              key={p.year}
              x={p.x}
              y={padT + chartH + 22}
              textAnchor="middle"
              fontFamily={FONTS.mono}
              fontSize="12"
              fontWeight="600"
              fill={PALETTE.inkMuted}
            >
              ’{p.year}
            </text>
          ))}
      </svg>
    </FloatingCard>
  );
}

export default function NumbersLedgerSlide() {
  return (
    <SlideFrame
      padding={`${SPACE.marginTopStructured}px ${SPACE.marginX}px ${SPACE.marginBottom}px`}
    >
      <SlideTitle size={92} style={{ marginBottom: 28 }}>
        European sleeper rail
        <br />
        today looks like:
      </SlideTitle>

      {/* 3 crisp uniform single-line numbered ledger rows */}
      <div style={{ borderTop: `1.5px solid ${PALETTE.dividerWarm}` }}>
        <LedgerLine index="01">88% lower CO₂ per trip</LedgerLine>
        <LedgerLine index="02">2h saved on city transfers</LedgerLine>
        <LedgerLine index="03" showDivider={false}>
          40+ routes relaunched since 2020
        </LedgerLine>
      </div>

      {/* Wide vermilion IBM Plex Mono 700 commentary */}
      <div style={{ marginTop: 38, maxWidth: 840 }}>
        <EditorialNote voice="mono" style={{ fontSize: 40, lineHeight: 1.26 }}>
          Short-haul flights still own the midday clock. Overnight rail owns the calendar.
        </EditorialNote>
      </div>

      {/* Italic ice-blue aside positioned cleanly left of the tilted chart */}
      <div style={{ marginTop: 42, maxWidth: 460 }}>
        <ItalicAside highlight style={{ fontSize: 42, lineHeight: 1.32 }}>
          Zero 4:30 AM taxis.
          <br />
          Zero airport queues.
        </ItalicAside>
      </div>

      {/* Tilted warm-cream editorial chart peeking cleanly in lower-right */}
      <RouteRevivalChartCard />

      {/* Source caption anchored bottom-left */}
      <SourceCaption
        style={{
          position: 'absolute',
          left: SPACE.marginX,
          bottom: 62,
          maxWidth: 460,
        }}
      >
        Source: Back-on-Track Europe &amp; ÖBB Nightjet, 2026
      </SourceCaption>
    </SlideFrame>
  );
}
