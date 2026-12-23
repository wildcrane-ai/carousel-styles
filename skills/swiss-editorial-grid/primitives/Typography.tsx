import React from "react";
import { COLORS, TYPE } from "./tokens";

export interface BrandWordmarkProps {
  primary: string;
  secondary?: string;
  tone?: "dark" | "light";
  size?: number;
  mark?: React.ReactNode;
  style?: React.CSSProperties;
}

export function BrandWordmark({
  primary,
  secondary,
  tone = "dark",
  size = TYPE.wordmark.fontSize,
  mark,
  style,
}: BrandWordmarkProps) {
  const color = tone === "light" ? COLORS.photoInk : COLORS.inkPrimary;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: Math.round(size * 0.28),
        color,
        fontSize: size,
        lineHeight: 1,
        letterSpacing: "-0.03em",
        ...style,
      }}
    >
      {mark ? (
        <span
          aria-hidden="true"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {mark}
        </span>
      ) : null}
      <span style={{ display: "inline-flex", alignItems: "baseline", gap: "0.08em" }}>
        <span style={{ fontWeight: 600 }}>{primary}</span>
        {secondary ? <span style={{ fontWeight: 400 }}>{secondary}</span> : null}
      </span>
    </div>
  );
}

export interface MonogramProps {
  text?: string;
  children?: React.ReactNode;
  tone?: "dark" | "light";
  size?: number;
  style?: React.CSSProperties;
}

export function BrandMonogram({
  text = "S",
  children,
  tone = "dark",
  size = 44,
  style,
}: MonogramProps) {
  const color = tone === "light" ? COLORS.photoInk : COLORS.inkPrimary;
  if (children) {
    return (
      <div
        aria-hidden="true"
        style={{
          display: "inline-flex",
          alignItems: "center",
          color,
          ...style,
        }}
      >
        {children}
      </div>
    );
  }
  return (
    <div
      aria-hidden="true"
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: size,
        height: size,
        padding: "0 10px",
        boxSizing: "border-box",
        border: `1.5px solid ${color}`,
        borderRadius: 10,
        color,
        fontSize: Math.round(size * 0.48),
        fontWeight: 400,
        lineHeight: 1,
        letterSpacing: "-0.02em",
        ...style,
      }}
    >
      {text}
    </div>
  );
}

export interface NumberedHeaderProps {
  index: string;
  title: string;
  size?: number;
  style?: React.CSSProperties;
}

export function NumberedHeader({
  index,
  title,
  size = TYPE.numberedHeaderZh.fontSize,
  style,
}: NumberedHeaderProps) {
  return (
    <h1
      style={{
        margin: 0,
        fontSize: size,
        fontWeight: 400,
        lineHeight: TYPE.numberedHeaderZh.lineHeight,
        letterSpacing: TYPE.numberedHeaderZh.letterSpacing,
        color: COLORS.inkPrimary,
        display: "flex",
        alignItems: "baseline",
        gap: "0.32em",
        ...style,
      }}
    >
      <span
        style={{
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "-0.04em",
          flexShrink: 0,
        }}
      >
        {index}
      </span>
      <span>{title}</span>
    </h1>
  );
}

export interface SplitHeaderProps {
  index: string;
  label: string;
  description: React.ReactNode;
  style?: React.CSSProperties;
}

export function SplitHeader({
  index,
  label,
  description,
  style,
}: SplitHeaderProps) {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        alignItems: "flex-start",
        ...style,
      }}
    >
      <div
        style={{
          width: "45%",
          paddingRight: 28,
          boxSizing: "border-box",
          fontSize: TYPE.splitHeaderZh.fontSize,
          fontWeight: 400,
          lineHeight: TYPE.splitHeaderZh.lineHeight,
          letterSpacing: "-0.015em",
          color: COLORS.inkMuted,
          display: "flex",
          gap: "0.35em",
        }}
      >
        <span style={{ fontVariantNumeric: "tabular-nums", letterSpacing: "-0.03em" }}>
          {index}
        </span>
        <span>{label}</span>
      </div>
      <div
        style={{
          width: "55%",
          fontSize: TYPE.splitHeaderZh.fontSize,
          fontWeight: 400,
          lineHeight: TYPE.splitHeaderZh.lineHeight,
          letterSpacing: TYPE.splitHeaderZh.letterSpacing,
          color: COLORS.inkPrimary,
          textWrap: "pretty",
        }}
      >
        {description}
      </div>
    </div>
  );
}

export interface SpecBlockProps {
  label: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export function SpecBlock({ label, children, style }: SpecBlockProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, ...style }}>
      <div
        style={{
          fontSize: TYPE.specKeyZh.fontSize,
          fontWeight: 400,
          lineHeight: TYPE.specKeyZh.lineHeight,
          color: COLORS.inkMuted,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: TYPE.specBodyZh.fontSize,
          fontWeight: 400,
          lineHeight: TYPE.specBodyZh.lineHeight,
          letterSpacing: TYPE.specBodyZh.letterSpacing,
          color: COLORS.inkPrimary,
          textWrap: "pretty",
        }}
      >
        {children}
      </div>
    </div>
  );
}
