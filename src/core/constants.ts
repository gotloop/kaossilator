//data constants

//Arbitrary starting notes
export const notesValues = {
  C: 0,
  "C#": 1,
  D: 2,
  "D#": 3,
  E: 4,
  F: 5,
  "F#": 6,
  G: 7,
  "G#": 8,
  A: 9,
  "A#": 10,
  B: 11,
};
export const notes = Object.keys(notesValues) as NoteType[];
//scales, number of semitones from the tonic.
// https://en.wikipedia.org/wiki/Diatonic_scale
// "none" = no quantization, the pitch follows the pad continuously.
export const scalesIntervals = {
  none: [] as readonly number[],
  chromatic: Array.from({ length: 12 }, (_, i) => i),
  ionian: [0, 2, 4, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
  aeolian: [0, 2, 3, 5, 7, 8, 10],
  locrian: [0, 1, 3, 5, 6, 8, 10],
} satisfies Record<string, readonly number[]>;

export const scales = Object.keys(scalesIntervals) as ScaleType[];

export type WaveFormType = "sine" | "square" | "triangle";

export type ScaleType = keyof typeof scalesIntervals;

export type NoteType = keyof typeof notesValues;

export interface WaveFormData {
  name: WaveFormType;
  iconPath: string;
}

//svg icon path for the wave form.
export const waveForms: WaveFormData[] = [
  {
    name: "sine",
    iconPath: "M 0,4 C 0,4 0,1 2,1 4,1 4,7 6,7 8,7 8,4 8,4",
  },
  {
    name: "square",
    iconPath: "M 0,1 0,7 4,7 4,1 8,1 8,7",
  },
  {
    name: "triangle",
    iconPath: "M 0,4 2,8 6,0 8,4",
  },
];
