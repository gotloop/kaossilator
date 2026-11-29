import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "../../../../styled-system/css";
import { Button } from "../button/button.component";
import { Text } from "../text/text.component";
import { Icon, iconNames } from "./icon.component";

const grid = css({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(96px, 1fr))",
  gap: "3",
  maxWidth: "720px",
});
const cell = css({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "2",
  py: "3",
  borderRadius: "key",
  bg: "surface.raised",
  boxShadow: "well",
});
const row = css({ display: "flex", gap: "3", alignItems: "center", flexWrap: "wrap" });

const meta = {
  title: "Atoms/Icon",
  component: Icon,
  args: { name: "record", size: 24 },
  argTypes: { name: { control: "select", options: iconNames } },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Gallery: Story = {
  render: () => (
    <div className={grid}>
      {iconNames.map((name) => (
        <div key={name} className={cell}>
          <Icon name={name} size={24} />
          <Text variant="hint">{name}</Text>
        </div>
      ))}
    </div>
  ),
};

/** Icons take the key's text colour and sit next to the label. */
export const InButtons: Story = {
  render: () => (
    <div className={row}>
      <Button>
        <Icon name="check" /> Keep
      </Button>
      <Button>
        <Icon name="undo" /> Discard
      </Button>
      <Button tone="orange">
        <Icon name="trash" /> Clear all
      </Button>
      <Button tone="dark" size="lg">
        <Icon name="record" /> REC
      </Button>
    </div>
  ),
};
