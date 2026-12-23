import React from 'react';
import './fonts.css';
import { COLORS, EditorialLang, FONTS, PaperTone } from './tokens';
import { SCAN_DARK_URI, SCAN_LIGHT_URI } from './textures';

export interface PaperPageProps {
  width?: number;
  height?: number;
  paper?: PaperTone;
  lang?: EditorialLang;
  /** Optional faint monochrome silhouette plate rendered diagonally behind feature/dossier text. */
  watermarkSrc?: string;
  watermarkOpacity?: number;
  watermarkStyle?: React.CSSProperties;
  children?: React.ReactNode;
}

const LIGHT_FLECK_SVG = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
    <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/></filter>
    <rect width="240" height="240" filter="url(#n)" opacity="0.22"/>
    <g fill="#4A4945" opacity="0.22">
      <circle cx="24" cy="41" r="0.85"/><circle cx="118" cy="19" r="0.7"/><circle cx="198" cy="63" r="0.9"/>
      <circle cx="67" cy="112" r="0.75"/><circle cx="152" cy="128" r="0.8"/><circle cx="38" cy="186" r="0.95"/>
      <circle cx="211" cy="174" r="0.7"/><circle cx="129" cy="214" r="0.85"/><circle cx="84" cy="229" r="0.65"/>
    </g>
  </svg>`
)}")`;

const DARK_FLECK_SVG = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
    <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/></filter>
    <rect width="240" height="240" filter="url(#n)" opacity="0.18"/>
    <g fill="#0A0A09" opacity="0.45">
      <circle cx="31" cy="28" r="1.0"/><circle cx="144" cy="54" r="0.85"/><circle cx="204" cy="118" r="1.1"/>
      <circle cx="72" cy="162" r="0.9"/><circle cx="168" cy="198" r="1.0"/><circle cx="48" cy="221" r="0.8"/>
    </g>
  </svg>`
)}")`;

const BASE_CSS = `
* { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}
.lr-page {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.lr-page h1, .lr-page h2, .lr-page h3, .lr-page p, .lr-page ul, .lr-page blockquote {
  margin: 0;
}
.lr-grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.lr-watermark {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}
.lr-content {
  position: relative;
  width: 100%;
  height: 100%;
}
`;

export function PaperPage({
  width = 1080,
  height = 1350,
  paper = 'grey',
  lang = 'en',
  watermarkSrc,
  watermarkOpacity = 0.055,
  watermarkStyle,
  children,
}: PaperPageProps) {
  const isDark = paper === 'charcoal';
  const baseBg =
    paper === 'white'
      ? COLORS.paperWhite
      : paper === 'charcoal'
        ? COLORS.paperCharcoal
        : COLORS.paperGrey;
  const inkColor = isDark ? COLORS.paperInk : COLORS.ink;

  const grainStyle: React.CSSProperties = isDark
    ? {
        backgroundImage: `url("${SCAN_DARK_URI}"), ${DARK_FLECK_SVG}`,
        backgroundSize: 'cover, 240px 240px',
        backgroundPosition: 'center, top left',
        backgroundRepeat: 'no-repeat, repeat',
        filter: 'brightness(0.84) contrast(1.16)',
        opacity: 0.94,
      }
    : {
        backgroundImage: `url("${SCAN_LIGHT_URI}"), ${LIGHT_FLECK_SVG}`,
        backgroundSize: 'cover, 240px 240px',
        backgroundPosition: 'center, top left',
        backgroundRepeat: 'no-repeat, repeat',
        mixBlendMode: 'multiply',
        opacity: paper === 'white' ? 0.58 : 0.92,
      };

  return (
    <div
      className="lr-page"
      lang={lang}
      data-paper={paper}
      style={{
        width,
        height,
        backgroundColor: baseBg,
        color: inkColor,
        fontFamily: FONTS[lang],
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS }} />
      <div className="lr-grain" aria-hidden="true" style={grainStyle} />
      {watermarkSrc && !isDark ? (
        <div className="lr-watermark" aria-hidden="true">
          <img
            src={watermarkSrc}
            alt=""
            style={{
              width: '122%',
              height: 'auto',
              objectFit: 'contain',
              filter: 'grayscale(1) contrast(1.3)',
              mixBlendMode: 'multiply',
              opacity: watermarkOpacity,
              transform: 'rotate(-28deg)',
              display: 'block',
              ...watermarkStyle,
            }}
          />
        </div>
      ) : null}
      <div className="lr-content">{children}</div>
    </div>
  );
}
