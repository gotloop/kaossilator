import type { Meta, StoryObj } from "@storybook/react-vite";
import { css } from "../../../../styled-system/css";
import { Button } from "../button/button.component";
import { Kbd } from "../kbd/kbd.component";
import { Text } from "../text/text.component";
import { Tooltip } from "./tooltip.component";

const row = css({ display: "flex", gap: "4", alignItems: "center", pt: "10" });

const meta = {
  title: "Atoms/Tooltip",
  component: Tooltip,
  args: { content: "Tap to set the tempo", children: <Button>TAP</Button> },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { render: (args) => <div className={row}><Tooltip {...args} /></div> };

export const WithShortcut: Story = {
  render: () => (
    <div className={row}>
      <Tooltip
        content={
          <>
            Record <Kbd>R</Kbd>
          </>
        }
      >
        <Button tone="orange">REC</Button>
      </Tooltip>
      <Tooltip content="Below the key" placement="bottom">
        <Button>Bottom</Button>
      </Tooltip>
      <Tooltip content="Lead synth with a very long program name">
        <button type="button" className={css({ maxWidth: "120px", bg: "transparent", border: "0", p: "0" })}>
          <Text truncate as="span" className={css({ display: "block" })}>
            Lead synth with a very long program name
          </Text>
        </button>
      </Tooltip>
    </div>
  ),
};
