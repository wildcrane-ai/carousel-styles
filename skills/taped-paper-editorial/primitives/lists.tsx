import React from "react";
import { PalettePreset, PaperTone, TYPE, resolveSurface } from "./tokens";

export interface HaloBulletListProps {
  items: React.ReactNode[];
  palette: PalettePreset;
  tone: PaperTone;
  gap?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}

export const HaloBulletList: React.FC<HaloBulletListProps> = ({
  items,
  palette,
  tone,
  gap = 34,
  fontSize = TYPE.bullet.fontSize,
  style,
}) => {
  const surface = resolveSurface(palette, tone);
  const dotTopOffset = Math.round((fontSize * TYPE.bullet.lineHeight - 28) / 2);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap,
        ...style,
      }}
    >
      {items.map((item, idx) => (
        <div
          key={idx}
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 28,
              height: 28,
              minWidth: 28,
              borderRadius: "50%",
              backgroundColor: surface.haloOuter,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: dotTopOffset,
            }}
          >
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                backgroundColor: surface.haloInner,
              }}
            />
          </div>
          <div
            style={{
              ...TYPE.bullet,
              fontSize,
              margin: 0,
              flex: 1,
            }}
          >
            {item}
          </div>
        </div>
      ))}
    </div>
  );
};

export interface ConnectedTimelineListProps {
  items: React.ReactNode[];
  palette: PalettePreset;
  tone: PaperTone;
  gap?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}

export const ConnectedTimelineList: React.FC<ConnectedTimelineListProps> = ({
  items,
  palette,
  tone,
  gap = 46,
  fontSize = TYPE.bullet.fontSize,
  style,
}) => {
  const surface = resolveSurface(palette, tone);
  const dotSize = 28;
  const dotTopOffset = Math.round((fontSize * TYPE.bullet.lineHeight - dotSize) / 2);
  const dotCenterY = dotTopOffset + dotSize / 2;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        ...style,
      }}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <div
            key={idx}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "flex-start",
              gap: 24,
              paddingBottom: isLast ? 0 : gap,
            }}
          >
            {/* Vertical connector running from this dot center to the next dot center */}
            {!isLast && (
              <div
                style={{
                  position: "absolute",
                  left: dotSize / 2 - 0.75,
                  top: dotCenterY,
                  bottom: -dotCenterY,
                  width: 1.5,
                  backgroundColor: surface.timelineLine,
                }}
              />
            )}
            <div
              style={{
                position: "relative",
                zIndex: 2,
                width: dotSize,
                height: dotSize,
                minWidth: dotSize,
                borderRadius: "50%",
                backgroundColor: surface.haloOuter,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: dotTopOffset,
              }}
            >
              <div
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: "50%",
                  backgroundColor: surface.haloInner,
                }}
              />
            </div>
            <div
              style={{
                ...TYPE.bullet,
                fontSize,
                margin: 0,
                flex: 1,
              }}
            >
              {item}
            </div>
          </div>
        );
      })}
    </div>
  );
};
