import React from "react";
import { cva, cx } from "../../../../styled-system/css";

/** The layer palette, in the order new layers take it. */
export const layerColors = ["yellow", "cyan", "orange", "green", "red", "violet", "blue", "grey"] as const;
export type LayerColor = (typeof layerColors)[number];

// A small coloured plastic insert set into the panel.
const swatch = cva({
  base: {
    display: "inline-block",
    flexShrink: "0",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,.35), inset 0 -1px 0 rgba(0,0,0,.18), 0 0 0 1px rgba(0,0,0,.18)",
  },
  variants: {
    color: {
      yellow: { bg: "layer.yellow" },
      cyan: { bg: "layer.cyan" },
      orange: { bg: "layer.orange" },
      green: { bg: "layer.green" },
      red: { bg: "layer.red" },
      violet: { bg: "layer.violet" },
      blue: { bg: "layer.blue" },
      grey: { bg: "layer.grey" },
    },
    shape: {
      /** Tall bar at the start of a layer row. */
      bar: { width: "4px", height: "6", borderRadius: "2px" },
      square: { width: "3", height: "3", borderRadius: "2px" },
      dot: { width: "2.5", height: "2.5", borderRadius: "full" },
    },
  },
  defaultVariants: { color: "yellow", shape: "bar" },
});

export interface ColorSwatchProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "color"> {
  color?: LayerColor;
  shape?: "bar" | "square" | "dot";
}

/** Shows a layer's colour. Decorative: the layer name carries the meaning. */
export const ColorSwatch: React.FC<ColorSwatchProps> = ({ color, shape, className, ...props }) => (
  <span aria-hidden className={cx(swatch({ color, shape }), className)} {...props} />
);
