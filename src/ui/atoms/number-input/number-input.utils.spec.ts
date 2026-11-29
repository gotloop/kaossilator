import { formatNumber, normalize, parseNumber, stepDecimals } from "./number-input.utils";

describe("number-input utils", () => {
  it("counts step decimals", () => {
    expect(stepDecimals(1)).toBe(0);
    expect(stepDecimals(0.5)).toBe(1);
    expect(stepDecimals(0.25)).toBe(2);
  });

  it("snaps to the step grid and clamps", () => {
    const bpm = { min: 20, max: 300, step: 1 };
    expect(normalize(120.4, bpm)).toBe(120);
    expect(normalize(5, bpm)).toBe(20);
    expect(normalize(999, bpm)).toBe(300);
    expect(normalize(0.1 + 0.2, { step: 0.1 })).toBe(0.3);
    expect(normalize(7, { min: 1, step: 2 })).toBe(7);
    expect(normalize(6, { min: 1, step: 2 })).toBe(7);
  });

  it("parses typed text", () => {
    expect(parseNumber(" 128 ")).toBe(128);
    expect(parseNumber("12,5")).toBe(12.5);
    expect(parseNumber("")).toBeUndefined();
    expect(parseNumber("abc")).toBeUndefined();
  });

  it("formats with the step's precision", () => {
    expect(formatNumber(120, 1)).toBe("120");
    expect(formatNumber(1, 0.5)).toBe("1.0");
  });
});
