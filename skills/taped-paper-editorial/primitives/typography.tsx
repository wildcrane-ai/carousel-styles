import React from "react";
import { GRID, TYPE } from "./tokens";

export const Kicker: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      ...TYPE.kicker,
      textTransform: "uppercase",
      margin: 0,
      ...style,
    }}
  >
    {children}
  </div>
);

export const DisplayTitle: React.FC<{
  children: React.ReactNode;
  size?: number;
  weight?: 400 | 500;
  style?: React.CSSProperties;
}> = ({ children, size = TYPE.headline.fontSize, weight = 500, style }) => (
  <h1
    style={{
      ...TYPE.headline,
      fontSize: size,
      fontWeight: weight,
      margin: 0,
      ...style,
    }}
  >
    {children}
  </h1>
);

export const SubKicker: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      ...TYPE.subKicker,
      marginTop: 14,
      ...style,
    }}
  >
    {children}
  </div>
);

export const LeadCopy: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <p
    style={{
      ...TYPE.lead,
      margin: 0,
      ...style,
    }}
  >
    {children}
  </p>
);

export const SwipeArrow: React.FC<{
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({ color = "#FFFFFF", size = 68, style }) => (
  <svg
    width={size}
    height={Math.round(size * 0.68)}
    viewBox="0 0 64 44"
    fill="none"
    style={{ display: "block", ...style }}
  >
    <path
      d="M4 22H57M39 5L57 22L39 39"
      stroke={color}
      strokeWidth="5.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CoverLockup: React.FC<{
  title: React.ReactNode;
  titleSize?: number;
  bottom?: number;
  maxWidth?: number;
}> = ({ title, titleSize = TYPE.coverTitle.fontSize, bottom = 92, maxWidth = 840 }) => (
  <div
    style={{
      position: "absolute",
      left: GRID.marginX,
      bottom,
      maxWidth,
      color: "#FFFFFF",
    }}
  >
    <h1
      style={{
        ...TYPE.coverTitle,
        fontSize: titleSize,
        margin: 0,
        whiteSpace: "pre-line",
      }}
    >
      {title}
    </h1>
    <SwipeArrow style={{ marginTop: 26 }} />
  </div>
);
