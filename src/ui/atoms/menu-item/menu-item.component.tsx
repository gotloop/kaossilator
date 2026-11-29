import React from "react";
import { css, cva, cx } from "../../../../styled-system/css";
import { Icon, type IconName } from "../icon/icon.component";
import { Kbd } from "../kbd/kbd.component";

const item = cva({
  base: {
    display: "flex",
    alignItems: "center",
    gap: "2.5",
    width: "100%",
    minHeight: "8",
    px: "2.5",
    borderRadius: "4px",
    bg: "transparent",
    borderWidth: "0",
    fontFamily: "body",
    fontSize: "13px",
    textAlign: "left",
    cursor: "pointer",
    userSelect: "none",
    outline: "none",
    transition: "background 80ms",
    _disabled: { opacity: 0.45, cursor: "not-allowed" },
  },
  variants: {
    danger: {
      false: {
        color: "fg",
        "&:is(:hover, :focus):not(:disabled)": { bg: "cardCyan.200" },
      },
      true: {
        color: "braunOrange.600",
        "&:is(:hover, :focus):not(:disabled)": { bg: "accent.orange", color: "white" },
      },
    },
  },
  defaultVariants: { danger: false },
});

const labelStyle = css({ flex: "1" });

export interface MenuItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: IconName;
  /** Keyboard shortcut shown on the right, e.g. "Del". */
  shortcut?: string;
  /** Destructive action (Erase, Delete layer). */
  danger?: boolean;
}

/**
 * One action in a popover menu (role="menuitem"). The menu around it handles
 * arrow-key focus; the item only renders and reports clicks.
 */
export const MenuItem = React.forwardRef<HTMLButtonElement, MenuItemProps>(
  ({ icon, shortcut, danger, className, children, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      role="menuitem"
      className={cx(item({ danger }), className)}
      {...props}
    >
      {icon && <Icon name={icon} size={14} />}
      <span className={labelStyle}>{children}</span>
      {shortcut && <Kbd aria-hidden>{shortcut}</Kbd>}
    </button>
  ),
);
MenuItem.displayName = "MenuItem";
