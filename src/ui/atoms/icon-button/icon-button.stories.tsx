import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "../../../../styled-system/css";
import { iconNames } from "../icon/icon.component";
import { IconButton } from "./icon-button.component";

const row = css({ display: "flex", gap: "3", alignItems: "center", flexWrap: "wrap" });

const meta = {
  title: "Atoms/IconButton",
  component: IconButton,
  args: { icon: "trash", label: "Delete layer", tone: "light", size: "md", round: false, tooltip: true },
  argTypes: {
    icon: { control: "select", options: iconNames },
    tone: { control: "inline-radio", options: ["light", "dark", "orange"] },
    size: { control: "inline-radio", options: ["sm", "md", "lg"] },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Hover (or Tab to) a key to see its tooltip. */
export const Toolbar: Story = {
  render: () => (
    <div className={row}>
      <IconButton icon="undo" label="Undo" tooltip />
      <IconButton icon="redo" label="Redo" tooltip />
      <IconButton icon="scissors" label="Cut selection" tooltip />
      <IconButton icon="duplicate" label="Duplicate to new layer" tooltip />
      <IconButton icon="trash" label="Delete layer" tone="orange" tooltip />
      <IconButton icon="close" label="Close" size="sm" tooltip />
    </div>
  ),
};

export const Transport: Story = {
  render: () => (
    <div className={row}>
      <IconButton icon="record" label="Record" size="lg" round tone="orange" />
      <IconButton icon="play" label="Play" size="lg" round />
      <IconButton icon="stop" label="Stop" size="lg" round tone="dark" />
    </div>
  ),
};
