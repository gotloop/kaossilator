# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project goal

A browser recreation of the **Korg Kaossilator**: a touchpad synth where the X axis sets pitch and the Y axis sets a second parameter (currently volume). Pitch gets snapped ("approximated") to the selected tonic + scale + octave, like the real device's key/scale setting. Deployed to GitHub Pages at https://gotloop.github.io/kaossilator/.

Check audio and touch changes in a real browser with the Chrome DevTools MCP tools (`mcp__chrome-devtools__*`): jsdom tests can't exercise Web Audio or canvas. Run the dev server, open the page, click the "Tap to play" overlay with the `click` tool (a real gesture, needed to unlock audio; a script-dispatched click won't do), drag on the touchpad, then read the console messages and screenshots. To check the sound itself, reload with an `initScript` that wraps `window.OscillatorNode` (read `frequency.value`) or patches `AudioNode.prototype.connect` to tap an `AnalyserNode` on anything connected to the destination (read the output level).

`TouchPad` reads atoms with `store.get()` inside its `requestAnimationFrame` loop and pointer handlers, so dragging doesn't re-render React. Keep it that way: nothing in its render body should set state or touch `canvasRef.current`. Synthetic `PointerEvent`s dispatched from `evaluate_script` work for testing, but they don't get real pointer capture.

## Commands

Package manager is **pnpm** (version pinned via `packageManager` in `package.json`; Node >= 22.12, CI uses Node 24).

```sh
pnpm install
pnpm dev                 # Vite dev server (stylelint runs as a Vite plugin; eslint does not)
pnpm build               # tsc type-check, then vite build
pnpm test                # vitest in watch mode (jsdom, globals enabled)
pnpm test run            # single run
pnpm test run src/core/state.spec.ts      # single file
pnpm test run -t "renders hidden title"   # single test by name
pnpm coverage
pnpm lint                # eslint src (flat config: eslint.config.js)
pnpm stylelint
```

`tsc` type-checks spec files too (`vitest/globals` types). `vitest.config.ts` merges `vite.config.ts`, so aliases apply in tests.

Version pins that are deliberate, not oversights:

- **ESLint 9**, not 10: `eslint-plugin-import`, `jsx-a11y` and `react` don't support ESLint 10 yet.
- **TypeScript 6.0.x**, not 7: `typescript-eslint` needs the JS compiler API (its peer range is < 6.1).

## Architecture

The stack is React 19 + Jotai 3 for state, plus the raw Web Audio API. `tone`, `@tonaljs/tonal`, `three` and `@react-three/fiber` are dependencies, but they're unused so far.

Data flows one way: **UI → Jotai atoms → audio graph**.

- `src/core/state.ts`: all app state as Jotai atoms. Primitive atoms hold user settings (`waveFormAtom`, `octaveAtom`, `tonicAtom`, `scaleAtom`, `bpmAtom`) and touch input (`touchPositionAtom`, `touchpadSizeAtom`, `isPlayingAtom`). `audioEngineAtom`/`audioStatusAtom` hold the audio engine and whether it's unlocked. Derived atoms turn input into sound parameters: `pitchAtom` (X, 0..1) and `volumeAtom` (Y, 0 at the bottom to 1 at the top) come from position and size through `convertCoordinates` (`src/core/utils.ts`), then `scaleValuesAtom` + `tonicAtom` + `octaveAtom` → `noteAtom` (MIDI number, fractional with scale `none`) → `frequencyAtom`.
- `src/core/music.ts`: pure pitch maths, unit-tested in `music.spec.ts`. `tonicToMidi` (C4 = 60), `midiToFrequency` (A4 = 440 Hz), and `quantize`, which splits the pad into equal-width zones, one per scale note over `PAD_OCTAVES` (2) octaves plus the top root. `OCTAVES` (2–5) is the octave selector's range.
- `src/core/constants.ts`: music data. It holds the note → semitone map (`notesValues`), scale interval tables (`scalesIntervals`: diatonic modes plus `chromatic`, and `none` = `[]` for no quantization) and the wave-form icons.
- `src/core/audio-engine.ts`: `createAudioEngine()` builds oscillator → `voiceGain` (touch gate × volume) → `masterGain` (fixed 0.5) → destination. `glideTo`/`jumpTo` change `AudioParam`s without clicks; use them rather than assigning `.value`.
- `src/components/audio-graph/audio-graph.component.tsx`: `unlockAudioAtom` creates (or resumes) the engine. It must run synchronously inside a user gesture because of browser autoplay policy, so never create the `AudioContext` at module load. `atomEffect`s (`jotai-effect`) sync the engine to atoms. They're activated by `useAtom(effect)` inside the `<AudioGraph>` wrapper rendered in `src/index.tsx`, and each one is a no-op until the engine exists. Any new audio parameter should be wired up the same way.
- `src/components/start-overlay/`: the "Tap to play" button covering the device while `audioStatusAtom` is `"locked"`, including after the browser suspends audio (e.g. iOS).
- `src/components/touchpad/`: the canvas input surface. It writes position, size and playing state into atoms. `draw.utils.ts` holds the canvas drawing (crosshair, ripple circles kept in module-level state).
- `src/components/settings-form/`, `wave-buttons/`, `src/ui/selector/`: form controls bound straight to atoms.
- `old/`: the original CodePen implementation (`old/index.ts`), kept as a reference for the intended pitch/scale/octave behaviour. It isn't part of the build.

Jotai 3 dropped its Babel plugins, so atoms have no automatic debug labels in `jotai-devtools`. Labels are set by hand in a `DEV`-only block at the bottom of `state.ts` (and in `audio-graph.component.tsx` for effects); add one for every new atom.

Conventions: each component lives in its own kebab-case folder as `name.component.tsx` + `name.component.css`, with specs alongside as `*.spec.ts(x)`. `tsconfig.json` defines the path alias `@gotloop/kaossillator/*` → `src/*`.
