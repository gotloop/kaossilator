export interface NumberRange {
  min?: number;
  max?: number;
  step?: number;
}

/** Number of decimals in `step` (0.25 → 2), so values print without float noise. */
export function stepDecimals(step = 1): number {
  const [, fraction = ""] = String(step).split(".");
  return fraction.length;
}

/** Snap to the step grid (anchored at `min`, or 0), then clamp to min/max. */
export function normalize(value: number, { min, max, step = 1 }: NumberRange): number {
  const origin = min ?? 0;
  let next = origin + Math.round((value - origin) / step) * step;
  if (min !== undefined) next = Math.max(min, next);
  if (max !== undefined) next = Math.min(max, next);
  return Number(next.toFixed(stepDecimals(step)));
}

/** Parse what the user typed. Accepts "," as decimal separator. */
export function parseNumber(text: string): number | undefined {
  const trimmed = text.trim().replace(",", ".");
  if (trimmed === "") return undefined;
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : undefined;
}

export function formatNumber(value: number, step = 1): string {
  return value.toFixed(stepDecimals(step));
}
