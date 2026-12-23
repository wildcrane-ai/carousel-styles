import React from 'react';
import './fonts.css';
import { COLORS, EditorialLang, FONTS, PaperSurface } from './tokens';
import { BROADSHEET_WASH_URI, NEWSPRINT_GRAIN_URI } from './textures';

export interface NewsprintPageProps {
  width?: number;
  height?: number;
  surface?: PaperSurface;
  lang?: EditorialLang;
  children?: React.ReactNode;
}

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
.np-page {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.np-page h1, .np-page h2, .np-page h3, .np-page p, .np-page ul, .np-page ol, .np-page blockquote {
  margin: 0;
}
.np-grain {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}
.np-content {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 2;
}
`;

export function NewsprintPage({
  width = 1080,
  height = 1440,
  surface = 'newsprint',
  lang = 'en',
  children,
}: NewsprintPageProps) {
  const isPhoto = surface === 'photo';
  const bgColor =
    surface === 'warmStock'
      ? COLORS.warmStock
      : surface === 'photo'
        ? '#141312'
        : COLORS.newsprint;

  return (
    <div
      className="np-page"
      lang={lang}
      data-surface={surface}
      style={{
        width,
        height,
        backgroundColor: bgColor,
        color: isPhoto ? COLORS.white : COLORS.ink,
        fontFamily: FONTS.sans[lang],
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS }} />
      {!isPhoto && (
        <div
          className="np-grain"
          aria-hidden="true"
          style={{
            backgroundImage: `url("${BROADSHEET_WASH_URI}"), url("${NEWSPRINT_GRAIN_URI}")`,
            backgroundSize: 'cover, 320px 320px',
            backgroundRepeat: 'no-repeat, repeat',
            mixBlendMode: 'multiply',
            opacity: surface === 'warmStock' ? 0.42 : 0.78,
          }}
        />
      )}
      <div className="np-content">{children}</div>
    </div>
  );
}
