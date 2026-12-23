import React from "react";
import { COLORS, FONTS, LAYOUT } from "./tokens";
import { easeOutCubic, progress, steppedIndex, typewriterCount } from "./motion";

/**
 * Deterministic organic ink-erosion dissolve wrapper.
 * Uses an SVG fractalNoise alpha threshold mask so strokes materialize from
 * scattered darkroom ink speckles -> organically eroded glyphs -> 100% sharp text.
 * Once `p >= 0.99`, renders bare children with zero filter overhead.
 */
interface InkDissolveProps {
  t: number;
  startSec: number;
  endSec: number;
  id: string;
  seed?: number;
  baseFrequency?: string;
  children: React.ReactNode;
}

export const InkDissolve: React.FC<InkDissolveProps> = ({
  t,
  startSec,
  endSec,
  id,
  seed = 11,
  baseFrequency = "0.048 0.068",
  children,
}) => {
  const p = progress(t, startSec, endSec);
  if (p <= 0) {
    return <div style={{ opacity: 0 }}>{children}</div>;
  }
  if (p >= 0.99) {
    return <div>{children}</div>;
  }

  // Steep linear threshold ramp over fractalNoise alpha (~[0.15, 0.85]):
  // early p shows sparse crisp white speckles; mid p shows organic patchy strokes.
  const eased = Math.pow(p, 0.85);
  const slope = 9.2;
  const intercept = -7.9 + eased * 8.95;
  const filterId = `dem-dissolve-${id}`;

  return (
    <div style={{ position: "relative" }}>
      <svg
        aria-hidden="true"
        width={0}
        height={0}
        style={{ position: "absolute", pointerEvents: "none" }}
      >
        <defs>
          <filter id={filterId} x="-6%" y="-10%" width="112%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency={baseFrequency}
              numOctaves={3}
              seed={seed}
              result="noise"
            />
            <feComponentTransfer in="noise" result="mask">
              <feFuncA type="linear" slope={slope} intercept={intercept.toFixed(3)} />
            </feComponentTransfer>
            <feComposite in="SourceGraphic" in2="mask" operator="in" />
          </filter>
        </defs>
      </svg>
      <div style={{ filter: `url(#${filterId})` }}>{children}</div>
    </div>
  );
};

interface CondensedLineProps {
  children: React.ReactNode;
  size: number;
  scaleX?: number;
  weight?: 700 | 900;
  letterSpacing?: string;
  lineHeight?: number;
  color?: string;
  align?: "left" | "center" | "right";
  style?: React.CSSProperties;
}

export const CondensedLine: React.FC<CondensedLineProps> = ({
  children,
  size,
  scaleX = 0.62,
  weight = 900,
  letterSpacing = "0.01em",
  lineHeight = 1.04,
  color = COLORS.inkPure,
  align = "left",
  style,
}) => {
  const origin =
    align === "right" ? "right center" : align === "center" ? "center center" : "left center";
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: FONTS.serif,
        fontWeight: weight,
        fontSize: size,
        lineHeight,
        letterSpacing,
        color,
        transform: `scaleX(${scaleX})`,
        transformOrigin: origin,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
};

interface HandwrittenTagProps {
  text: string;
  quoted?: boolean;
  t?: number;
  startSec?: number;
  durationSec?: number;
  size?: number;
  echoCount?: number;
  uppercase?: boolean;
  align?: "left" | "center";
  dissolve?: boolean;
  style?: React.CSSProperties;
}

export const HandwrittenTag: React.FC<HandwrittenTagProps> = ({
  text,
  quoted = true,
  t = 5,
  startSec = 0.18,
  durationSec = 0.72,
  size = 54,
  echoCount = 0,
  uppercase = false,
  align = "left",
  dissolve = true,
  style,
}) => {
  const label = quoted ? `“${text}”` : text;
  const echoes = Array.from({ length: echoCount });
  const wipeP = easeOutCubic(progress(t, startSec, startSec + durationSec));
  const clipRight = ((1 - wipeP) * 100).toFixed(2);
  const tagId = text.replace(/[^a-zA-Z0-9]/g, "").slice(0, 12) || "tag";

  const mainContent = (
    <div
      style={{
        fontFamily: FONTS.script,
        fontWeight: 400,
        fontSize: size,
        lineHeight: 1.12,
        color: COLORS.inkKicker,
        letterSpacing: uppercase ? "0.06em" : "0.01em",
        textTransform: uppercase ? "uppercase" : "none",
        transform: "skewX(-4deg)",
        clipPath: wipeP >= 0.995 ? undefined : `inset(-12% ${clipRight}% -12% -6%)`,
        textShadow: "0 2px 14px rgba(0,0,0,0.48)",
      }}
    >
      {label}
    </div>
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        ...style,
      }}
    >
      {dissolve ? (
        <InkDissolve
          t={t}
          startSec={startSec}
          endSec={startSec + durationSec * 0.95}
          id={`tag-${tagId}`}
          seed={19}
          baseFrequency="0.065 0.085"
        >
          {mainContent}
        </InkDissolve>
      ) : (
        <div style={{ opacity: wipeP }}>{mainContent}</div>
      )}

      {echoes.map((_, idx) => {
        const ep = easeOutCubic(
          progress(t, startSec + 0.18 * (idx + 1), startSec + 0.18 * (idx + 1) + 0.5)
        );
        const factor = 1 - (idx + 1) * 0.16;
        const baseAlpha = Math.max(0.08, 0.42 - idx * 0.16);
        return (
          <div
            key={idx}
            style={{
              fontFamily: FONTS.script,
              fontWeight: 400,
              fontSize: Math.round(size * factor),
              lineHeight: 1.12,
              marginTop: 4,
              color: COLORS.inkKicker,
              letterSpacing: uppercase ? "0.06em" : "0.01em",
              textTransform: uppercase ? "uppercase" : "none",
              transform: "skewX(-4deg)",
              opacity: ep * baseAlpha,
            }}
          >
            {label}
          </div>
        );
      })}
    </div>
  );
};

interface PeachHighlightProps {
  children: React.ReactNode;
  t?: number;
  appearAt?: number;
  wipeDuration?: number;
  bracketed?: boolean;
  flicker?: boolean;
  roughEdge?: boolean;
  style?: React.CSSProperties;
}

/**
 * Dual-layer warm-peach highlighter with left-to-right marker wipe.
 * Base layer renders seamlessly in white with surrounding headline text;
 * Overlay layer wipes left-to-right (`clipPath: inset(0 R% 0 0)`), inverting
 * covered glyphs into dark charcoal `#121110` over `#F6D7C1` peach fill.
 */
export const PeachHighlight: React.FC<PeachHighlightProps> = ({
  children,
  t = 5,
  appearAt = 1.32,
  wipeDuration = 0.52,
  bracketed = false,
  flicker = false,
  roughEdge = true,
  style,
}) => {
  const rawWipe = easeOutCubic(progress(t, appearAt, appearAt + wipeDuration));
  const step = steppedIndex(t, 4);
  const pulseOff = flicker && rawWipe >= 0.99 && step % 10 === 7;
  const wipe = pulseOff ? 0 : rawWipe;
  const clipRight = ((1 - wipe) * 100).toFixed(2);
  const textNode = bracketed ? `[${children}]` : children;
  const edgeFilterId = `dem-peach-edge-${bracketed ? "b" : "p"}`;

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        padding: "0 10px 2px",
        margin: "0 2px",
        lineHeight: 1.14,
        verticalAlign: "baseline",
        ...style,
      }}
    >
      {roughEdge && (
        <svg
          aria-hidden="true"
          width={0}
          height={0}
          style={{ position: "absolute", pointerEvents: "none" }}
        >
          <defs>
            <filter id={edgeFilterId} x="-5%" y="-12%" width="110%" height="124%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.035 0.09"
                numOctaves={2}
                seed={7}
                result="edgeNoise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="edgeNoise"
                scale={3.6}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Base white text layer (dissolves smoothly with surrounding headline) */}
      <span
        style={{
          color: COLORS.inkPure,
          textShadow: "0 2px 16px rgba(0,0,0,0.45)",
        }}
      >
        {textNode}
      </span>

      {/* Left-to-right marker wipe layer */}
      {wipe > 0.005 && (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            padding: "0 10px 2px",
            lineHeight: 1.14,
            clipPath: wipe >= 0.995 ? undefined : `inset(-4% ${clipRight}% -4% -2%)`,
            pointerEvents: "none",
          }}
        >
          {/* Organic hand-brushed peach marker backing */}
          <span
            style={{
              position: "absolute",
              inset: "1px 0 0 0",
              backgroundColor: COLORS.accentPeach,
              borderRadius: 2,
              filter: roughEdge ? `url(#${edgeFilterId})` : undefined,
            }}
          />
          {/* Crisp dark ink text over peach marker */}
          <span
            style={{
              position: "relative",
              zIndex: 1,
              color: COLORS.accentPeachInk,
              textShadow: "none",
            }}
          >
            {textNode}
          </span>
        </span>
      )}
    </span>
  );
};

interface AsymmetricCoverLockupProps {
  t: number;
  topKicker: string;
  leftLine1: React.ReactNode;
  leftLine2: React.ReactNode;
  englishSubhead: string;
  heroWord: string;
  heroCaption: string;
  scale?: number;
  echoCount?: number;
  dissolve?: boolean;
}

export const AsymmetricCoverLockup: React.FC<AsymmetricCoverLockupProps> = ({
  t,
  topKicker,
  leftLine1,
  leftLine2,
  englishSubhead,
  heroWord,
  heroCaption,
  scale = 1,
  echoCount = 0,
  dissolve = true,
}) => {
  const heroChars = Array.from(heroWord).length;
  const heroSize = heroChars <= 2 ? 256 : 210;
  const heroScaleX = heroChars <= 2 ? 0.56 : 0.54;
  const heroVisualWidth = Math.round(heroSize * heroChars * heroScaleX + 20);

  const lockup = (
    <div
      style={{
        display: "inline-flex",
        alignItems: "flex-end",
        gap: 20,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          textAlign: "right",
        }}
      >
        <div style={{ marginBottom: 10 }}>
          <CondensedLine size={42} scaleX={0.76} weight={700} align="right" letterSpacing="0.04em">
            {topKicker}
          </CondensedLine>
        </div>
        <div style={{ marginBottom: 4 }}>
          <CondensedLine size={96} scaleX={0.72} weight={900} align="right" lineHeight={1.06}>
            {leftLine1}
          </CondensedLine>
        </div>
        <div>
          <CondensedLine size={96} scaleX={0.72} weight={900} align="right" lineHeight={1.06}>
            {leftLine2}
          </CondensedLine>
        </div>
        <div style={{ marginTop: 14 }}>
          <HandwrittenTag
            text={englishSubhead}
            quoted={false}
            t={t}
            startSec={0.45}
            durationSec={0.68}
            size={34}
            echoCount={echoCount}
            align="left"
            dissolve={dissolve}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          width: heroVisualWidth,
        }}
      >
        <CondensedLine
          size={heroSize}
          scaleX={heroScaleX}
          weight={900}
          align="left"
          lineHeight={0.96}
          letterSpacing="-0.02em"
        >
          {heroWord}
        </CondensedLine>
        <div style={{ marginTop: 14 }}>
          <CondensedLine size={40} scaleX={0.74} weight={700} align="left" letterSpacing="0.03em">
            {heroCaption}
          </CondensedLine>
        </div>
      </div>
    </div>
  );

  if (!dissolve) return lockup;
  return (
    <InkDissolve t={t} startSec={0.08} endSec={0.82} id={`cover-${scale}`} seed={23}>
      {lockup}
    </InkDissolve>
  );
};

interface EditorialQuoteProps {
  children: React.ReactNode;
  t: number;
  startSec?: number;
  endSec?: number;
  size?: number;
  dissolveSeed?: number;
  style?: React.CSSProperties;
}

export const EditorialQuote: React.FC<EditorialQuoteProps> = ({
  children,
  t,
  startSec = 0.25,
  endSec = 1.25,
  size = 66,
  dissolveSeed = 11,
  style,
}) => (
  <InkDissolve
    t={t}
    startSec={startSec}
    endSec={endSec}
    id={`quote-${dissolveSeed}`}
    seed={dissolveSeed}
    baseFrequency="0.045 0.064"
  >
    <h2
      style={{
        fontFamily: FONTS.serif,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.28,
        letterSpacing: "0.01em",
        color: COLORS.inkPure,
        textShadow: "0 2px 20px rgba(0,0,0,0.48)",
        ...style,
      }}
    >
      {children}
    </h2>
  </InkDissolve>
);

interface TypewriterBodyProps {
  text: string;
  t: number;
  startSec?: number;
  endSec?: number;
  size?: number;
  style?: React.CSSProperties;
}

export const TypewriterBody: React.FC<TypewriterBodyProps> = ({
  text,
  t,
  startSec = 0.15,
  endSec = 5.4,
  size = 27,
  style,
}) => {
  const chars = Array.from(text);
  const count = typewriterCount(chars.length, t, startSec, endSec);
  const visible = chars.slice(0, count).join("");
  const hidden = chars.slice(count).join("");

  return (
    <p
      style={{
        fontFamily: FONTS.sans,
        fontWeight: 400,
        fontSize: size,
        lineHeight: 1.72,
        letterSpacing: "0.02em",
        color: COLORS.inkBody,
        textShadow: "0 1px 12px rgba(0,0,0,0.52)",
        ...style,
      }}
    >
      <span>{visible}</span>
      <span style={{ opacity: 0 }}>{hidden}</span>
    </p>
  );
};

interface InteriorBlockProps {
  tag: string;
  quote: React.ReactNode;
  body: string;
  t: number;
  quoteSize?: number;
  bodyEndSec?: number;
  bottom?: number;
  dissolveSeed?: number;
}

export const InteriorBlock: React.FC<InteriorBlockProps> = ({
  tag,
  quote,
  body,
  t,
  quoteSize = 66,
  bodyEndSec = 5.4,
  bottom = LAYOUT.interiorBottom,
  dissolveSeed = 11,
}) => (
  <div
    style={{
      position: "absolute",
      left: LAYOUT.marginX,
      right: LAYOUT.marginRight,
      bottom,
      zIndex: 20,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
    }}
  >
    <HandwrittenTag text={tag} quoted t={t} startSec={0.18} durationSec={0.72} size={54} />
    <div style={{ height: 12 }} />
    <EditorialQuote t={t} startSec={0.28} endSec={1.26} size={quoteSize} dissolveSeed={dissolveSeed}>
      {quote}
    </EditorialQuote>
    <div style={{ height: 24 }} />
    <TypewriterBody text={body} t={t} startSec={0.15} endSec={bodyEndSec} size={27} />
  </div>
);

interface FramedVignetteProps {
  t: number;
  src?: string;
  children?: React.ReactNode;
}

export const FramedVignette: React.FC<FramedVignetteProps> = ({ t, src, children }) => {
  const scale = 1.0 + (t / 7.2) * 0.038;
  return (
    <div
      style={{
        position: "absolute",
        left: 178,
        top: 132,
        width: 724,
        height: 676,
        borderRadius: LAYOUT.vignetteRadius,
        overflow: "hidden",
        background: "#161615",
        boxShadow: "0 24px 64px rgba(0,0,0,0.55)",
        zIndex: 10,
      }}
    >
      {src ? (
        <img
          src={src}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale.toFixed(4)})`,
            filter: "grayscale(0.72) brightness(0.78) contrast(1.12)",
          }}
        />
      ) : (
        children
      )}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(10,10,9,0.06) 0%, rgba(10,10,9,0.20) 58%, rgba(10,10,9,0.84) 100%)",
        }}
      />
    </div>
  );
};

interface OutroEssayProps {
  t: number;
  thesis: string;
  paragraphs: string[];
  manifesto: string;
  top?: number;
}

export const OutroEssay: React.FC<OutroEssayProps> = ({
  t,
  thesis,
  paragraphs,
  manifesto,
  top = 532,
}) => {
  const pManifesto = easeOutCubic(progress(t, 2.2, 2.95));
  const manifestoClip = ((1 - pManifesto) * 100).toFixed(2);

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top,
        width: LAYOUT.outroColumnWidth,
        transform: "translateX(-50%)",
        zIndex: 20,
        textAlign: "left",
        fontFamily: FONTS.sans,
        fontWeight: 400,
        fontSize: 26,
        lineHeight: 1.88,
        letterSpacing: "0.025em",
        color: COLORS.inkEssay,
      }}
    >
      <div style={{ marginBottom: 40 }}>
        <InkDissolve t={t} startSec={0.55} endSec={1.35} id="outro-thesis" seed={31} baseFrequency="0.06 0.08">
          <p>{thesis}</p>
        </InkDissolve>
      </div>

      {paragraphs.map((para, idx) => {
        const start = 1.0 + idx * 0.45;
        return (
          <div key={idx} style={{ marginBottom: idx === paragraphs.length - 1 ? 48 : 34 }}>
            <InkDissolve
              t={t}
              startSec={start}
              endSec={start + 0.85}
              id={`outro-p${idx}`}
              seed={41 + idx * 7}
              baseFrequency="0.06 0.08"
            >
              <p>{para}</p>
            </InkDissolve>
          </div>
        );
      })}

      <p
        style={{
          fontFamily: FONTS.sans,
          fontWeight: 400,
          fontSize: 22,
          lineHeight: 1.4,
          letterSpacing: "0.11em",
          textTransform: "uppercase",
          color: COLORS.inkPure,
          clipPath: pManifesto >= 0.995 ? undefined : `inset(0 ${manifestoClip}% 0 0)`,
        }}
      >
        {manifesto}
      </p>
    </div>
  );
};
