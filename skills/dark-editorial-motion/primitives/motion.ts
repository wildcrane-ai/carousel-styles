/**
 * Pure stateless deterministic time & easing helpers (zero React hooks so
 * static TSX renderers and motion frame steppers both work identically).
 */

declare global {
  interface Window {
    __SLIDE_TIME__?: number;
  }
}

export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function easeOutCubic(p: number): number {
  const x = clamp01(p);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutSine(p: number): number {
  const x = clamp01(p);
  return -(Math.cos(Math.PI * x) - 1) / 2;
}

export function progress(t: number, startSec: number, endSec: number): number {
  if (endSec <= startSec) return t >= startSec ? 1 : 0;
  return clamp01((t - startSec) / (endSec - startSec));
}

export function steppedIndex(t: number, fps: number): number {
  return Math.max(0, Math.floor(t * fps));
}

export function typewriterCount(
  totalChars: number,
  t: number,
  startSec: number,
  endSec: number
): number {
  if (t <= startSec) return 0;
  if (t >= endSec) return totalChars;
  const p = progress(t, startSec, endSec);
  return Math.max(1, Math.min(totalChars, Math.floor(p * totalChars)));
}

export function resolveSlideTime(stillTimeSec: number, propTime?: number): number {
  if (typeof propTime === "number" && Number.isFinite(propTime)) return propTime;
  if (typeof window !== "undefined") {
    if (typeof window.__SLIDE_TIME__ === "number" && Number.isFinite(window.__SLIDE_TIME__)) {
      return window.__SLIDE_TIME__;
    }
    try {
      const params = new URLSearchParams(window.location.search);
      const raw = params.get("t");
      if (raw !== null && raw !== "") {
        const parsed = Number(raw);
        if (Number.isFinite(parsed)) return parsed;
      }
    } catch {
      // ignore invalid search string
    }
  }
  return stillTimeSec;
}
