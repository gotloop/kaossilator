import React from "react";
import { cva, cx } from "../../../../styled-system/css";

const text = cva({
  base: { fontFamily: "body", lineHeight: "1.4" },
  variants: {
    variant: {
      body: { fontSize: "13px", fontWeight: "400" },
      strong: { fontSize: "13px", fontWeight: "700" },
      muted: { fontSize: "13px", fontWeight: "400" },
      hint: { fontSize: "11px", fontWeight: "400" },
    },
    tone: {
      light: {},
      dark: {},
    },
    truncate: {
      true: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: "0" },
    },
  },
  compoundVariants: [
    { variant: ["body", "strong"], tone: "light", css: { color: "fg" } },
    { variant: ["body", "strong"], tone: "dark", css: { color: "fg.onDark" } },
    { variant: "muted", tone: "light", css: { color: "fg.muted" } },
    { variant: "muted", tone: "dark", css: { color: "fg.onDarkMuted" } },
    { variant: "hint", tone: "light", css: { color: "fg.subtle" } },
    { variant: "hint", tone: "dark", css: { color: "aluminium.500" } },
  ],
  defaultVariants: { variant: "body", tone: "light" },
});

export type TextVariant = "body" | "strong" | "muted" | "hint";

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TextVariant;
  tone?: "light" | "dark";
  /** Cut off with an ellipsis instead of wrapping (pair with a Tooltip). */
  truncate?: boolean;
  as?: "span" | "p" | "div";
}

/** Running text: names, sub-labels and small grey hints. */
export const Text: React.FC<TextProps> = ({
  variant,
  tone,
  truncate,
  as: Tag = "span",
  className,
  ...props
}) => <Tag className={cx(text({ variant, tone, truncate }), className)} {...props} />;
