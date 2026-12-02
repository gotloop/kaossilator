import { NoteType, notesValues } from "./constants";

/** Number of octaves the touchpad X axis spans, from the tonic upwards. */
export const PAD_OCTAVES = 2;

/** Selectable octaves for the tonic. Below 2 the bottom of the pad gets inaudible. */
export const OCTAVES = [2, 3, 4, 5];

/** MIDI note number of a tonic in a given octave (scientific pitch: C4 = 60). */
export function tonicToMidi(tonic: NoteType, octave: number): number {
  return 12 * (octave + 1) + notesValues[tonic];
}

/** Equal temperament, A4 (MIDI 69) = 440 Hz. Accepts fractional notes. */
export function midiToFrequency(midi: number): number {
  return 440 * 2 ** ((midi - 69) / 12);
}

/**
 * Semitone offsets from the tonic of every note the pad can play: each scale
 * interval repeated over `padOctaves` octaves, plus the root at the very top.
 */
export function padSteps(intervals: readonly number[], padOctaves: number) {
  const steps: number[] = [];
  for (let octave = 0; octave < padOctaves; octave++) {
    for (const interval of intervals) steps.push(octave * 12 + interval);
  }
  steps.push(padOctaves * 12);
  return steps;
}

/**
 * Turn a horizontal pad position into a semitone offset from the tonic.
 *
 * @param x position across the pad, 0 (left) to 1 (right)
 * @param intervals scale intervals; empty means no quantization (continuous pitch)
 * @param padOctaves octaves spanned by the pad
 *
 * With a scale, the pad is split into equal-width zones, one per note.
 */
export function quantize(
  x: number,
  intervals: readonly number[],
  padOctaves = PAD_OCTAVES,
): number {
  const position = Math.min(Math.max(x, 0), 1);
  if (intervals.length === 0) return position * padOctaves * 12;
  const steps = padSteps(intervals, padOctaves);
  const index = Math.min(Math.floor(position * steps.length), steps.length - 1);
  return steps[index];
}
