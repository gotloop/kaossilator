const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);

/**
 * Convert coordinates from pixels touched on the canvas to sound parameters:
 * - pitch: -1 (left) to 1 (right)
 * - volume: 0 (bottom) to 1 (top), like the Kaossilator's Y axis
 */
export function convertCoordinates(x: number, y: number, w: number, h: number) {
  return {
    pitch: (x / w) * 2 - 1,
    volume: h > 0 ? clamp01(1 - y / h) : 0,
  };
}
