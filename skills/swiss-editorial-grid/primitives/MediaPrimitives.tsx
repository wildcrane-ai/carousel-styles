import React from "react";
import { COLORS, RADIUS, SHADOW, SPACE, TYPE } from "./tokens";

export interface PhotoCardProps {
  src: string;
  alt: string;
  caption?: string;
  radius?: number;
  compactCaption?: boolean;
  scrim?: boolean;
  objectPosition?: string;
  style?: React.CSSProperties;
}

export function PhotoCard({
  src,
  alt,
  caption,
  radius = RADIUS.dualCard,
  compactCaption = false,
  scrim = true,
  objectPosition = "center",
  style,
}: PhotoCardProps) {
  const capStyle = compactCaption ? TYPE.cornerCaptionCompact : TYPE.cornerCaption;
  const insetX = compactCaption ? 18 : 28;
  const insetY = compactCaption ? 14 : 24;

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: radius,
        backgroundColor: "#141414",
        width: "100%",
        height: "100%",
        ...style,
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          display: "block",
        }}
      />
      {caption && scrim ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: COLORS.photoScrim,
            pointerEvents: "none",
          }}
        />
      ) : null}
      {caption ? (
        <div
          style={{
            position: "absolute",
            left: insetX,
            bottom: insetY,
            right: insetX,
            color: COLORS.photoInk,
            fontSize: capStyle.fontSize,
            fontWeight: 400,
            lineHeight: capStyle.lineHeight,
            letterSpacing: capStyle.letterSpacing,
          }}
        >
          {caption}
        </div>
      ) : null}
    </div>
  );
}

export interface DualCompareGridProps {
  orientation: "vertical" | "horizontal";
  first: Omit<PhotoCardProps, "radius" | "compactCaption">;
  second: Omit<PhotoCardProps, "radius" | "compactCaption">;
  gap?: number;
  style?: React.CSSProperties;
}

export function DualCompareGrid({
  orientation,
  first,
  second,
  gap = SPACE.lg,
  style,
}: DualCompareGridProps) {
  const isVertical = orientation === "vertical";
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: isVertical ? "1fr 1fr" : "1fr",
        gridTemplateRows: isVertical ? "1fr" : "1fr 1fr",
        gap,
        flex: 1,
        minHeight: 0,
        width: "100%",
        ...style,
      }}
    >
      <PhotoCard {...first} radius={RADIUS.dualCard} />
      <PhotoCard {...second} radius={RADIUS.dualCard} />
    </div>
  );
}

export interface MultiGridItem {
  src: string;
  alt: string;
  caption: string;
  compactCaption?: boolean;
  objectPosition?: string;
}

export interface MultiGrid23Props {
  topRow: [MultiGridItem, MultiGridItem];
  bottomRow: [MultiGridItem, MultiGridItem, MultiGridItem];
  gap?: number;
  style?: React.CSSProperties;
}

export function MultiGrid23({
  topRow,
  bottomRow,
  gap = SPACE.sm,
  style,
}: MultiGrid23Props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap,
        flex: 1,
        minHeight: 0,
        width: "100%",
        ...style,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap,
          flex: 1.24,
          minHeight: 0,
        }}
      >
        {topRow.map((item, idx) => (
          <PhotoCard
            key={idx}
            {...item}
            radius={RADIUS.gridTile}
            compactCaption={item.compactCaption ?? false}
          />
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap,
          flex: 1,
          minHeight: 0,
        }}
      >
        {bottomRow.map((item, idx) => (
          <PhotoCard
            key={idx}
            {...item}
            radius={RADIUS.gridTile}
            compactCaption={item.compactCaption ?? true}
          />
        ))}
      </div>
    </div>
  );
}

export interface CenteredStageProps {
  children: React.ReactNode;
  framed?: boolean;
  radius?: number;
  padding?: number | string;
  style?: React.CSSProperties;
}

export function CenteredStage({
  children,
  framed = false,
  radius,
  padding = 0,
  style,
}: CenteredStageProps) {
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: framed ? COLORS.canvas : "transparent",
        borderRadius: radius ?? (framed ? RADIUS.framedCard : RADIUS.stageCard),
        border: framed ? `1px solid ${COLORS.borderHairline}` : "none",
        boxShadow: framed ? SHADOW.framedCard : "none",
        padding,
        boxSizing: "border-box",
        width: "100%",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
