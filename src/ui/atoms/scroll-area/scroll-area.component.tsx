import React from "react";
import { cva, cx } from "../../../../styled-system/css";

// The frame holds the background and draws the recess shadow in an ::after
// layer stacked above the scrolling content. An inset box-shadow on the
// scroller itself would be painted under the rows' backgrounds (selected /
// hover rows would hide it).
const frame = cva({
  base: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    minHeight: "0",
    _after: {
      content: '""',
      position: "absolute",
      inset: "0",
      zIndex: "1",
      borderRadius: "inherit",
      pointerEvents: "none",
    },
  },
  variants: {
    tone: {
      // Recessed in the aluminium panel.
      light: { bg: "surface.raised", _after: { boxShadow: "well" } },
      // Black window, like the T1000 dial section.
      dark: { bg: "surface.deep", color: "fg.onDark", _after: { boxShadow: "wellDark" } },
      none: { _after: { display: "none" } },
    },
  },
  defaultVariants: { tone: "light" },
});

const scroller = cva({
  base: {
    flex: "1",
    minHeight: "0",
    overflowY: "auto",
    overflowX: "hidden",
    overscrollBehavior: "contain",
    borderRadius: "inherit",
    scrollbarWidth: "thin",
    "&::-webkit-scrollbar": { width: "10px" },
    "&::-webkit-scrollbar-track": { borderRadius: "5px" },
    "&::-webkit-scrollbar-thumb": {
      borderRadius: "5px",
      borderWidth: "2px",
      borderStyle: "solid",
      borderColor: "transparent",
      backgroundClip: "padding-box",
    },
    _focusVisible: {
      outlineWidth: "2px",
      outlineStyle: "solid",
      outlineColor: "focus",
      outlineOffset: "-2px",
    },
  },
  variants: {
    tone: {
      light: {
        scrollbarColor: "{colors.aluminium.400} transparent",
        "&::-webkit-scrollbar-thumb": { bg: "aluminium.400" },
      },
      dark: {
        scrollbarColor: "{colors.aluminium.600} transparent",
        "&::-webkit-scrollbar-thumb": { bg: "aluminium.600" },
      },
      none: {},
    },
  },
  defaultVariants: { tone: "light" },
});

export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: "light" | "dark" | "none";
  /** CSS max-height of the scrollable area (e.g. "240px", "40vh"). */
  maxHeight?: string;
}

/**
 * A vertically scrolling, recessed area with slim themed scrollbars.
 * `className` styles the outer frame (size, radius); every other prop
 * (`role`, `id`, `aria-*`, ref) goes on the scrolling element.
 */
export const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  ({ tone, maxHeight, className, style, tabIndex = 0, ...props }, ref) => (
    <div className={cx(frame({ tone }), className)} style={{ maxHeight, ...style }}>
      <div ref={ref} tabIndex={tabIndex} className={scroller({ tone })} {...props} />
    </div>
  ),
);
ScrollArea.displayName = "ScrollArea";
