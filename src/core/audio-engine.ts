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
