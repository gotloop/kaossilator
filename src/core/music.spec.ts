import { scalesIntervals } from "./constants";
import {
  midiToFrequency,
  padSteps,
  quantize,
  tonicToMidi,
} from "./music";

describe("tonicToMidi", () => {
  it("places middle C at 60", () => {
    expect(tonicToMidi("C", 4)).toBe(60);
  });

  it("adds the tonic's semitones", () => {
    expect(tonicToMidi("A", 4)).toBe(69);
    expect(tonicToMidi("F#", 2)).toBe(42);
  });
});

describe("midiToFrequency", () => {
  it("tunes A4 to 440 Hz", () => {
    expect(midiToFrequency(69)).toBe(440);
  });

  it("gives middle C", () => {
    expect(midiToFrequency(60)).toBeCloseTo(261.63, 2);
  });

  it("doubles every octave", () => {
    expect(midiToFrequency(81)).toBeCloseTo(880);
  });
});

describe("padSteps", () => {
  it("repeats the scale over each octave and ends on the root", () => {
    expect(padSteps([0, 4, 7], 2)).toEqual([0, 4, 7, 12, 16, 19, 24]);
  });

  it("gives 25 steps for a two-octave chromatic pad", () => {
    expect(padSteps(scalesIntervals.chromatic, 2)).toHaveLength(25);
  });
});

describe("quantize", () => {
  const ionian = scalesIntervals.ionian; // 15 steps on 2 octaves

  it("plays the tonic on the left edge", () => {
    expect(quantize(0, ionian, 2)).toBe(0);
  });

  it("plays the root two octaves up on the right edge", () => {
    expect(quantize(1, ionian, 2)).toBe(24);
  });

  it("snaps to equal-width zones", () => {
    // zone width is 1/15
    expect(quantize(0.99 / 15, ionian, 2)).toBe(0); // C
    expect(quantize(1.01 / 15, ionian, 2)).toBe(2); // D
    expect(quantize(7.5 / 15, ionian, 2)).toBe(12); // C, one octave up
  });

  it("only returns notes of the scale", () => {
    const allowed = new Set(padSteps(ionian, 2));
    for (let x = 0; x <= 1; x += 0.01) {
      expect(allowed.has(quantize(x, ionian, 2))).toBe(true);
    }
  });

  it("is continuous with no scale", () => {
    expect(quantize(0.5, scalesIntervals.none, 2)).toBe(12);
    expect(quantize(0.25, scalesIntervals.none, 2)).toBe(6);
    expect(quantize(0.26, scalesIntervals.none, 2)).toBeCloseTo(6.24);
  });

  it("clamps positions outside the pad", () => {
    expect(quantize(-0.5, ionian, 2)).toBe(0);
    expect(quantize(1.5, ionian, 2)).toBe(24);
  });
});
