import React from 'react';
import { COLORS, FONTS, LAYOUT, ScriptMode, TYPE_SCALE } from './tokens';

interface BaseTextProps {
  script?: ScriptMode;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const CoverTitle: React.FC<
  BaseTextProps & { centered?: boolean; weight?: 300 | 400 }
> = ({ script = 'en', centered = false, weight = 300, children, style }) => {
  const scale = centered
    ? TYPE_SCALE[script].coverH1Centered
    : TYPE_SCALE[script].coverH1;
  return (
    <h1
      style={{
        fontFamily: FONTS[script].displaySerif,
        fontWeight: weight,
        fontSize: scale.fontSize,
        lineHeight: scale.lineHeight,
        letterSpacing: scale.letterSpacing,
        textAlign: centered ? 'center' : 'left',
        ...style,
      }}
    >
      {children}
    </h1>
  );
};

export const CoverBold: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <strong style={{ fontWeight: 700, ...style }}>{children}</strong>
);

export const CoverDeck: React.FC<
  BaseTextProps & { centered?: boolean }
> = ({ script = 'en', centered = false, children, style }) => {
  const scale = TYPE_SCALE[script].coverDeck;
  return (
    <p
      style={{
        fontFamily: FONTS[script].displaySerif,
        fontWeight: 400,
        fontStyle: script === 'en' ? 'italic' : 'normal',
        fontSize: scale.fontSize,
        lineHeight: scale.lineHeight,
        letterSpacing: scale.letterSpacing,
        textAlign: centered ? 'center' : 'left',
        ...style,
      }}
    >
      {children}
    </p>
  );
};

export const Byline: React.FC<{
  author: string;
  prefix?: string;
  script?: ScriptMode;
  centered?: boolean;
  style?: React.CSSProperties;
}> = ({ author, prefix = 'By', script = 'en', centered = false, style }) => {
  const scale = TYPE_SCALE[script].coverByline;
  return (
    <div
      style={{
        textAlign: centered ? 'center' : 'left',
        lineHeight: scale.lineHeight,
        ...style,
      }}
    >
      {prefix && (
        <span
          style={{
            fontFamily: FONTS[script].displaySerif,
            fontStyle: script === 'en' ? 'italic' : 'normal',
            fontWeight: 400,
            fontSize: scale.fontSize,
            marginRight: '0.28em',
          }}
        >
          {prefix}
        </span>
      )}
      <span
        style={{
          fontFamily: FONTS[script].condensedSans,
          fontWeight: 800,
          fontSize: scale.fontSize,
          letterSpacing: scale.letterSpacing,
          textTransform: 'uppercase',
        }}
      >
        {author}
      </span>
    </div>
  );
};

export const Prose: React.FC<
  BaseTextProps & { compact?: boolean; maxWidth?: number }
> = ({ script = 'en', compact = false, maxWidth = LAYOUT.proseMaxWidth, children, style }) => {
  const scale = compact ? TYPE_SCALE[script].proseCompact : TYPE_SCALE[script].prose;
  return (
    <p
      style={{
        fontFamily: FONTS[script].proseSerif,
        fontWeight: 400,
        fontSize: scale.fontSize,
        lineHeight: scale.lineHeight,
        letterSpacing: scale.letterSpacing,
        maxWidth,
        textAlign: 'left',
        ...style,
      }}
    >
      {children}
    </p>
  );
};

export const InlineBold: React.FC<BaseTextProps> = ({
  script = 'en',
  children,
  style,
}) => (
  <strong
    style={{
      fontFamily: FONTS[script].inlineSans,
      fontWeight: 700,
      fontSize: `${TYPE_SCALE[script].proseInlineScale}em`,
      letterSpacing: script === 'en' ? '-0.015em' : '0em',
      ...style,
    }}
  >
    {children}
  </strong>
);

export const Underline: React.FC<{
  variant?: 'prose' | 'display';
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ variant = 'prose', children, style }) => (
  <span
    style={{
      textDecorationLine: 'underline',
      textDecorationStyle: 'solid',
      textDecorationColor: 'currentColor',
      textDecorationThickness: variant === 'display' ? '3.2px' : '2.25px',
      textUnderlineOffset: variant === 'display' ? '7.5px' : '6px',
      textDecorationSkipInk: 'none',
      ...style,
    }}
  >
    {children}
  </span>
);

export const DisplayLead: React.FC<
  BaseTextProps & { maxWidth?: number }
> = ({ script = 'en', maxWidth = LAYOUT.proseMaxWidth, children, style }) => {
  const scale = TYPE_SCALE[script].displayLead;
  return (
    <p
      style={{
        fontFamily: FONTS[script].displaySerif,
        fontWeight: 300,
        fontSize: scale.fontSize,
        lineHeight: scale.lineHeight,
        letterSpacing: scale.letterSpacing,
        maxWidth,
        textAlign: 'left',
        fontOpticalSizing: 'auto',
        ...style,
      }}
    >
      {children}
    </p>
  );
};

export const PullQuoteText: React.FC<
  BaseTextProps & { maxWidth?: number }
> = ({ script = 'en', maxWidth = LAYOUT.proseMaxWidth, children, style }) => {
  const scale = TYPE_SCALE[script].pullQuote;
  return (
    <blockquote
      style={{
        fontFamily: FONTS[script].displaySerif,
        fontWeight: 300,
        fontSize: scale.fontSize,
        lineHeight: scale.lineHeight,
        letterSpacing: scale.letterSpacing,
        maxWidth,
        textAlign: 'left',
        fontOpticalSizing: 'auto',
        ...style,
      }}
    >
      {children}
    </blockquote>
  );
};

export const DisplayPunch: React.FC<BaseTextProps> = ({
  script = 'en',
  children,
  style,
}) => (
  <strong
    style={{
      fontFamily: FONTS[script].condensedSans,
      fontWeight: script === 'zh' ? 900 : 800,
      fontSize: `${TYPE_SCALE[script].displayPunchScale}em`,
      letterSpacing: script === 'en' ? '-0.005em' : '-0.02em',
      ...style,
    }}
  >
    {children}
  </strong>
);

export const NumberedHeading: React.FC<{
  index: number | string;
  title: string;
  script?: ScriptMode;
  style?: React.CSSProperties;
}> = ({ index, title, script = 'en', style }) => {
  const scale = TYPE_SCALE[script].numberedTitle;
  const label = typeof index === 'number' ? `${index}.` : index;
  return (
    <h2
      style={{
        fontFamily: FONTS[script].condensedSans,
        fontWeight: script === 'zh' ? 900 : 800,
        fontSize: scale.fontSize,
        lineHeight: scale.lineHeight,
        letterSpacing: scale.letterSpacing,
        textAlign: 'left',
        ...style,
      }}
    >
      <span style={{ color: COLORS.numeralAccent, marginRight: '0.2em' }}>
        {label}
      </span>
      <span style={{ color: COLORS.inkOnLight }}>{title}</span>
    </h2>
  );
};

export const PullQuoteMark: React.FC<{
  color?: string;
  width?: number;
  style?: React.CSSProperties;
}> = ({ color = COLORS.inkOnDark, width = 76, style }) => {
  const height = Math.round(width * 0.88);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 84 74"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block', ...style }}
    >
      <path
        d="M0 36C0 14.5 11.8 2.4 33.5 0L36 12.6C24.8 15 19.6 21.8 19 33H36V74H0V36ZM48 36C48 14.5 59.8 2.4 81.5 0L84 12.6C72.8 15 67.6 21.8 67 33H84V74H48V36Z"
        fill={color}
      />
    </svg>
  );
};

export const QuoteAttribution: React.FC<{
  name: string;
  source?: string;
  sourceItalic?: boolean;
  script?: ScriptMode;
  style?: React.CSSProperties;
}> = ({ name, source, sourceItalic = true, script = 'en', style }) => {
  const nameScale = TYPE_SCALE[script].quoteName;
  const sourceScale = TYPE_SCALE[script].quoteSource;
  return (
    <div style={{ textAlign: 'left', ...style }}>
      <div
        style={{
          fontFamily: FONTS[script].condensedSans,
          fontWeight: 800,
          fontSize: nameScale.fontSize,
          lineHeight: nameScale.lineHeight,
          letterSpacing: nameScale.letterSpacing,
          textTransform: 'uppercase',
        }}
      >
        {name}
      </div>
      {source && (
        <div
          style={{
            marginTop: 8,
            fontFamily: sourceItalic
              ? FONTS[script].displaySerif
              : FONTS[script].inlineSans,
            fontStyle: sourceItalic && script === 'en' ? 'italic' : 'normal',
            fontWeight: 400,
            fontSize: sourceScale.fontSize,
            lineHeight: sourceScale.lineHeight,
            letterSpacing: sourceScale.letterSpacing,
          }}
        >
          {source}
        </div>
      )}
    </div>
  );
};
