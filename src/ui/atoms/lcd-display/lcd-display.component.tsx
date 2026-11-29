import React from "react";
import { cva, cx, css } from "../../../../styled-system/css";

/** The LCD window. Exported for NumberInput, which types into the same glass. */
export const lcdGlass = cva({
  base: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "flex-end",
    px: "2.5",
    borderRadius: "4px",
    bg: "lcd.glass",
    boxShadow: "wellDark",
    fontFamily: "segment",
    fontStyle: "italic",
    // DSEG has its own gaps between digits; extra spacing would also be
    // added after the zero-width "." and break the alignment.
    letterSpacing: "0",
    lineHeight: "1",
    whiteSpace: "pre",
    fontVariantNumeric: "tabular-nums",
    // Subtle glass reflection.
    _after: {
      content: '""',
      position: "absolute",
      inset: "0",
      borderRadius: "inherit",
      background: "linear-gradient(170deg, rgba(255,255,255,.08) 0%, rgba(255,255,255,0) 40%)",
      pointerEvents: "none",
    },
  },
  variants: {
    size: {
      sm: { height: "7", fontSize: "16px" },
      md: { height: "10", fontSize: "24px" },
      lg: { height: "14", fontSize: "36px" },
    },
  },
  defaultVariants: { size: "md" },
});

// Unlit segments behind the text, like a real 7-segment display.
export const lcdGhost = css({ position: "absolute", right: "2.5", color: "lcd.off", userSelect: "none" });
export const lcdLit = css({
  position: "relative",
  color: "lcd.on",
  textShadow: "0 0 6px rgba(255,59,31,.7), 0 0 1px rgba(255,59,31,.9)",
});

export interface LcdDisplayProps {
  /** Text to show, e.g. "L.00", "G.28", "Ion", "120". */
  value: string;
  /** Number of digit cells (the Kaossilator has 3). Dots don't take a cell. */
  digits?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Accessible text, if it differs from `value` (e.g. "Program L.00"). */
  label?: string;
}

/** The red 7-segment display of the Kaossilator. */
export const LcdDisplay: React.FC<LcdDisplayProps> = ({
  value,
  digits = 3,
  size,
  className,
  label,
}) => {
  // DSEG7: "." is zero-width (lights the previous digit's decimal point), so
  // only the other characters take a digit cell. Pad with "!" (a blank digit;
  // a space is narrower). The unlit layer shows every segment of every cell,
  // decimal points included: "8." per cell.
  const cells = Math.max(digits, value.replace(/\./g, "").length);
  const text = "!".repeat(cells - value.replace(/\./g, "").length) + value;
  const unlit = "8.".repeat(cells);
  return (
    <span
      className={cx(lcdGlass({ size }), className)}
      role="img"
      aria-label={label ?? value}
    >
      <span className={lcdGhost} aria-hidden>
        {unlit}
      </span>
      <span className={lcdLit} aria-hidden>
        {text}
      </span>
    </span>
  );
};
