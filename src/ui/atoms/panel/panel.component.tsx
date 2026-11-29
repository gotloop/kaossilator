import React from "react";
import { cva, cx } from "../../../../styled-system/css";

const panel = cva({
  base: {
    position: "relative",
    borderRadius: "panel",
    p: "4",
  },
  variants: {
    tone: {
      // Light aluminium faceplate with a faint brushed texture.
      light: {
        bg: "surface.panel",
        backgroundImage:
          "repeating-linear-gradient(90deg, rgba(255,255,255,.18) 0px, rgba(255,255,255,0) 1px, rgba(0,0,0,.015) 2px, rgba(255,255,255,0) 3px)",
        boxShadow: "panel",
        color: "fg",
      },
      // Black faceplate, like the T1000 dial section.
      dark: {
        bg: "surface.deep",
        color: "fg.onDark",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.08), 0 1px 2px rgba(0,0,0,.3), 0 8px 24px rgba(0,0,0,.2)",
      },
      // A section recessed into a panel.
      inset: {
        bg: "surface.well",
        boxShadow: "well",
        color: "fg",
      },
      // A raised white card sitting on a panel (a layer row, a dialog).
      card: {
        bg: "surface.raised",
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: "border.subtle",
        boxShadow: "inset 0 1px 0 #fff, 0 1px 2px rgba(0,0,0,.12)",
        color: "fg",
      },
      // Mobile bottom sheet: rounded top, drag handle, shadow cast upwards.
      sheet: {
        borderBottomRadius: "0",
        borderTopRadius: "16px",
        pt: "7",
        bg: "surface.panel",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.9), 0 -4px 20px rgba(0,0,0,.18)",
        color: "fg",
        _before: {
          content: '""',
          position: "absolute",
          top: "2.5",
          left: "50%",
          width: "9",
          height: "1",
          transform: "translateX(-50%)",
          borderRadius: "full",
          bg: "aluminium.300",
          boxShadow: "inset 0 1px 1px rgba(0,0,0,.25), 0 1px 0 rgba(255,255,255,.8)",
        },
      },
      // Floating menu / popover over the timeline.
      popover: {
        p: "1",
        borderRadius: "8px",
        bg: "surface.raised",
        boxShadow: "inset 0 1px 0 #fff, 0 0 0 1px rgba(0,0,0,.1), 0 10px 28px rgba(0,0,0,.25)",
        color: "fg",
      },
    },
  },
  defaultVariants: { tone: "light" },
});

export interface PanelProps extends React.ComponentProps<"div"> {
  /** light/dark/inset faceplates, plus the `card`, `sheet` and `popover` surfaces. */
  tone?: "light" | "dark" | "inset" | "card" | "sheet" | "popover";
}

/** A surface that groups controls (the "Surface" atom of components.md). */
export const Panel: React.FC<PanelProps> = ({ tone, className, ...props }) => (
  <div className={cx(panel({ tone }), className)} {...props} />
);
