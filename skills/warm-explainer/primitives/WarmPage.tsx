import React from 'react';
import './fonts.css';
import { COLORS, FONTS, GRID } from './tokens';
import { WARM_ENGINE_SCRIPT } from './engine-source';

export interface MarkerInkLayer {
  type: 'markerInk';
  points: [number, number][];
  width?: number;
  color?: string;
  seed?: number;
  start?: number;
  end?: number;
  fadeOutStart?: number;
  fadeOutEnd?: number;
  arrowSize?: number;
  segments?: number;
  layer?: 'under' | 'over';
}

export interface DashedFanLayer {
  type: 'dashedFan';
  originX?: number;
  originY?: number;
  endX?: number;
  direction?: 'right' | 'left';
  spreadY?: number;
  /** Radial bands distributed symmetrically (±) around originY; lo..hi are normalized distance from axis (0..1). */
  bands: Array<{ color: string; count: number; lo: number; hi: number }>;
  dash?: [number, number];
  lineWidth?: number;
  driftSpeed?: number;
  seed?: number;
  enterDuration?: number;
  fadeOutStart?: number;
  layer?: 'under' | 'over';
}

export interface TileGridLayer {
  type: 'tileGrid';
  mode: 'appear' | 'classify' | 'focus';
  items: Array<{ label: string; color: string; focus?: boolean }>;
  cols?: number;
  originX?: number;
  originY?: number;
  stepX?: number;
  stepY?: number;
  tileSize?: number;
  neutralColor?: string;
  fontSize?: number;
  labelOffsetY?: number;
  focusScale?: number;
  focusLabelOffsetY?: number;
  ghostScale?: number;
  ghostAlpha?: number;
  fadeOutStart?: number;
  layer?: 'under' | 'over';
}

export interface WatercolorBarsLayer {
  type: 'watercolorBars';
  items: Array<{
    label: string;
    value: number;
    valueLabel?: string;
    note?: string;
    color: string;
    focus?: boolean;
  }>;
  x?: number;
  y?: number;
  maxWidth?: number;
  barHeight?: number;
  rowStep?: number;
  maxValue?: number;
  labelSize?: number;
  ghostAlpha?: number;
  fadeOutStart?: number;
  layer?: 'under' | 'over';
}

export interface PrunedFunnelLayer {
  type: 'prunedFunnel';
  axisX: number[];
  centerY?: number;
  spreadY?: number;
  topY?: number;
  bottomY?: number;
  axisLabels: string[];
  counts: string[];
  groups: Array<{ count: number; endStage: number; color: string }>;
  phases?: Array<{ head: string; body: string; start: number; end: number }>;
  calloutId?: string;
  seed?: number;
  fadeOutStart?: number;
  layer?: 'under' | 'over';
}

export interface TileMosaicLayer {
  type: 'tileMosaic';
  pattern: string[];
  cx?: number;
  cy?: number;
  cellSize?: number;
  tileSize?: number;
  color?: string;
  seed?: number;
  enterStart?: number;
  exitStart?: number;
  layer?: 'under' | 'over';
}

export type CanvasLayer =
  | MarkerInkLayer
  | DashedFanLayer
  | TileGridLayer
  | WatercolorBarsLayer
  | PrunedFunnelLayer
  | TileMosaicLayer;

export interface FloatMarkMotion {
  id: string;
  x?: number;
  y?: number;
  enterStart?: number;
  enterEnd?: number;
  fadeOutStart?: number;
  driftX?: number;
  driftY?: number;
}

export interface TypeTextMotion {
  containerId: string;
  start?: number;
  end?: number;
  fadeOutStart?: number;
}

export interface RevealCardMotion {
  id: string;
  start: number;
  end: number;
  fadeOutStart?: number;
}

export interface WarmSceneConfig {
  layers?: CanvasLayer[];
  floatMarks?: FloatMarkMotion[];
  typeText?: TypeTextMotion[];
  revealCards?: RevealCardMotion[];
}

export interface WarmPageProps {
  width?: number;
  height?: number;
  ruled?: boolean;
  loop?: number;
  stillAt?: number;
  scene?: WarmSceneConfig;
  children?: React.ReactNode;
}

const BASE_CSS = `
* { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  background: ${COLORS.paper};
  overflow: hidden;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
.warm-page {
  position: relative;
  overflow: hidden;
  background: ${COLORS.paper};
  color: ${COLORS.ink};
  font-family: ${FONTS.sans};
}
.warm-page.warm-ruled {
  background-image:
    linear-gradient(${COLORS.gridRule} 1.5px, transparent 1.5px),
    linear-gradient(90deg, ${COLORS.gridRule} 1.5px, transparent 1.5px);
  background-size: ${GRID.ruleSize}px ${GRID.ruleSize}px;
}
.warm-canvas-under {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
}
.warm-dom-layer {
  position: absolute;
  inset: 0;
  z-index: 2;
}
.warm-canvas-over {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
}
`;

export function WarmPage({
  width = 1080,
  height = 1350,
  ruled = false,
  loop = 8,
  stillAt,
  scene,
  children,
}: WarmPageProps) {
  const resolvedStill = stillAt !== undefined ? stillAt : loop > 0 ? loop / 2 : 0;
  const payload = JSON.stringify({
    width,
    height,
    loop,
    stillAt: resolvedStill,
    sansFont: FONTS.sans,
    serifFont: FONTS.serif,
    inkColor: COLORS.ink,
    mutedColor: COLORS.muted,
    layers: scene?.layers ?? [],
    floatMarks: scene?.floatMarks ?? [],
    typeText: scene?.typeText ?? [],
    revealCards: scene?.revealCards ?? [],
  }).replace(/<\/script/gi, '<\\/script');

  return (
    <div
      className={ruled ? 'warm-page warm-ruled' : 'warm-page'}
      style={{ width, height }}
      data-warm-loop={loop}
      data-warm-still={resolvedStill}
    >
      <style dangerouslySetInnerHTML={{ __html: BASE_CSS }} />
      <canvas id="warm-canvas-under" className="warm-canvas-under" width={width} height={height} />
      <div className="warm-dom-layer">{children}</div>
      <canvas id="warm-canvas-over" className="warm-canvas-over" width={width} height={height} />
      <script id="warm-scene-config" type="application/json" dangerouslySetInnerHTML={{ __html: payload }} />
      <script dangerouslySetInnerHTML={{ __html: WARM_ENGINE_SCRIPT }} />
    </div>
  );
}
