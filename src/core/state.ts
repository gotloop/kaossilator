import { atom, getDefaultStore } from "jotai";
import type { AudioEngine } from "./audio-engine";
import {
  NoteType,
  ScaleType,
  WaveFormType,
  scalesIntervals,
} from "./constants";
import { midiToFrequency, quantize, tonicToMidi } from "./music";
import { convertCoordinates } from "./utils";

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

/* audio engine, created lazily from a user gesture (see unlockAudioAtom) */
export const audioEngineAtom = atom<AudioEngine | null>(null);

/* "locked" until the AudioContext runs; goes back to "locked" if the browser suspends it */
export type AudioStatus = "locked" | "running";
export const audioStatusAtom = atom<AudioStatus>("locked");

/* beats per minute, for loop size */
export const bpmAtom = atom(120);

/* wave form type */
export const waveFormAtom = atom<WaveFormType>("sine");

/* key: root note of the pad's left edge */
export const tonicAtom = atom<NoteType>("C");

/* is playing: true when touchpad is touched */
export const isPlayingAtom = atom(false);

export const touchpadSizeAtom = atom<Size>({ width: 320, height: 240 });

export const touchPositionAtom = atom<Position>({ x: 0, y: 0 });

export const volumeAtom = atom((get) => {
  const { width, height } = get(touchpadSizeAtom);
  const { x, y } = get(touchPositionAtom);
  const { volume } = convertCoordinates(x, y, width, height);
  return volume;
});
/* horizontal touch position, 0 (left) to 1 (right) */
export const pitchAtom = atom((get) => {
  const { width, height } = get(touchpadSizeAtom);
  const { x, y } = get(touchPositionAtom);
  return convertCoordinates(x, y, width, height).pitch;
});

/* octave of the tonic, see OCTAVES; defaults to C4 like the device */
export const octaveAtom = atom(4);

export const scaleAtom = atom<ScaleType>("ionian");

/* intervals of the selected scale, empty for "none" (no quantization) */
export const scaleValuesAtom = atom((get) => scalesIntervals[get(scaleAtom)]);

/* note being played, as a MIDI number (fractional when not quantized) */
export const noteAtom = atom((get) => {
  const root = tonicToMidi(get(tonicAtom), get(octaveAtom));
  return root + quantize(get(pitchAtom), get(scaleValuesAtom));
});

export const frequencyAtom = atom((get) => midiToFrequency(get(noteAtom)));

// Debug labels for jotai-devtools (replaces the Babel debug-label plugin dropped in Jotai 3).
if (import.meta.env.DEV) {
  audioEngineAtom.debugLabel = "audioEngine";
  audioStatusAtom.debugLabel = "audioStatus";
  bpmAtom.debugLabel = "bpm";
  waveFormAtom.debugLabel = "waveForm";
  tonicAtom.debugLabel = "tonic";
  isPlayingAtom.debugLabel = "isPlaying";
  touchpadSizeAtom.debugLabel = "touchpadSize";
  touchPositionAtom.debugLabel = "touchPosition";
  volumeAtom.debugLabel = "volume";
  pitchAtom.debugLabel = "pitch";
  octaveAtom.debugLabel = "octave";
  scaleAtom.debugLabel = "scale";
  scaleValuesAtom.debugLabel = "scaleValues";
  noteAtom.debugLabel = "note";
  frequencyAtom.debugLabel = "frequency";
}

// HMR re-creates the atoms: close the old AudioContext, or its oscillator keeps playing.
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    getDefaultStore().get(audioEngineAtom)?.dispose();
  });
}
