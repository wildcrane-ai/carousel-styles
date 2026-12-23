import React from 'react';
import { ACCENTS, AccentKey, COLORS, EditorialLang, FONTS, GRID } from './tokens';

export interface MastheadProps {
  left: string;
  right: string;
  tone?: 'dark' | 'light';
  boldRight?: boolean;
  lang?: EditorialLang;
}

export function DoubleRuleMasthead({
  left,
  right,
  tone = 'dark',
  boldRight = false,
  lang = 'en',
}: MastheadProps) {
  const ink = tone === 'light' ? COLORS.white : COLORS.ink;
  const rule = tone === 'light' ? COLORS.whiteRule : COLORS.rule;
  return (
    <header
      style={{
        width: '100%',
        borderTop: `${GRID.ruleWeight}px solid ${rule}`,
        borderBottom: `${GRID.ruleWeight}px solid ${rule}`,
        padding: '10px 0 9px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: FONTS.sans[lang],
        fontSize: 22,
        lineHeight: 1.1,
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
        color: ink,
      }}
    >
      <span style={{ fontWeight: 500 }}>{left}</span>
      <span style={{ fontWeight: boldRight ? 700 : 500 }}>{right}</span>
    </header>
  );
}

export function SingleRuleMasthead({
  left,
  right,
  tone = 'dark',
  boldRight = true,
  lang = 'en',
}: MastheadProps) {
  const ink = tone === 'light' ? COLORS.white : COLORS.ink;
  const rule = tone === 'light' ? COLORS.whiteRule : COLORS.rule;
  return (
    <header
      style={{
        width: '100%',
        borderBottom: `${GRID.ruleWeight}px solid ${rule}`,
        paddingBottom: 11,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        fontFamily: FONTS.sans[lang],
        fontSize: 21,
        lineHeight: 1.1,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        color: ink,
      }}
    >
      <span style={{ fontWeight: 500 }}>{left}</span>
      <span style={{ fontWeight: boldRight ? 700 : 500 }}>{right}</span>
    </header>
  );
}

export interface ClosingRuleFooterProps {
  tone?: 'dark' | 'light';
  showMark?: boolean;
  showSwipeArrow?: boolean;
  note?: string;
  lang?: EditorialLang;
}

export function ClosingRuleFooter({
  tone = 'dark',
  showMark = true,
  showSwipeArrow = false,
  note,
  lang = 'en',
}: ClosingRuleFooterProps) {
  const stroke = tone === 'light' ? COLORS.whiteRule : COLORS.rule;
  const ink = tone === 'light' ? COLORS.whiteSoft : COLORS.inkMuted;
  return (
    <footer
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 18,
      }}
    >
      <div style={{ flex: 1, height: GRID.ruleWeight, backgroundColor: stroke }} />
      {note && (
        <span
          style={{
            fontFamily: FONTS.sans[lang],
            fontSize: 16,
            fontWeight: 500,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            color: ink,
            whiteSpace: 'nowrap',
          }}
        >
          {note}
        </span>
      )}
      {showSwipeArrow && (
        <svg
          width="74"
          height="38"
          viewBox="0 0 74 38"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <path
            d="M4 14.5 L42 13.5 L41.5 5.5 L69 19.5 L41.5 33 L42 24.5 L4 24.5 Z"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M11 21 L39 20.5 M45 12 L45 27 M52 15 L52 24"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.7"
          />
        </svg>
      )}
      {showMark && !showSwipeArrow && (
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: 0 }}
        >
          <path
            d="M16 4 L27 16 L16 28 L5 16 Z"
            stroke={stroke}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M16 4 L16 28" stroke={stroke} strokeWidth="1.6" />
          <circle cx="16" cy="16" r="3" fill={stroke} />
        </svg>
      )}
    </footer>
  );
}

export interface DualCreditsProps {
  left?: string;
  right?: string;
  tone?: 'dark' | 'light';
  lang?: EditorialLang;
}

export function DualCredits({ left, right, tone = 'dark', lang = 'en' }: DualCreditsProps) {
  const color = tone === 'light' ? COLORS.whiteSoft : COLORS.inkMuted;
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        gap: 24,
        fontFamily: FONTS.sans[lang],
        fontSize: 17,
        lineHeight: 1.3,
        fontWeight: 400,
        color,
      }}
    >
      <span>{left ?? ''}</span>
      <span style={{ textAlign: 'right' }}>{right ?? ''}</span>
    </div>
  );
}

export interface BrushHighlightProps {
  accent?: AccentKey;
  children: React.ReactNode;
}

export function BrushHighlight({ accent = 'tangerine', children }: BrushHighlightProps) {
  const fill = ACCENTS[accent].brush;
  const textInk = ACCENTS[accent].ink;
  const strokeSvg = `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100" preserveAspectRatio="none">
      <path d="M12 14 C85 8 190 10 388 12 L396 22 L384 31 L398 44 L388 58 L395 72 L381 86 C265 92 140 90 10 92 L2 76 L14 62 L3 46 L14 30 Z" fill="${fill}"/>
    </svg>`,
  )}")`;

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '4px 26px 6px 22px',
        marginRight: 12,
        backgroundImage: strokeSvg,
        backgroundSize: '100% 100%',
        backgroundRepeat: 'no-repeat',
        color: textInk,
      }}
    >
      {children}
    </span>
  );
}
