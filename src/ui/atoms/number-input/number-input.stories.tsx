import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId, useState } from "react";
import { css } from "../../../../styled-system/css";
import { IconButton } from "../icon-button/icon-button.component";
import { Label } from "../label/label.component";
import { Text } from "../text/text.component";
import { NumberInput } from "./number-input.component";

const row = css({ display: "flex", gap: "3", alignItems: "center" });
const stack = css({ display: "flex", flexDirection: "column", gap: "2" });

const meta = {
  title: "Atoms/NumberInput",
  component: NumberInput,
  args: { value: 120, onValueChange: () => {}, label: "Tempo", min: 20, max: 300, step: 1 },
} satisfies Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Drag up/down, click to type, scroll or use ↑/↓ (Shift ×10) while focused. */
export const Bpm: Story = {
  render: function Render() {
    const [bpm, setBpm] = useState(120);
    const id = useId();
    return (
      <div className={stack}>
        <Label htmlFor={id}>Tempo</Label>
        <div className={row}>
          <IconButton icon="minus" label="Slower" onClick={() => setBpm((b) => Math.max(20, b - 1))} />
          <NumberInput
            id={id}
            size="lg"
            value={bpm}
            onValueChange={setBpm}
            min={20}
            max={300}
            valueText={`${bpm} BPM`}
          />
          <IconButton icon="plus" label="Faster" onClick={() => setBpm((b) => Math.min(300, b + 1))} />
        </div>
        <Text variant="hint">Drag up/down, or click and type. Range 20–300.</Text>
      </div>
    );
  },
};

export const Variants: Story = {
  render: function Render() {
    const [bpm, setBpm] = useState(96);
    const [swing, setSwing] = useState(0.5);
    return (
      <div className={row}>
        <NumberInput label="Tempo" size="sm" value={bpm} onValueChange={setBpm} min={20} max={300} />
        <NumberInput label="Tempo" value={bpm} onValueChange={setBpm} min={20} max={300} />
        <NumberInput label="Swing" tone="light" value={swing} onValueChange={setSwing} min={0} max={1} step={0.05} digits={4} />
        <NumberInput label="Disabled" value={128} onValueChange={() => {}} disabled />
      </div>
    );
  },
};
