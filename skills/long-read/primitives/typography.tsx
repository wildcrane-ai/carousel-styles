import React from 'react';
import { COLORS, EditorialLang, FONTS, GRID, TYPE_SCALE } from './tokens';

export interface CornerTagProps {
  label: string;
  lang?: EditorialLang;
  dark?: boolean;
  style?: React.CSSProperties;
}

/** Sharp 0px print-editorial corner tag (e.g., "观点", "深度", "news", "essay"). */
export function CornerTag({ label, lang = 'en', dark = false, style }: CornerTagProps) {
  const t = TYPE_SCALE[lang].tag;
  return (
    <span
      style={{
        display: 'inline-block',
        backgroundColor: dark ? COLORS.paperInk : COLORS.ink,
        color: dark ? COLORS.ink : COLORS.paperWhite,
        padding: '11px 30px',
        borderRadius: 0,
        fontSize: t.fontSize,
        lineHeight: t.lineHeight,
        letterSpacing: t.letterSpacing,
        fontWeight: t.fontWeight,
        ...style,
      }}
    >
      {label}
    </span>
  );
}

export interface RunningHeaderProps {
  title: string;
  /** "wrapped" for compact 2–3 line op-ed continuation headers; "inline" for single-line `Title //` feature headers. */
  variant?: 'wrapped' | 'inline';
  lang?: EditorialLang;
  dark?: boolean;
  maxWidth?: number;
  style?: React.CSSProperties;
}

/** Subtle top-left running title anchoring multi-slide op-eds and investigative dossiers without a black box. */
export function RunningHeader({
  title,
  variant = 'wrapped',
  lang = 'en',
  dark = false,
  maxWidth,
  style,
}: RunningHeaderProps) {
  const isInline = variant === 'inline';
  const t = isInline ? TYPE_SCALE[lang].runningHeaderInline : TYPE_SCALE[lang].runningHeader;
  const text = isInline ? `${title.replace(/\s*\/\/\s*$/, '')} //` : title;
  return (
    <div
      style={{
        fontSize: t.fontSize,
        lineHeight: t.lineHeight,
        letterSpacing: t.letterSpacing,
        fontWeight: t.fontWeight,
        color: dark ? COLORS.paperInk : COLORS.ink,
        maxWidth: maxWidth ?? (isInline ? '100%' : 300),
        ...style,
      }}
    >
      {text}
    </div>
  );
}

export interface SeriesKickerProps {
  lines: string[];
  meta?: string;
  lang?: EditorialLang;
  dark?: boolean;
  style?: React.CSSProperties;
}

/** Compact top-left series kicker & dateline (subtle alternative to CornerTag on editorial splits). */
export function SeriesKicker({
  lines,
  meta,
  lang = 'en',
  dark = false,
  style,
}: SeriesKickerProps) {
  const t = TYPE_SCALE[lang].kicker;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, ...style }}>
      {lines.map((line, i) => (
        <div
          key={i}
          style={{
            fontSize: t.fontSize,
            lineHeight: t.lineHeight,
            letterSpacing: t.letterSpacing,
            fontWeight: t.fontWeight,
            color: dark ? COLORS.paperInk : COLORS.ink,
          }}
        >
          {line}
        </div>
      ))}
      {meta ? (
        <div
          style={{
            marginTop: 4,
            fontSize: t.fontSize - 3,
            lineHeight: 1.3,
            fontWeight: 500,
            color: dark ? COLORS.paperMuted : COLORS.muted,
          }}
        >
          {meta}
        </div>
      ) : null}
    </div>
  );
}

export interface HeadlineProps {
  children: React.ReactNode;
  variant?: 'cover' | 'photo' | 'article' | 'statement';
  lang?: EditorialLang;
  align?: 'left' | 'center';
  style?: React.CSSProperties;
}

export function Headline({
  children,
  variant = 'article',
  lang = 'en',
  align = 'left',
  style,
}: HeadlineProps) {
  const scale =
    variant === 'cover'
      ? TYPE_SCALE[lang].coverDisplay
      : variant === 'photo'
        ? TYPE_SCALE[lang].photoDisplay
        : variant === 'statement'
          ? TYPE_SCALE[lang].statement
          : TYPE_SCALE[lang].headline;

  return (
    <h1
      style={{
        fontSize: scale.fontSize,
        lineHeight: scale.lineHeight,
        letterSpacing: scale.letterSpacing,
        fontWeight: scale.fontWeight,
        textAlign: align,
        ...style,
      }}
    >
      {children}
    </h1>
  );
}

export interface SubheadProps {
  children: React.ReactNode;
  lang?: EditorialLang;
  italicEn?: boolean;
  style?: React.CSSProperties;
}

/** Section subhead inside long-form pages. Never slants Chinese glyphs; allows subtle italic for English. */
export function Subhead({ children, lang = 'en', italicEn = false, style }: SubheadProps) {
  const t = TYPE_SCALE[lang].subhead;
  return (
    <h3
      style={{
        fontSize: t.fontSize,
        lineHeight: t.lineHeight,
        letterSpacing: t.letterSpacing,
        fontWeight: t.fontWeight,
        fontStyle: lang === 'en' && italicEn ? 'italic' : 'normal',
        ...style,
      }}
    >
      {children}
    </h3>
  );
}

export interface ProseProps {
  children: React.ReactNode;
  lang?: EditorialLang;
  /** Use bundled editorial serif (Source Serif 4 / Songti) for investigative feature & dossier body text. */
  serif?: boolean;
  /** Reflective italic emphasis for English prose; automatically stays upright in Chinese. */
  italicEn?: boolean;
  muted?: boolean;
  style?: React.CSSProperties;
}

export function Prose({
  children,
  lang = 'en',
  serif = false,
  italicEn = false,
  muted = false,
  style,
}: ProseProps) {
  const t = serif ? TYPE_SCALE[lang].serifBody : TYPE_SCALE[lang].body;
  const fontFamily = serif ? (lang === 'zh' ? FONTS.serifZh : FONTS.serifEn) : undefined;
  return (
    <p
      style={{
        fontFamily,
        fontSize: t.fontSize,
        lineHeight: t.lineHeight,
        letterSpacing: t.letterSpacing,
        fontWeight: t.fontWeight,
        fontStyle: lang === 'en' && italicEn ? 'italic' : 'normal',
        color: muted ? COLORS.muted : undefined,
        ...style,
      }}
    >
      {children}
    </p>
  );
}

export interface BulletListProps {
  items: React.ReactNode[];
  lang?: EditorialLang;
  serif?: boolean;
  /** Tighter investigative question-list spacing with deeper indent. */
  dense?: boolean;
  gap?: number;
  /** Optional reflective lead-in above a closing emphasis bullet (e.g., "Most importantly..."). */
  kicker?: React.ReactNode;
  closingItem?: React.ReactNode;
  style?: React.CSSProperties;
}

export function BulletList({
  items,
  lang = 'en',
  serif = false,
  dense = false,
  gap,
  kicker,
  closingItem,
  style,
}: BulletListProps) {
  const t = serif ? TYPE_SCALE[lang].serifBody : TYPE_SCALE[lang].body;
  const fontFamily = serif ? (lang === 'zh' ? FONTS.serifZh : FONTS.serifEn) : undefined;
  const rowGap = gap ?? (dense ? (lang === 'zh' ? 10 : 4) : lang === 'zh' ? 14 : 10);
  const listStyle: React.CSSProperties = {
    listStyleType: 'disc',
    paddingLeft: dense ? '1.35em' : '1.15em',
    display: 'flex',
    flexDirection: 'column',
    gap: rowGap,
    fontFamily,
    fontSize: dense && lang === 'en' ? t.fontSize - 2 : t.fontSize,
    lineHeight: dense && lang === 'en' ? 1.2 : t.lineHeight,
    letterSpacing: t.letterSpacing,
    fontWeight: t.fontWeight,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', ...style }}>
      <ul style={listStyle}>
        {items.map((item, i) => (
          <li key={i} style={{ paddingLeft: 4 }}>
            {item}
          </li>
        ))}
      </ul>
      {kicker ? (
        <div
          style={{
            marginTop: lang === 'zh' ? 30 : 28,
            fontFamily,
            fontSize: t.fontSize,
            lineHeight: t.lineHeight,
            letterSpacing: t.letterSpacing,
            fontStyle: lang === 'en' ? 'italic' : 'normal',
            fontWeight: lang === 'zh' ? 600 : 400,
          }}
        >
          {kicker}
        </div>
      ) : null}
      {closingItem ? (
        <ul
          style={{
            ...listStyle,
            marginTop: lang === 'zh' ? 14 : 12,
            fontWeight: 700,
            fontStyle: lang === 'en' ? 'italic' : 'normal',
          }}
        >
          <li style={{ paddingLeft: 4 }}>{closingItem}</li>
        </ul>
      ) : null}
    </div>
  );
}

export interface PullQuoteProps {
  quote: React.ReactNode;
  by?: string;
  /** "dark" for standalone dark/light pull-quote breathers; "inline" for oversized op-ed quotes embedded mid-essay. */
  variant?: 'dark' | 'inline';
  lang?: EditorialLang;
  byAlign?: 'left' | 'right';
  style?: React.CSSProperties;
}

export function PullQuote({
  quote,
  by,
  variant = 'dark',
  lang = 'en',
  byAlign = 'right',
  style,
}: PullQuoteProps) {
  const q = variant === 'inline' ? TYPE_SCALE[lang].inlineQuote : TYPE_SCALE[lang].quote;
  const lab = TYPE_SCALE[lang].label;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', ...style }}>
      <blockquote
        style={{
          fontSize: q.fontSize,
          lineHeight: q.lineHeight,
          letterSpacing: q.letterSpacing,
          fontWeight: q.fontWeight,
        }}
      >
        {quote}
      </blockquote>
      {by ? (
        <div
          style={{
            marginTop: lang === 'zh' ? 36 : 26,
            textAlign: byAlign,
            fontSize: lab.fontSize,
            lineHeight: lab.lineHeight,
            fontWeight: lab.fontWeight,
            opacity: 0.9,
          }}
        >
          {by}
        </div>
      ) : null}
    </div>
  );
}

export interface HairlineMetaStripProps {
  label?: string;
  value: React.ReactNode;
  lang?: EditorialLang;
  style?: React.CSSProperties;
}

/** Full-measure 0px-radius 1px hairline metadata strip for multi-entry dossiers (e.g., "Case: ..."). */
export function HairlineMetaStrip({ label, value, lang = 'en', style }: HairlineMetaStripProps) {
  const t = TYPE_SCALE[lang].metaStrip;
  const fontFamily = lang === 'zh' ? FONTS.serifZh : FONTS.serifEn;
  return (
    <div
      style={{
        width: '100%',
        border: `1px solid ${COLORS.hairlineSolid}`,
        borderRadius: 0,
        padding: lang === 'zh' ? '10px 16px' : '9px 15px 8px',
        fontFamily,
        fontSize: t.fontSize,
        lineHeight: t.lineHeight,
        letterSpacing: t.letterSpacing,
        fontWeight: t.fontWeight,
        fontStyle: lang === 'en' ? 'italic' : 'normal',
        color: COLORS.ink,
        ...style,
      }}
    >
      {label ? <span>{label} </span> : null}
      {value}
    </div>
  );
}

export interface DossierSectionProps {
  heading: string;
  children: React.ReactNode;
  lang?: EditorialLang;
  serif?: boolean;
  style?: React.CSSProperties;
}

/** Tight bold sans mini-section label paired with editorial serif prose for structured case-file slides. */
export function DossierSection({
  heading,
  children,
  lang = 'en',
  serif = true,
  style,
}: DossierSectionProps) {
  const h = TYPE_SCALE[lang].dossierLabel;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: lang === 'zh' ? 14 : 10, ...style }}>
      <div
        style={{
          fontFamily: FONTS[lang],
          fontSize: h.fontSize,
          lineHeight: h.lineHeight,
          letterSpacing: h.letterSpacing,
          fontWeight: h.fontWeight,
          color: COLORS.ink,
        }}
      >
        {heading}
      </div>
      <Prose lang={lang} serif={serif}>
        {children}
      </Prose>
    </div>
  );
}

export interface DossierEntryItem {
  lead: string;
  body: React.ReactNode;
}

export interface DossierEntryListProps {
  entries: DossierEntryItem[];
  lang?: EditorialLang;
  serif?: boolean;
  gap?: number;
  style?: React.CSSProperties;
}

/** Bullet-free bold-lead chronological or case archive list on grained paper. */
export function DossierEntryList({
  entries,
  lang = 'en',
  serif = true,
  gap,
  style,
}: DossierEntryListProps) {
  const rowGap = gap ?? (lang === 'zh' ? 24 : 22);
  const t = serif ? TYPE_SCALE[lang].serifBody : TYPE_SCALE[lang].body;
  const fontFamily = serif ? (lang === 'zh' ? FONTS.serifZh : FONTS.serifEn) : FONTS[lang];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: rowGap, ...style }}>
      {entries.map((entry, i) => (
        <p
          key={i}
          style={{
            fontFamily,
            fontSize: lang === 'en' ? t.fontSize - 1 : t.fontSize - 1,
            lineHeight: lang === 'zh' ? 1.52 : 1.24,
            letterSpacing: t.letterSpacing,
            fontWeight: 400,
            color: COLORS.ink,
          }}
        >
          <strong style={{ fontWeight: 700 }}>{entry.lead}</strong> {entry.body}
        </p>
      ))}
    </div>
  );
}

export interface MastheadProps {
  text: string;
  lang?: EditorialLang;
  style?: React.CSSProperties;
}

/** Wide-tracked small-caps editorial masthead centered directly beneath a statement cover title. */
export function Masthead({ text, lang = 'en', style }: MastheadProps) {
  const t = TYPE_SCALE[lang].masthead;
  return (
    <div
      style={{
        fontSize: t.fontSize,
        lineHeight: t.lineHeight,
        letterSpacing: t.letterSpacing,
        fontWeight: t.fontWeight,
        textTransform: 'uppercase',
        textAlign: 'center',
        paddingLeft: t.letterSpacing,
        ...style,
      }}
    >
      {text}
    </div>
  );
}

export interface BrandFooterProps {
  brand?: string;
  /** Optional co-publisher / partner wordmark rendered beside `brand` in investigative co-branded decks. */
  partner?: string;
  logoSrc?: string;
  source?: string;
  align?: 'right' | 'center' | 'left';
  /** Op-ed swipe mode: pins brand bottom-left and draws a crisp thin rightward arrow (`->`) bottom-right. */
  swipeArrow?: boolean;
  dark?: boolean;
  lang?: EditorialLang;
  bottom?: number;
  padX?: number;
}

/** Bottom editorial signature supporting classic right, centered photo-cover, co-branded, and op-ed swipe-arrow modes. */
export function BrandFooter({
  brand,
  partner,
  logoSrc,
  source,
  align = 'right',
  swipeArrow = false,
  dark = false,
  lang = 'en',
  bottom = 68,
  padX = GRID.padX,
}: BrandFooterProps) {
  const b = TYPE_SCALE[lang].brand;
  const f = TYPE_SCALE[lang].footnote;
  const hasSource = Boolean(source);
  const brandBottom = hasSource ? bottom + 26 : bottom;
  const fg = dark ? COLORS.paperInk : COLORS.ink;

  const signature = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      {partner ? (
        <span
          style={{
            fontSize: b.fontSize - 3,
            lineHeight: 1,
            letterSpacing: '0.02em',
            fontWeight: 800,
            textTransform: 'uppercase',
            opacity: 0.88,
          }}
        >
          {partner}
        </span>
      ) : null}
      {logoSrc ? (
        <img
          src={logoSrc}
          alt=""
          style={{ width: 32, height: 32, objectFit: 'contain', display: 'block' }}
        />
      ) : null}
      {brand ? (
        <span
          style={{
            fontSize: b.fontSize,
            lineHeight: b.lineHeight,
            letterSpacing: b.letterSpacing,
            fontWeight: b.fontWeight,
          }}
        >
          {brand}
        </span>
      ) : null}
    </div>
  );

  const effectiveAlign = swipeArrow ? 'left' : align;

  return (
    <>
      {(brand || partner || logoSrc || swipeArrow) ? (
        <div
          style={{
            position: 'absolute',
            left: effectiveAlign === 'center' ? 0 : padX,
            right: effectiveAlign === 'center' ? 0 : padX,
            bottom: brandBottom,
            display: 'flex',
            alignItems: 'center',
            justifyContent: swipeArrow
              ? 'space-between'
              : effectiveAlign === 'center'
                ? 'center'
                : effectiveAlign === 'left'
                  ? 'flex-start'
                  : 'flex-end',
            color: fg,
          }}
        >
          {signature}
          {swipeArrow ? (
            <svg
              width="42"
              height="20"
              viewBox="0 0 42 20"
              fill="none"
              aria-hidden="true"
              style={{ display: 'block', flex: 'none' }}
            >
              <line x1="0" y1="10" x2="39" y2="10" stroke={fg} strokeWidth="2.4" />
              <polyline
                points="30,2 39,10 30,18"
                stroke={fg}
                strokeWidth="2.4"
                strokeLinecap="square"
                strokeLinejoin="miter"
                fill="none"
              />
            </svg>
          ) : null}
        </div>
      ) : null}
      {source ? (
        <div
          style={{
            position: 'absolute',
            left: padX,
            right: padX,
            bottom: bottom - 22,
            textAlign: effectiveAlign === 'center' ? 'center' : 'right',
            fontSize: f.fontSize,
            lineHeight: f.lineHeight,
            letterSpacing: f.letterSpacing,
            fontWeight: f.fontWeight,
            textTransform: 'uppercase',
            color: dark ? COLORS.paperFoot : COLORS.footnote,
          }}
        >
          {source}
        </div>
      ) : null}
    </>
  );
}
