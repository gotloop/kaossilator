# Web interface proposal

Wireframes for a web Kaossilator that keeps the device's behaviour (programs, scale/key, BPM and tap tempo, gate arp, loop record/overdub/save/erase, loop length) but **replaces every hidden mode and two-button combination with a visible control**, and adds a **Layers** view.

| File                         | What it shows                                              |
| ---------------------------- | ---------------------------------------------------------- |
| [desktop.svg](./desktop.svg) | Desktop **Play** route: sound settings on the left, pad in the middle, tempo + layer list on the right, loop strip at the bottom. Fits one screen, no page scroll |
| [mix.svg](./mix.svg)         | Desktop **Mix** route: every layer with volume and timeline, selection editing. Same header and loop strip |
| [layer-edit.svg](./layer-edit.svg) | Desktop **layer edit** route: one layer's sound (program, scale, key, arp, volume), a large note timeline with a Y lane, selection editing |
| [mobile.svg](./mobile.svg)   | Phone layout: pad first, transport under it, settings in bottom sheets |

![desktop](./desktop.svg)

## Principles

1. **No modes, no combos.** On the device, the knob and display are shared by every setting, so you need modes and two-button combinations to reach them. On the web every setting gets its own control and is always visible (desktop) or one tap away (mobile).
2. **The pad is always playable.** Nothing covers it. On mobile, the settings sheets open below it.
3. **Keep the device's vocabulary** (program numbers like `L.00`, `ION`, `G.28`, the red LCD) so it still feels like a Kaossilator and the docs in this folder still apply.
4. **Loops are data, not audio.** A layer stores touch events (time, x, y, down/up) plus the program, scale, key and arp used for it. That's what makes the per-layer view, volume, mute and erase possible. It also means a layer can be re-quantized or replayed with a different sound later.

## Device control → web control

| Device                                             | Web                                                                 |
| -------------------------------------------------- | ------------------------------------------------------------------- |
| Turn PROGRAM/VALUE to pick a program               | Category tabs (`L a b c S d P`) + scrollable list; header shows the LCD number and name. ←/→ keys step through programs. |
| SCALE, then knob                                   | Scale dropdown (`ION · Ionian` …, all 31 + OFF)                     |
| **Hold SCALE + TAP**, then knob (key)               | 12 note buttons + an octave selector (3 / 4 / 5)                       |
| TAP, then knob (BPM)                               | Number field with −/+; drag or scroll it; type a value             |
| Tap TAP repeatedly                                 | **TAP** button (also the `T` key)                                    |
| GATE ARP on/off                                    | Toggle switch                                                       |
| **Hold GATE ARP**, then knob (pattern)               | Pattern dropdown with a preview of the gate rhythm                     |
| **Hold LOOP REC/PLAY + TAP**, then knob (length)     | Segmented control `1/16 … 8`, always visible                        |
| Hold LOOP REC/PLAY to record                       | **REC**: click to start/stop recording (toggle only). `R` key does the same. |
| Press LOOP REC/PLAY to play/stop                   | **Play/Stop** button (`Space`)                                       |
| Hold REC + knob → `FiX` / `Can` / `CLr`            | **Keep / Cancel** in the loop strip (shown while there's an unsaved take); **Clear all** above the layer list |
| **Hold LOOP REC/PLAY + SCALE** (erase while held)    | **Erase** hold button (live, like the device) *and* select a range on a layer's timeline → Erase selection |
| LOOP STATUS LED (red/green/orange)                 | Loop strip timeline (desktop) or progress bar (mobile): its colour shows the status, the playhead shows the beat position |
| VOLUME knob                                        | **Master** fader + level meter in the header, on every route         |
| Program list sheet (what X/Y do)                   | Axis labels around the pad, plus a small "X: … · Y: …" line under the program |
| Pad edge dead zone                                 | A dashed inner border on the pad                                         |

## App shell (every desktop route)

The window is a fixed `100dvh` grid: **header**, **route content**, **loop strip**. Nothing in it grows with the number of layers, so the page never scrolls; long lists scroll inside their own panel.

- **Header:** logo, the `Play` / `Mix` route switch, the program LCD, and the **master volume** (mute button, fader, level meter).
- **Loop strip** (bottom), the performance controls, the same on both routes:
  - **REC** (toggle, `R`), **Play/Stop** (`Space`), **Erase** (hold).
  - The **current take** only: a status line (`● RECORDING LAYER 5 · c.50 · BEAT 6 / 8`), and a timeline of what's been recorded in this pass with the playhead. Its tint is the loop status colour (red recording, green playing, orange unsaved take). Other layers aren't drawn here.
  - **Keep / Cancel**, enabled while there's an unsaved take (the device's `FiX` / `Can`).

## Play route

See [desktop.svg](./desktop.svg).

- Left: program, scale, key, gate arp. Middle: the pad. Right: tempo, loop length, and the **layer list**.
- **Layer list:** one compact row per layer, newest first: colour, name, program, **M** / **S**. The recording layer is the dashed orange row on top. No volume or timeline here.
- It scrolls inside the panel; **Clear all** and **Mix view →** sit above it.
- **Hover a row** to light its trail on the pad (the others stay faint).

## Mix route (layers view)

See [mix.svg](./mix.svg).

- **One row per recording pass.** Each layer gets a colour, a name, and a sub-label with the program/arp it was recorded with.
- **Controls per layer:** mute (M), solo (S), volume slider with its dB value (one gain node per layer, feeding the master), **✎ Edit** (opens the layer edit route; double-clicking the row does too). Delete is in the layer edit route, not on the row.
- **Timeline:** the loop's beats run left to right with a shared playhead.
  - Vertical position = pitch, drawn on a grid of the scale's notes, so quantized notes appear as steps.
  - Line thickness = the Y-axis value.
  - ● finger down, ○ finger up; gaps are silence.
  - With the gate arp on, the line is drawn as gate blocks (see Layer 3 in mix.svg).
- **Quick editing:** drag across a row's timeline to select a range, then erase it, duplicate it to a new layer, or re-quantize it to the current scale. Anything more precise is in the layer edit route.
- **Unsaved take:** the current take shows as a dashed orange row; Keep / Cancel are in the loop strip. That's the device's save/cancel/merge model, made visible: saved layers are the restore point, and Cancel drops everything since the last Keep.
- The pad isn't on this route. **← Back to pad** (or the `Play` tab) returns to it; the loop keeps playing across routes.
- **REC is disabled here** (there's nothing to play on). Opening Mix while recording stops the recording, and that pass becomes the unsaved take, so Keep / Cancel still work from the loop strip.

## Layer edit route

See [layer-edit.svg](./layer-edit.svg). Address like `/mix/layer-3`; the header's `Mix` tab stays active and **← Mix** goes back.

- **Layer bar:** name (editable), colour, M / S (solo is on by default while editing, so you hear the layer alone), undo / redo, **Duplicate layer**, **Delete**.
- **Sound, this layer only** (left): program, scale, key + octave, gate arp, volume. It's the same controls as the Play route's left panel, but they change this layer, not what you play next.
  - **Recorded with** shows the original settings; a dot marks each one that's been changed, and **Restore recorded sound** puts them back.
  - Since a layer is touch events, changing its sound replays the same touches through the new settings. Nothing is re-recorded.
- **Timeline** (right):
  - One row per scale note, labelled (`C4`, `E♭4` …; the tonic rows are shaded). It follows this layer's scale and key, so changing them re-draws it.
  - Notes are drawn as blocks (gate arp on) or held lines (off), with ● finger down / ○ finger up.
  - The **Y lane** under it shows the second axis as bars, labelled with what Y does for this layer's program.
  - **Snap** (off, 1/16, 1/8, 1/4) for selections, zoom −/+ and **Fit loop**.
  - Drag to select a range → Duplicate to new layer, Re-quantize to scale, Transpose…, Erase selection.
- **Loop strip:** same as Mix, REC disabled. Keep / Cancel are disabled unless there's an unsaved take. Edits are applied immediately, with undo / redo, and don't go through Keep / Cancel.

## Mobile

See [mobile.svg](./mobile.svg).

- **Layout:** an LCD/status strip at the top (tap it to jump to Sound), the square pad, a loop progress bar, big REC / PLAY / ERASE buttons, and the take bar when there's an unsaved take.
- **Bottom tabs:** Sound (program, scale, key), Tempo (BPM, tap, loop length, arp), Loop (take actions), Layers. Each opens a bottom sheet, and the pad stays playable above it.
- **Layers sheet:** a full-height sheet with the same rows as desktop. The timelines are shorter there; tap a row to expand it for editing.

## Decisions

1. **REC is a toggle only.** Click to start recording, click again to stop. There's no hold-to-record punch-in. The hold-to-erase button stays.
2. **Start with a small subset of programs**, keeping the device's numbering (`L.00`, `b.33`, …) so more can be added later without renumbering.
3. **Each layer keeps its own program.** Changing the program in the Play route affects only what you play or record next, not the existing layers. Each layer shows the program it was recorded with, and can be changed afterwards in the layer edit route.
4. **No limit on the number of layers.**
5. **No tempo-based loop shortening.** The device halves the loop below 75 BPM and quarters it below 37.5 BPM, because its memory only holds a fixed amount of time. The web version has no such limit, so the loop length is always what you set (max 8 beats). This can be revisited later.
6. **Desktop routes, one shell.** `Play` (performing), `Mix` (all layers: volume, mute / solo, quick edits) and its sub-page `Mix › layer` (one layer's sound and precise editing) share the header and the loop strip, so transport, Keep / Cancel and master volume never move. REC only works on `Play`.
7. **The loop strip shows only the current take**, not the other layers. Mute / solo stay one click away in the Play route's layer list.
8. **Master volume in the header, layer volume in Mix.**
9. **Layer edits are immediate, with undo / redo.** Keep / Cancel only apply to recording takes.
