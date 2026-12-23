import React from 'react';
import { COLORS, EditorialLang, FONTS } from './tokens';

export interface SerifHeadlineProps {
  children: React.ReactNode;
  size?: number;
  lineHeight?: number;
  weight?: 500 | 600 | 700;
  color?: string;
  align?: 'left' | 'center';
  lang?: EditorialLang;
  style?: React.CSSProperties;
}

export function SerifHeadline({
  children,
  size = 74,
  lineHeight = 1.07,
  weight = 700,
  color = COLORS.ink,
  align = 'left',
  lang = 'en',
  style,
}: SerifHeadlineProps) {
  return (
    <h1
      style={{
        fontFamily: FONTS.serif[lang],
        fontSize: size,
        fontWeight: weight,
        lineHeight: lang === 'zh' ? Math.max(lineHeight, 1.22) : lineHeight,
        letterSpacing: lang === 'zh' ? '-0.01em' : '-0.023em',
        color,
        textAlign: align,
        fontOpticalSizing: 'auto',
        ...style,
      }}
    >
      {children}
    </h1>
  );
}

export interface CondensedHeadlineProps {
  children: React.ReactNode;
  size?: number;
  lineHeight?: number;
  color?: string;
  align?: 'left' | 'center';
  lang?: EditorialLang;
  style?: React.CSSProperties;
}

export function CondensedHeadline({
  children,
  size = 100,
  lineHeight = 0.94,
  color = COLORS.ink,
  align = 'left',
  lang = 'en',
  style,
}: CondensedHeadlineProps) {
  return (
    <h1
      style={{
        fontFamily: FONTS.condensed[lang],
        fontSize: size,
        fontWeight: 800,
        lineHeight: lang === 'zh' ? 1.14 : lineHeight,
        letterSpacing: lang === 'zh' ? '0.01em' : '-0.01em',
        textTransform: 'uppercase',
        color,
        textAlign: align,
        ...style,
      }}
    >
      {children}
    </h1>
  );
}

export interface SansHeadlineProps {
  children: React.ReactNode;
  size?: number;
  lineHeight?: number;
  color?: string;
  lang?: EditorialLang;
  style?: React.CSSProperties;
}

export function SansHeadline({
  children,
  size = 62,
  lineHeight = 1.06,
  color = COLORS.ink,
  lang = 'en',
  style,
}: SansHeadlineProps) {
  return (
    <h2
      style={{
        fontFamily: FONTS.sans[lang],
        fontSize: size,
        fontWeight: 700,
        lineHeight: lang === 'zh' ? 1.22 : lineHeight,
        letterSpacing: '-0.026em',
        color,
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

export interface LeadInTextProps {
  children: React.ReactNode;
  size?: number;
  color?: string;
  lang?: EditorialLang;
  style?: React.CSSProperties;
}

export function LeadInText({
  children,
  size = 44,
  color = COLORS.inkBody,
  lang = 'en',
  style,
}: LeadInTextProps) {
  return (
    <p
      style={{
        fontFamily: FONTS.sans[lang],
        fontSize: size,
        fontWeight: 400,
        lineHeight: lang === 'zh' ? 1.5 : 1.34,
        letterSpacing: '-0.012em',
        color,
        ...style,
      }}
    >
      {children}
    </p>
  );
}

export interface ProseBlockProps {
  paragraphs: React.ReactNode[];
  size?: number;
  gap?: number;
  color?: string;
  lang?: EditorialLang;
  style?: React.CSSProperties;
}

export function ProseBlock({
  paragraphs,
  size = 40,
  gap = 36,
  color = COLORS.inkBody,
  lang = 'en',
  style,
}: ProseBlockProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap,
        fontFamily: FONTS.sans[lang],
        fontSize: size,
        fontWeight: 400,
        lineHeight: lang === 'zh' ? 1.58 : 1.38,
        letterSpacing: lang === 'zh' ? '0em' : '-0.01em',
        color,
        ...style,
      }}
    >
      {paragraphs.map((p, idx) => (
        <p key={idx}>{p}</p>
      ))}
    </div>
  );
}

export interface DeckStatementProps {
  children: React.ReactNode;
  size?: number;
  color?: string;
  lang?: EditorialLang;
  style?: React.CSSProperties;
}

export function DeckStatement({
  children,
  size = 58,
  color = COLORS.ink,
  lang = 'en',
  style,
}: DeckStatementProps) {
  return (
    <p
      style={{
        fontFamily: FONTS.serif[lang],
        fontSize: size,
        fontWeight: 400,
        lineHeight: lang === 'zh' ? 1.36 : 1.18,
        letterSpacing: '-0.014em',
        color,
        textAlign: 'center',
        ...style,
      }}
    >
      {children}
    </p>
  );
}

export interface StructuredPoint {
  index: string;
  heading: string;
  detail: string;
}

export interface StructuredListProps {
  items: StructuredPoint[];
  lang?: EditorialLang;
}

export function StructuredList({ items, lang = 'en' }: StructuredListProps) {
  return (
    <ol
      style={{
        listStyle: 'none',
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {items.map((item, idx) => (
        <li
          key={item.index}
          style={{
            display: 'grid',
            gridTemplateColumns: '76px 1fr',
            gap: 20,
            padding: '30px 0',
            borderTop: idx === 0 ? `2px solid ${COLORS.rule}` : `1px solid ${COLORS.ruleSoft}`,
            borderBottom: idx === items.length - 1 ? `2px solid ${COLORS.rule}` : 'none',
          }}
        >
          <span
            style={{
              fontFamily: FONTS.serif[lang],
              fontSize: 44,
              fontWeight: 700,
              lineHeight: 1.05,
              color: COLORS.ink,
            }}
          >
            {item.index}
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              style={{
                fontFamily: FONTS.serif[lang],
                fontSize: 40,
                fontWeight: 700,
                lineHeight: 1.14,
                letterSpacing: '-0.018em',
                color: COLORS.ink,
              }}
            >
              {item.heading}
            </div>
            <div
              style={{
                fontFamily: FONTS.sans[lang],
                fontSize: 34,
                fontWeight: 400,
                lineHeight: lang === 'zh' ? 1.54 : 1.36,
                letterSpacing: '-0.01em',
                color: COLORS.inkBody,
              }}
            >
              {item.detail}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
