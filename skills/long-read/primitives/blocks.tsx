import React from 'react';
import { COLORS, EditorialLang, FONTS, GRID, TYPE_SCALE } from './tokens';

export interface PhotoBackdropProps {
  src: string;
  alt?: string;
  objectPosition?: string;
  scrim?: string;
  /** Optional tiny top-center documentary photo credit (e.g., "Photo: Archive / Name"). */
  topCredit?: string;
  lang?: EditorialLang;
}

/** Full-bleed documentary photograph backdrop with dark editorial scrim for photo covers and dark-scrim closings. */
export function PhotoBackdrop({
  src,
  alt = '',
  objectPosition = 'center center',
  scrim = COLORS.photoScrim,
  topCredit,
  lang = 'en',
}: PhotoBackdropProps) {
  const c = TYPE_SCALE[lang].photoCredit;
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          display: 'block',
        }}
      />
      <div style={{ position: 'absolute', inset: 0, background: scrim }} />
      {topCredit ? (
        <div
          style={{
            position: 'absolute',
            top: 72,
            left: GRID.padX,
            right: GRID.padX,
            textAlign: 'center',
            fontFamily: FONTS[lang],
            fontSize: c.fontSize,
            lineHeight: c.lineHeight,
            letterSpacing: c.letterSpacing,
            fontWeight: c.fontWeight,
            color: COLORS.paperMuted,
          }}
        >
          {topCredit}
        </div>
      ) : null}
    </div>
  );
}

export interface PhotoSplitPanelProps {
  src: string;
  alt?: string;
  height: number | string;
  objectPosition?: string;
  overlayAttribution?: string[];
  padX?: number;
  lang?: EditorialLang;
}

/**
 * Full-bleed 0px-radius photograph panel for split editorial pages
 * (use either as top half or bottom half of a PaperPage).
 */
export function PhotoSplitPanel({
  src,
  alt = '',
  height,
  objectPosition = 'center center',
  overlayAttribution,
  padX = GRID.padX - 32,
  lang = 'en',
}: PhotoSplitPanelProps) {
  const f = TYPE_SCALE[lang].footnote;
  return (
    <div style={{ position: 'relative', width: '100%', height, flex: 'none', overflow: 'hidden' }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          display: 'block',
        }}
      />
      {overlayAttribution && overlayAttribution.length > 0 ? (
        <>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: COLORS.photoBottomScrim,
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: padX,
              right: padX,
              bottom: 30,
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
              fontSize: f.fontSize,
              lineHeight: 1.32,
              letterSpacing: '0.07em',
              fontWeight: 600,
              textTransform: 'uppercase',
              color: COLORS.paperInk,
            }}
          >
            {overlayAttribution.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

export interface HalftonePlateProps {
  src: string;
  alt?: string;
  height?: number;
  maxWidth?: number | string;
  style?: React.CSSProperties;
}

/**
 * Unboxed monochrome halftone/engraved architectural or subject cutout floating directly on grained paper.
 * Uses `mix-blend-mode: multiply` so white plate background dissolves cleanly into paper texture.
 */
export function HalftonePlate({
  src,
  alt = '',
  height = 460,
  maxWidth = '100%',
  style,
}: HalftonePlateProps) {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        ...style,
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          maxWidth,
          maxHeight: height,
          width: 'auto',
          height: 'auto',
          objectFit: 'contain',
          mixBlendMode: 'multiply',
          filter: 'grayscale(1) contrast(1.12)',
          display: 'block',
        }}
      />
    </div>
  );
}

export interface EditorialMapPlateProps {
  src: string;
  alt?: string;
  height?: number;
  caption?: React.ReactNode;
  lang?: EditorialLang;
  style?: React.CSSProperties;
}

/**
 * Minimal monochrome highlight map plate (light grey base regions + solid black highlighted regions)
 * floating directly on grained paper with zero borders or shadows.
 */
export function EditorialMapPlate({
  src,
  alt = '',
  height = 470,
  caption,
  lang = 'en',
  style,
}: EditorialMapPlateProps) {
  const t = TYPE_SCALE[lang].serifBody;
  const fontFamily = lang === 'zh' ? FONTS.serifZh : FONTS.serifEn;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22, ...style }}>
      <img
        src={src}
        alt={alt}
        style={{
          width: '100%',
          maxHeight: height,
          objectFit: 'contain',
          mixBlendMode: 'multiply',
          display: 'block',
        }}
      />
      {caption ? (
        <div
          style={{
            width: '100%',
            fontFamily,
            fontSize: t.fontSize - 3,
            lineHeight: t.lineHeight,
            color: COLORS.inkSoft,
          }}
        >
          {caption}
        </div>
      ) : null}
    </div>
  );
}

export interface EditorialRuleProps {
  strong?: boolean;
  dark?: boolean;
  margin?: string | number;
}

/** Crisp 1px print hairline divider for structured breakdowns and comparisons. */
export function EditorialRule({ strong = false, dark = false, margin = 0 }: EditorialRuleProps) {
  return (
    <div
      style={{
        width: '100%',
        height: 1,
        backgroundColor: dark
          ? COLORS.hairlineDark
          : strong
            ? COLORS.hairlineStrong
            : COLORS.hairline,
        margin,
        flex: 'none',
      }}
    />
  );
}

export interface BreakdownRowProps {
  index?: string;
  lead: React.ReactNode;
  detail: React.ReactNode;
  lang?: EditorialLang;
  showTopRule?: boolean;
  padY?: number;
}

/** Structured print-editorial breakdown row separated solely by 1px hairlines (no cards or boxes). */
export function BreakdownRow({
  index,
  lead,
  detail,
  lang = 'en',
  showTopRule = true,
  padY = 26,
}: BreakdownRowProps) {
  const body = TYPE_SCALE[lang].body;
  return (
    <div
      style={{
        borderTop: showTopRule ? `1px solid ${COLORS.hairline}` : 'none',
        paddingTop: padY,
        paddingBottom: padY,
        display: 'flex',
        gap: 28,
        alignItems: 'baseline',
      }}
    >
      {index ? (
        <div
          style={{
            width: 56,
            flex: 'none',
            fontSize: body.fontSize - 2,
            lineHeight: 1.3,
            fontWeight: 700,
            color: COLORS.muted,
          }}
        >
          {index}
        </div>
      ) : null}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div
          style={{
            fontSize: body.fontSize + 2,
            lineHeight: lang === 'zh' ? 1.35 : 1.2,
            fontWeight: 700,
            letterSpacing: lang === 'zh' ? '-0.01em' : '-0.02em',
          }}
        >
          {lead}
        </div>
        <div
          style={{
            fontSize: body.fontSize - 2,
            lineHeight: body.lineHeight,
            letterSpacing: body.letterSpacing,
            fontWeight: 400,
            color: COLORS.inkSoft,
          }}
        >
          {detail}
        </div>
      </div>
    </div>
  );
}

export interface ComparisonColumnsProps {
  leftHeading: string;
  rightHeading: string;
  leftItems: React.ReactNode[];
  rightItems: React.ReactNode[];
  lang?: EditorialLang;
}

/** Two-column typographic editorial comparison with row-aligned 1px hairline rules. */
export function ComparisonColumns({
  leftHeading,
  rightHeading,
  leftItems,
  rightItems,
  lang = 'en',
}: ComparisonColumnsProps) {
  const body = TYPE_SCALE[lang].body;
  const rowCount = Math.max(leftItems.length, rightItems.length);
  const colHeadingStyle: React.CSSProperties = {
    fontSize: lang === 'zh' ? 24 : 22,
    lineHeight: 1.25,
    fontWeight: 700,
    letterSpacing: lang === 'zh' ? '0.02em' : '-0.01em',
    paddingBottom: 16,
    borderBottom: `2px solid ${COLORS.ink}`,
  };
  const cellBase: React.CSSProperties = {
    fontSize: body.fontSize - 3,
    lineHeight: body.lineHeight,
    letterSpacing: body.letterSpacing,
    paddingTop: 18,
    paddingBottom: 18,
    borderBottom: `1px solid ${COLORS.hairline}`,
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 44 }}>
      <div style={{ ...colHeadingStyle, color: COLORS.muted, borderBottomColor: COLORS.hairlineStrong }}>
        {leftHeading}
      </div>
      <div style={colHeadingStyle}>{rightHeading}</div>
      {Array.from({ length: rowCount }).map((_, i) => {
        const isLast = i === rowCount - 1;
        const borderBottom = isLast ? 'none' : cellBase.borderBottom;
        return (
          <React.Fragment key={i}>
            <div style={{ ...cellBase, color: COLORS.inkSoft, borderBottom }}>
              {leftItems[i] ?? null}
            </div>
            <div style={{ ...cellBase, color: COLORS.ink, borderBottom }}>
              {rightItems[i] ?? null}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}
