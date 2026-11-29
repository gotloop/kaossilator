import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef } from "react";
import { css } from "../../../../styled-system/css";
import { Divider } from "../divider/divider.component";
import { Panel } from "../panel/panel.component";
import { MenuItem } from "./menu-item.component";

const meta = {
  title: "Atoms/MenuItem",
  component: MenuItem,
  args: { children: "Duplicate to new layer", icon: "duplicate", shortcut: "D", danger: false, disabled: false },
} satisfies Meta<typeof MenuItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <Panel tone="popover" className={css({ width: "260px" })}>
      <MenuItem {...args} />
    </Panel>
  ),
};

/**
 * The timeline selection menu. The ↑/↓/Home/End focus handling here is story
 * code: it'll live in the ContextMenu molecule.
 */
export const SelectionMenu: Story = {
  render: function Render() {
    const menu = useRef<HTMLDivElement>(null);
    const onKeyDown = (e: React.KeyboardEvent) => {
      const items = [...(menu.current?.querySelectorAll<HTMLElement>("[role=menuitem]:not(:disabled)") ?? [])];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      items[(next + items.length) % items.length]?.focus();
    };
    return (
      <Panel
        ref={menu}
        tone="popover"
        role="menu"
        aria-label="Selection"
        tabIndex={-1}
        onKeyDown={onKeyDown}
        className={css({ width: "260px", display: "flex", flexDirection: "column", gap: "0.5" })}
      >
        <MenuItem icon="duplicate" shortcut="D">
          Duplicate to new layer
        </MenuItem>
        <MenuItem icon="note" shortcut="Q">
          Re-quantize to scale
        </MenuItem>
        <MenuItem icon="scissors" disabled>
          Split layer
        </MenuItem>
        <Divider className={css({ my: "1" })} />
        <MenuItem icon="trash" shortcut="Del" danger>
          Erase selection
        </MenuItem>
      </Panel>
    );
  },
};
