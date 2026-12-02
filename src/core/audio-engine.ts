/** Fixed output level, leaves headroom so a full voice never clips. */
const MASTER_LEVEL = 0.5;

export interface AudioEngine {
  context: AudioContext;
  oscillator: OscillatorNode;
  /** Per-note level: touch gate × Y-axis volume. */
  voiceGain: GainNode;
  masterGain: GainNode;
  dispose: () => void;
}

export const isAudioSupported = () => typeof AudioContext !== "undefined";

/**
 * Move an AudioParam smoothly towards `target` (exponential approach, ~99% of
 * the way after 5 × timeConstant seconds), starting from wherever it is now.
 * Avoids the clicks of setting `.value` directly. Anchoring the current value
 * first keeps pending ramps from piling up, and works without
 * cancelAndHoldAtTime (unsupported in Firefox).
 */
export function glideTo(
  param: AudioParam,
  target: number,
  context: BaseAudioContext,
  timeConstant: number,
) {
  const now = context.currentTime;
  param.cancelScheduledValues(now);
  param.setValueAtTime(param.value, now);
  param.setTargetAtTime(target, now, timeConstant);
}

/** Jump an AudioParam to `value` right now, dropping pending ramps. */
export function jumpTo(
  param: AudioParam,
  value: number,
  context: BaseAudioContext,
) {
  const now = context.currentTime;
  param.cancelScheduledValues(now);
  param.setValueAtTime(value, now);
}

/**
 * Build the audio graph: oscillator → voiceGain → masterGain → destination.
 *
 * Call it from a user gesture (click/tap handler): browsers keep an
 * AudioContext created outside a gesture suspended (autoplay policy).
 */
export function createAudioEngine(): AudioEngine {
  const context = new AudioContext();
  const masterGain = new GainNode(context, { gain: MASTER_LEVEL });
  masterGain.connect(context.destination);
  const voiceGain = new GainNode(context, { gain: 0 });
  voiceGain.connect(masterGain);
  const oscillator = new OscillatorNode(context);
  oscillator.connect(voiceGain);
  oscillator.start();

  const dispose = () => {
    oscillator.stop();
    oscillator.disconnect();
    voiceGain.disconnect();
    masterGain.disconnect();
    void context.close();
  };

  return { context, oscillator, voiceGain, masterGain, dispose };
}
