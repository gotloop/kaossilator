import React from "react";
import { atom, useAtom } from "jotai";
import { atomEffect } from "jotai-effect";
import { createAudioEngine, isAudioSupported } from "../../core/audio-engine";
import {
  audioEngineAtom,
  audioStatusAtom,
  frequencyAtom,
  volumeAtom,
  waveFormAtom,
} from "../../core/state";

// Synchronize the audio graph with the UI. Every effect is a no-op until the
// engine exists, i.e. until the user unlocked audio with a gesture.

/**
 * Create (or resume) the AudioContext. Must be called synchronously from a
 * user gesture handler, otherwise the browser keeps it suspended.
 */
export const unlockAudioAtom = atom(null, (get, set) => {
  if (!isAudioSupported()) {
    console.error("Web Audio API not supported");
    return;
  }
  let engine = get(audioEngineAtom);
  if (!engine || engine.context.state === "closed") {
    engine = createAudioEngine();
    set(audioEngineAtom, engine);
  }
  void engine.context.resume();
});

const audioStatusEffect = atomEffect((get, set) => {
  const engine = get(audioEngineAtom);
  if (!engine) return;
  const { context } = engine;
  const sync = () =>
    set(audioStatusAtom, context.state === "running" ? "running" : "locked");
  sync();
  context.addEventListener("statechange", sync);
  return () => context.removeEventListener("statechange", sync);
});

const volumeEffect = atomEffect((get) => {
  const engine = get(audioEngineAtom);
  if (!engine) return;
  const volume = get(volumeAtom);
  if (isNaN(volume)) return;
  engine.voiceGain.gain.value = volume;
});

const frequencyEffect = atomEffect((get) => {
  const engine = get(audioEngineAtom);
  if (!engine) return;
  const frequency = get(frequencyAtom);
  if (isNaN(frequency)) return;
  engine.oscillator.frequency.value = frequency;
});

const waveFormEffect = atomEffect((get) => {
  const engine = get(audioEngineAtom);
  if (!engine) return;
  engine.oscillator.type = get(waveFormAtom);
});

if (import.meta.env.DEV) {
  unlockAudioAtom.debugLabel = "unlockAudio";
  audioStatusEffect.debugLabel = "audioStatusEffect";
  volumeEffect.debugLabel = "volumeEffect";
  frequencyEffect.debugLabel = "frequencyEffect";
  waveFormEffect.debugLabel = "waveFormEffect";
}

// audio graph component
export const AudioGraph: React.FC<React.PropsWithChildren> = ({ children }) => {
  useAtom(audioStatusEffect);
  useAtom(volumeEffect);
  useAtom(frequencyEffect);
  useAtom(waveFormEffect);
  return children;
};
