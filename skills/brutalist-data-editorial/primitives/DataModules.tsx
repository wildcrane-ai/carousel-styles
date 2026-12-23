import React from 'react';
import { FONTS, PALETTES, PaletteKey, SERIES_COLORS } from './tokens';
import { RoundedPlotBox } from './BrutalCard';

export interface LineSeries {
  label: string;
  color?: string;
  values: number[];
  endLabel?: string;
}

export interface LineChartPanelProps {
  title: string;
  subtitle?: string;
  xLabels: string[];
  yTicks: number[];
  yFormat?: (v: number) => string;
  yAxisLabel?: string;
  baselineValue?: number;
  series: LineSeries[];
  source?: string;
  attribution?: string;
  plotHeight?: number;
}

export function LineChartPanel({
  title,
  subtitle,
  xLabels,
  yTicks,
  yFormat = (v) => `${v}`,
  yAxisLabel,
  baselineValue,
  series,
  source,
  attribution,
  plotHeight = 415,
}: LineChartPanelProps) {
  const svgW = 848;
  const svgH = plotHeight;
  const padL = yAxisLabel ? 82 : 62;
  const padR = 104;
  const padT = 18;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const minY = Math.min(...yTicks);
  const maxY = Math.max(...yTicks);
  const spanY = maxY - minY || 1;

  const xAt = (idx: number) =>
    xLabels.length <= 1 ? padL + plotW / 2 : padL + (idx / (xLabels.length - 1)) * plotW;
  const yAt = (val: number) => padT + ((maxY - val) / spanY) * plotH;

  // Prevent end-of-line pill overlap by greedy vertical separation
  const rawBadges = series.map((s, idx) => {
    const color = s.color ?? SERIES_COLORS[idx % SERIES_COLORS.length];
    const lastVal = s.values[s.values.length - 1];
    return {
      idx,
      color,
      text: s.endLabel ?? yFormat(lastVal),
      y: yAt(lastVal),
    };
  });
  const sortedBadges = [...rawBadges].sort((a, b) => a.y - b.y);
  const minGap = 28;
  for (let i = 1; i < sortedBadges.length; i++) {
    if (sortedBadges[i].y - sortedBadges[i - 1].y < minGap) {
      sortedBadges[i].y = sortedBadges[i - 1].y + minGap;
    }
  }
  const badgeByIdx = new Map(sortedBadges.map((b) => [b.idx, b]));

  return (
    <div style={{ fontFamily: FONTS.sans, color: '#0A0A0A' }}>
      <div
        style={{
          fontSize: 31,
          fontWeight: 700,
          lineHeight: 1.2,
          letterSpacing: '-0.015em',
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            marginTop: 6,
            fontSize: 20,
            fontWeight: 400,
            color: '#666666',
          }}
        >
          {subtitle}
        </div>
      )}

      <svg
        width="100%"
        viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ display: 'block', marginTop: 18, overflow: 'visible' }}
      >
        {yAxisLabel && (
          <text
            x={16}
            y={padT + plotH / 2}
            textAnchor="middle"
            transform={`rotate(-90 16 ${padT + plotH / 2})`}
            style={{
              fontFamily: FONTS.sans,
              fontSize: 14,
              fill: '#333333',
              fontWeight: 500,
            }}
          >
            {yAxisLabel}
          </text>
        )}

        {/* Horizontal gridlines + Y tick labels */}
        {yTicks.map((tick) => {
          const y = yAt(tick);
          return (
            <g key={tick}>
              <line
                x1={padL}
                y1={y}
                x2={padL + plotW}
                y2={y}
                stroke="#E5E7EB"
                strokeWidth={1}
              />
              <line x1={padL - 5} y1={y} x2={padL} y2={y} stroke="#4A4A4A" strokeWidth={1} />
              <text
                x={padL - 10}
                y={y + 4}
                textAnchor="end"
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 13,
                  fill: '#333333',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {yFormat(tick)}
              </text>
            </g>
          );
        })}

        {/* Dashed baseline */}
        {baselineValue !== undefined && (
          <line
            x1={padL}
            y1={yAt(baselineValue)}
            x2={padL + plotW}
            y2={yAt(baselineValue)}
            stroke="#6B7280"
            strokeWidth={2}
            strokeDasharray="10 7"
          />
        )}

        {/* Closed 4-sided crisp plot box */}
        <rect
          x={padL}
          y={padT}
          width={plotW}
          height={plotH}
          fill="none"
          stroke="#4A4A4A"
          strokeWidth={1.2}
        />

        {/* X ticks */}
        {xLabels.map((lbl, idx) => {
          const x = xAt(idx);
          return (
            <g key={`${lbl}-${idx}`}>
              <line
                x1={x}
                y1={padT + plotH}
                x2={x}
                y2={padT + plotH + 5}
                stroke="#4A4A4A"
                strokeWidth={1}
              />
              <text
                x={x}
                y={padT + plotH + 22}
                textAnchor="middle"
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 13,
                  fill: '#333333',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {lbl}
              </text>
            </g>
          );
        })}

        {/* Series polylines + end badges */}
        {series.map((s, idx) => {
          const color = s.color ?? SERIES_COLORS[idx % SERIES_COLORS.length];
          const pts = s.values.map((v, i) => `${xAt(i)},${yAt(v)}`).join(' ');
          const badge = badgeByIdx.get(idx)!;
          const lastX = xAt(s.values.length - 1);
          const lastY = yAt(s.values[s.values.length - 1]);
          const pillW = Math.max(58, badge.text.length * 10 + 16);

          return (
            <g key={s.label}>
              <polyline
                fill="none"
                stroke={color}
                strokeWidth={4.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                points={pts}
              />
              <circle cx={lastX} cy={lastY} r={4} fill={color} />
              <g transform={`translate(${lastX + 10}, ${badge.y - 12})`}>
                <rect
                  x={0}
                  y={0}
                  width={pillW}
                  height={24}
                  rx={4}
                  ry={4}
                  fill="#FFFFFF"
                  stroke={color}
                  strokeWidth={1.5}
                />
                <text
                  x={pillW / 2}
                  y={16.5}
                  textAnchor="middle"
                  style={{
                    fontFamily: FONTS.sans,
                    fontSize: 13,
                    fontWeight: 600,
                    fill: color,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {badge.text}
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      {/* Square-swatch horizontal legend */}
      {series.length > 1 && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '12px 26px',
            marginTop: 14,
          }}
        >
          {series.map((s, idx) => {
            const color = s.color ?? SERIES_COLORS[idx % SERIES_COLORS.length];
            return (
              <div
                key={s.label}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontSize: 21,
                  fontWeight: 400,
                  color: '#111111',
                }}
              >
                <span
                  style={{
                    width: 20,
                    height: 20,
                    backgroundColor: color,
                    display: 'inline-block',
                    flexShrink: 0,
                  }}
                />
                <span>{s.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer source & optional attribution */}
      {(source || attribution) && (
        <div
          style={{
            marginTop: 22,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 20,
          }}
        >
          <div style={{ fontSize: 14, lineHeight: 1.4, color: '#6B7280' }}>{source}</div>
          {attribution && (
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: '#111111',
                whiteSpace: 'nowrap',
              }}
            >
              {attribution}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export interface HalftonePiePanelProps {
  palette: PaletteKey;
  percentage: number;
  caption: string;
  accentColor?: string;
  source?: string;
}

export function HalftonePiePanel({
  palette,
  percentage,
  caption,
  accentColor,
  source,
}: HalftonePiePanelProps) {
  const theme = PALETTES[palette];
  const fill = accentColor ?? theme.accent;
  const clamped = Math.max(0, Math.min(100, percentage));

  // Clockwise arc starting at 12 o'clock (-90 deg)
  const r = 258;
  const cx = 276;
  const cy = 276;
  const angleRad = ((clamped / 100) * 360 - 90) * (Math.PI / 180);
  const endX = cx + r * Math.cos(angleRad);
  const endY = cy + r * Math.sin(angleRad);
  const largeArc = clamped > 50 ? 1 : 0;
  const sectorPath =
    clamped >= 100
      ? `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx - 0.01} ${cy - r} Z`
      : `M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 ${largeArc} 1 ${endX} ${endY} Z`;

  const patternId = `halftone-stipple-${clamped}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Legend header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: 18,
          marginBottom: 26,
        }}
      >
        <span
          style={{
            width: 30,
            height: 30,
            backgroundColor: fill,
            display: 'inline-block',
            marginTop: 6,
            flexShrink: 0,
          }}
        />
        <div
          style={{
            fontSize: 34,
            fontWeight: 400,
            lineHeight: 1.24,
            letterSpacing: '-0.02em',
            color: '#0A0A0A',
          }}
        >
          {caption}
        </div>
      </div>

      {/* Rounded gray inner plot window */}
      <RoundedPlotBox style={{ flex: 1, minHeight: 590, padding: 18 }}>
        <svg width={552} height={552} viewBox="0 0 552 552">
          <defs>
            <pattern
              id={patternId}
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
            >
              <rect width="8" height="8" fill="#FFFFFF" />
              <circle cx="2" cy="2" r="1.45" fill="#1F2937" />
              <circle cx="6" cy="6" r="1.45" fill="#1F2937" />
            </pattern>
          </defs>
          {/* Halftone remainder circle */}
          <circle cx={cx} cy={cy} r={r} fill={`url(#${patternId})`} />
          {/* Solid accent primary sector */}
          {clamped > 0 && <path d={sectorPath} fill={fill} />}
          {/* Oversized centered percentage */}
          <text
            x={cx}
            y={cy + 62}
            textAnchor="middle"
            style={{
              fontFamily: FONTS.sans,
              fontSize: 176,
              fontWeight: 600,
              fill: '#0A0A0A',
              letterSpacing: '-0.035em',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {percentage}%
          </text>
        </svg>
        {source && (
          <div
            style={{
              position: 'absolute',
              right: 22,
              bottom: 16,
              fontFamily: FONTS.mono,
              fontSize: 13,
              color: '#6B7280',
              letterSpacing: '0.04em',
            }}
          >
            {source}
          </div>
        )}
      </RoundedPlotBox>
    </div>
  );
}

export interface ChecklistPanelProps {
  items: string[];
}

export function ChecklistPanel({ items }: ChecklistPanelProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <div
            key={`${item}-${idx}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 24,
            }}
          >
            {/* Sharp hollow box with break-out bold checkmark */}
            <div style={{ width: 44, height: 44, flexShrink: 0, position: 'relative' }}>
              <svg width="46" height="46" viewBox="0 0 46 46" style={{ overflow: 'visible' }}>
                <rect
                  x="3"
                  y="8"
                  width="34"
                  height="34"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="3.4"
                />
                <path
                  d="M 11 24 L 19.5 33 L 41 4"
                  fill="none"
                  stroke="#0A0A0A"
                  strokeWidth="4.6"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                />
              </svg>
            </div>
            {/* Text column with dotted rule aligned strictly to text left edge */}
            <div
              style={{
                flex: 1,
                paddingTop: 30,
                paddingBottom: 30,
                borderBottom: isLast ? 'none' : '1.5px dotted #444444',
                fontSize: 37,
                fontWeight: 400,
                lineHeight: 1.24,
                letterSpacing: '-0.02em',
                color: '#0A0A0A',
              }}
            >
              {item}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export interface EditorialQuotePanelProps {
  roleLabel: string;
  metaLabel?: string;
  tags?: string[];
  quoteTitle?: string;
  excerpt: string;
  footnote?: string;
}

export function EditorialQuotePanel({
  roleLabel,
  metaLabel,
  tags = [],
  quoteTitle,
  excerpt,
  footnote,
}: EditorialQuotePanelProps) {
  return (
    <div style={{ fontFamily: FONTS.sans, color: '#0A0A0A' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          borderBottom: '1.5px solid #E5E7EB',
          paddingBottom: 18,
          marginBottom: 22,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.mono,
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#0A0A0A',
          }}
        >
          {roleLabel}
        </div>
        {metaLabel && (
          <div style={{ fontFamily: FONTS.mono, fontSize: 15, color: '#6B7280' }}>
            {metaLabel}
          </div>
        )}
      </div>

      {tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 24 }}>
          {tags.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                fontWeight: 500,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                padding: '6px 12px',
                border: '1.5px solid #0A0A0A',
                color: '#0A0A0A',
              }}
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {quoteTitle && (
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            lineHeight: 1.22,
            letterSpacing: '-0.02em',
            marginBottom: 18,
          }}
        >
          {quoteTitle}
        </div>
      )}

      <p
        style={{
          margin: 0,
          fontSize: 28,
          fontWeight: 400,
          lineHeight: 1.48,
          letterSpacing: '-0.01em',
          color: '#1F2937',
        }}
      >
        “{excerpt}”
      </p>

      {footnote && (
        <div
          style={{
            marginTop: 28,
            paddingTop: 18,
            borderTop: '1.5px dotted #9CA3AF',
            fontFamily: FONTS.mono,
            fontSize: 15,
            color: '#6B7280',
          }}
        >
          {footnote}
        </div>
      )}
    </div>
  );
}
