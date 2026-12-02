import React from "react";
import { useAtomValue, useSetAtom } from "jotai";

import "./start-overlay.component.css";
import { audioStatusAtom } from "../../core/state";
import { unlockAudioAtom } from "../audio-graph/audio-graph.component";

/**
 * Covers the device until audio is running. Browsers only let an
 * AudioContext start from a user gesture, so the tap here unlocks it.
 * Shows up again if the browser suspends audio later (e.g. on iOS).
 */
export const StartOverlay: React.FC = () => {
  const status = useAtomValue(audioStatusAtom);
  const unlockAudio = useSetAtom(unlockAudioAtom);
  if (status === "running") return null;
  return (
    <button type="button" className="start-overlay" onClick={unlockAudio}>
      Tap to play
    </button>
  );
};
