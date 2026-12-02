import React from "react";
import { atom, useAtom } from "jotai";
import { atomEffect } from "jotai-effect";
import {
  createAudioEngine,
  glideTo,
  isAudioSupported,
  jumpTo,
} from "../../core/audio-engine";
import {
  audioEngineAtom,
  audioStatusAtom,
  frequencyAtom,
  isPlayingAtom,
  volumeAtom,
  waveFormAtom,
} from "../../core/state";

// Synchronize the audio graph with the UI. Every effect is a no-op until the
// engine exists, i.e. until the user unlocked audio with a gesture.

/* smoothing time constants, in seconds (≈ 5× this to settle) */
const ATTACK = 0.005; // note on, and volume changes while touching
const RELEASE = 0.02; // note off
const GLIDE = 0.005; // pitch changes while touching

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

/* voice level = touch gate × Y-axis volume */
const gainEffect = atomEffect((get) => {
  const engine = get(audioEngineAtom);
  if (!engine) return;
  const isPlaying = get(isPlayingAtom);
  const volume = get(volumeAtom);
  const target = isPlaying && !isNaN(volume) ? volume : 0;
  glideTo(
    engine.voiceGain.gain,
    target,
    engine.context,
    isPlaying ? ATTACK : RELEASE,
  );
});

const frequencyEffect = atomEffect((get) => {
  const engine = get(audioEngineAtom);
  if (!engine) return;
  const frequency = get(frequencyAtom);
  if (isNaN(frequency)) return;
  const { frequency: param } = engine.oscillator;
  // peek: the gate opening must not re-trigger this effect. While silent,
  // jump straight to the new note so it doesn't slide in from the last one.
  if (get.peek(isPlayingAtom)) {
    glideTo(param, frequency, engine.context, GLIDE);
  } else {
    jumpTo(param, frequency, engine.context);
  }
});

const waveFormEffect = atomEffect((get) => {
  const engine = get(audioEngineAtom);
  if (!engine) return;
  engine.oscillator.type = get(waveFormAtom);
});

if (import.meta.env.DEV) {
  unlockAudioAtom.debugLabel = "unlockAudio";
  audioStatusEffect.debugLabel = "audioStatusEffect";
  gainEffect.debugLabel = "gainEffect";
  frequencyEffect.debugLabel = "frequencyEffect";
  waveFormEffect.debugLabel = "waveFormEffect";
}

// audio graph component
export const AudioGraph: React.FC<React.PropsWithChildren> = ({ children }) => {
  useAtom(audioStatusEffect);
  useAtom(gainEffect);
  useAtom(frequencyEffect);
  useAtom(waveFormEffect);
  return children;
};
