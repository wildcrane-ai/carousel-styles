import React from 'react';
import { COLORS, FONT, LAYOUT, TYPE_SCALE, type Polarity } from './tokens';
import { Rule } from './Typography';

/**
 * Monochrome structured row separated by Swiss hairlines.
 * Works for timelines, checklists, parameter tables, or comparative breakdowns without generic SaaS cards.
 */
export function HairlineRow({
  leading,
  leadingWidth = 108,
  title,
  detail,
  trailing,
  theme = 'light',
  borderTop = true,
  borderBottom = false,
  strongRule = false,
  paddingY = 26,
  style,
}: {
  leading?: React.ReactNode;
  leadingWidth?: number;
  title: React.ReactNode;
  detail?: React.ReactNode;
  trailing?: React.ReactNode;
  theme?: Polarity;
  borderTop?: boolean;
  borderBottom?: boolean;
  strongRule?: boolean;
  paddingY?: number;
  style?: React.CSSProperties;
}) {
  const ruleColor = strongRule
    ? theme === 'light'
      ? COLORS.black
      : COLORS.white
    : theme === 'light'
      ? COLORS.hairlineOnLight
      : COLORS.hairlineOnDark;
  const ruleWidth = strongRule ? LAYOUT.ruleThickness : LAYOUT.subtleRuleThickness;
  const muted = theme === 'light' ? COLORS.mutedOnLight : COLORS.mutedOnDark;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: 28,
        paddingTop: paddingY,
        paddingBottom: paddingY,
        borderTop: borderTop ? `${ruleWidth}px solid ${ruleColor}` : undefined,
        borderBottom: borderBottom ? `${ruleWidth}px solid ${ruleColor}` : undefined,
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 28, flex: 1, minWidth: 0 }}>
        {leading !== undefined && (
          <div
            style={{
              fontSize: TYPE_SCALE.label,
              letterSpacing: FONT.labelLetterSpacing,
              color: muted,
              flexShrink: 0,
              minWidth: leadingWidth,
            }}
          >
            {leading}
          </div>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: TYPE_SCALE.body, letterSpacing: FONT.bodyLetterSpacing, lineHeight: 1.2 }}>
            {title}
          </div>
          {detail !== undefined && (
            <div
              style={{
                fontSize: TYPE_SCALE.label,
                letterSpacing: FONT.labelLetterSpacing,
                lineHeight: 1.32,
                color: muted,
                marginTop: 8,
              }}
            >
              {detail}
            </div>
          )}
        </div>
      </div>
      {trailing !== undefined && (
        <div
          style={{
            fontSize: TYPE_SCALE.body,
            letterSpacing: FONT.bodyLetterSpacing,
            flexShrink: 0,
            textAlign: 'right',
          }}
        >
          {trailing}
        </div>
      )}
    </div>
  );
}

/**
 * Pure monochrome ratio bar (0px corners, single-weight label + numeral).
 * Ideal for visualizing proportions, budgets, durations, or temperature scales within mono-howto grammar.
 */
export function MonoBar({
  label,
  valueLabel,
  percent,
  theme = 'light',
  barHeight = 14,
  mutedBar = false,
}: {
  label: string;
  valueLabel: string;
  /** Fill percentage from 0 to 100. */
  percent: number;
  theme?: Polarity;
  barHeight?: number;
  mutedBar?: boolean;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const track = theme === 'light' ? COLORS.hairlineOnLight : COLORS.hairlineOnDark;
  const fill = mutedBar
    ? theme === 'light'
      ? COLORS.mutedOnLight
      : COLORS.mutedOnDark
    : theme === 'light'
      ? COLORS.black
      : COLORS.white;
  const mutedText = theme === 'light' ? COLORS.mutedOnLight : COLORS.mutedOnDark;

  return (
    <div style={{ width: '100%' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: 14,
          fontSize: TYPE_SCALE.body - 4,
          letterSpacing: FONT.bodyLetterSpacing,
          lineHeight: 1.2,
        }}
      >
        <span>{label}</span>
        <span style={{ color: mutedBar ? mutedText : undefined }}>{valueLabel}</span>
      </div>
      <div style={{ width: '100%', height: barHeight, background: track, overflow: 'hidden' }}>
        <div style={{ width: `${clamped}%`, height: '100%', background: fill }} />
      </div>
    </div>
  );
}

/** Two-column Swiss split separated by a centered 3px vertical rule. */
export function SplitColumns({
  left,
  right,
  theme = 'dark',
  gap = 40,
  ruleHeight = 'auto',
  style,
}: {
  left: React.ReactNode;
  right: React.ReactNode;
  theme?: Polarity;
  gap?: number;
  ruleHeight?: number | string;
  style?: React.CSSProperties;
}) {
  const ruleColor = theme === 'dark' ? COLORS.white : COLORS.black;
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `1fr ${LAYOUT.ruleThickness}px 1fr`,
        columnGap: gap,
        alignItems: 'stretch',
        width: '100%',
        ...style,
      }}
    >
      <div style={{ minWidth: 0 }}>{left}</div>
      <Rule orientation="vertical" length={ruleHeight} color={ruleColor} style={{ alignSelf: 'stretch' }} />
      <div style={{ minWidth: 0 }}>{right}</div>
    </div>
  );
}
