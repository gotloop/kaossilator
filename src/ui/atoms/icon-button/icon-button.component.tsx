import React from "react";
import { cx } from "../../../../styled-system/css";
import { buttonStyle, type ButtonSize, type ButtonTone } from "../button/button.component";
import { Icon, type IconName } from "../icon/icon.component";
import { Tooltip } from "../tooltip/tooltip.component";

const iconSizes: Record<ButtonSize, number> = { sm: 12, md: 16, lg: 20 };

export interface IconButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "aria-label"> {
  icon: IconName;
  /** Required accessible name, since there's no visible text. */
  label: string;
  tone?: ButtonTone;
  size?: ButtonSize;
  round?: boolean;
  /** Show `label` (or this content) as a tooltip on hover/focus. */
  tooltip?: boolean | React.ReactNode;
}

/** A square key with only an icon on it: trash on a layer row, sheet close… */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    { icon, label, tone, size = "md", round = false, tooltip, className, type = "button", ...props },
    ref,
  ) => {
    const button = (
      <button
        ref={ref}
        type={type}
        aria-label={label}
        className={cx(buttonStyle({ tone, size, shape: round ? "round" : "square" }), className)}
        {...props}
      >
        <Icon name={icon} size={iconSizes[size]} />
      </button>
    );
    if (!tooltip) return button;
    return <Tooltip content={tooltip === true ? label : tooltip}>{button}</Tooltip>;
  },
);
IconButton.displayName = "IconButton";
