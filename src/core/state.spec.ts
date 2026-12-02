import { createStore } from "jotai";
import {
  frequencyAtom,
  isPlayingAtom,
  noteAtom,
  octaveAtom,
  pitchAtom,
  scaleAtom,
  scaleValuesAtom,
  tonicAtom,
  touchPositionAtom,
  touchpadSizeAtom,
  volumeAtom,
  waveFormAtom,
} from "./state";

describe("state", () => {
  let store: ReturnType<typeof createStore>;

  /** Touch the pad at a relative position (0..1 on both axes). */
  const touch = (fx: number, fy: number) => {
    const { width, height } = store.get(touchpadSizeAtom);
    store.set(touchPositionAtom, { x: fx * width, y: fy * height });
  };

  beforeEach(() => {
    store = createStore();
    store.set(touchpadSizeAtom, { width: 400, height: 200 });
  });

  describe("defaults", () => {
    it("starts on C4 ionian, like the device", () => {
      expect(store.get(tonicAtom)).toBe("C");
      expect(store.get(octaveAtom)).toBe(4);
      expect(store.get(scaleAtom)).toBe("ionian");
    });

    it("starts with a sine wave, not playing", () => {
      expect(store.get(waveFormAtom)).toBe("sine");
      expect(store.get(isPlayingAtom)).toBe(false);
    });
  });

  describe("pitch and volume", () => {
    it("reads the X axis as a 0..1 pitch", () => {
      touch(0.25, 0.5);
      expect(store.get(pitchAtom)).toBe(0.25);
    });

    it("reads the Y axis as volume, loudest at the top", () => {
      touch(0.5, 0);
      expect(store.get(volumeAtom)).toBe(1);
      touch(0.5, 1);
      expect(store.get(volumeAtom)).toBe(0);
    });
  });

  describe("note and frequency", () => {
    it("plays the tonic on the left edge", () => {
      touch(0, 0.5);
      expect(store.get(noteAtom)).toBe(60);
      expect(store.get(frequencyAtom)).toBeCloseTo(261.63, 2);
    });

    it("plays the root two octaves up on the right edge", () => {
      touch(1, 0.5);
      expect(store.get(noteAtom)).toBe(84);
      expect(store.get(frequencyAtom)).toBeCloseTo(1046.5, 1);
    });

    it("follows the tonic and octave", () => {
      store.set(tonicAtom, "A");
      store.set(octaveAtom, 2);
      touch(0, 0.5);
      expect(store.get(frequencyAtom)).toBeCloseTo(110);
    });

    it("quantizes to the selected scale", () => {
      store.set(scaleAtom, "aeolian");
      touch(2.5 / 15, 0.5); // third zone of 15
      expect(store.get(noteAtom)).toBe(63); // E♭4, the minor third
    });

    it("is continuous with no scale", () => {
      store.set(scaleAtom, "none");
      expect(store.get(scaleValuesAtom)).toEqual([]);
      touch(0.26, 0.5);
      expect(store.get(noteAtom)).toBeCloseTo(66.24);
    });
  });
});
