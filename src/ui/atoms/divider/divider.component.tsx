import React from "react";
import { cva, cx } from "../../../../styled-system/css";

// An engraved groove: a dark line with a light line beside it.
const divider = cva({
  base: { flexShrink: "0", borderStyle: "solid", borderWidth: "0" },
  variants: {
    orientation: {
      horizontal: { width: "100%", height: "0", borderTopWidth: "1px", borderBottomWidth: "1px" },
      vertical: { alignSelf: "stretch", width: "0", borderLeftWidth: "1px", borderRightWidth: "1px" },
    },
    tone: {
      light: {},
      dark: {},
    },
  },
  compoundVariants: [
    {
      orientation: "horizontal",
      tone: "light",
      css: { borderTopColor: "rgba(0,0,0,.16)", borderBottomColor: "rgba(255,255,255,.75)" },
    },
    {
      orientation: "horizontal",
      tone: "dark",
      css: { borderTopColor: "rgba(0,0,0,.7)", borderBottomColor: "rgba(255,255,255,.09)" },
    },
    {
      orientation: "vertical",
      tone: "light",
      css: { borderLeftColor: "rgba(0,0,0,.16)", borderRightColor: "rgba(255,255,255,.75)" },
    },
    {
      orientation: "vertical",
      tone: "dark",
      css: { borderLeftColor: "rgba(0,0,0,.7)", borderRightColor: "rgba(255,255,255,.09)" },
    },
  ],
  defaultVariants: { orientation: "horizontal", tone: "light" },
});

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  tone?: "light" | "dark";
}

/** A groove engraved in the panel, between sections or menu groups. */
export const Divider: React.FC<DividerProps> = ({ orientation = "horizontal", tone, className, ...props }) => (
  <div
    role="separator"
    aria-orientation={orientation}
    className={cx(divider({ orientation, tone }), className)}
    {...props}
  />
);
