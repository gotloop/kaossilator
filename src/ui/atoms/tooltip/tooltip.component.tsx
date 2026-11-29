import React, { useEffect, useId, useRef, useState } from "react";
import { css, cva } from "../../../../styled-system/css";

const anchor = css({ position: "relative", display: "inline-flex" });

// A small black tag with white print, like the labels on a Braun dial.
const bubble = cva({
  base: {
    position: "absolute",
    left: "50%",
    zIndex: "10",
    px: "2",
    py: "1",
    borderRadius: "3px",
    bg: "surface.deep",
    color: "fg.onDark",
    fontFamily: "body",
    fontSize: "11px",
    fontWeight: "600",
    letterSpacing: "0.04em",
    lineHeight: "1.3",
    whiteSpace: "nowrap",
    pointerEvents: "none",
    boxShadow: "0 2px 6px rgba(0,0,0,.3)",
    opacity: "0",
    visibility: "hidden",
    transitionProperty: "opacity, transform, visibility",
    transitionDuration: "120ms",
    transitionTimingFunction: "ease-out",
    // Arrow.
    _after: {
      content: '""',
      position: "absolute",
      left: "50%",
      width: "6px",
      height: "6px",
      bg: "surface.deep",
      transform: "translateX(-50%) rotate(45deg)",
    },
    "&[data-open=true]": { opacity: "1", visibility: "visible" },
  },
  variants: {
    placement: {
      top: {
        bottom: "calc(100% + 8px)",
        transform: "translate(-50%, 3px)",
        "&[data-open=true]": { transform: "translate(-50%, 0)" },
        _after: { top: "calc(100% - 3px)" },
      },
      bottom: {
        top: "calc(100% + 8px)",
        transform: "translate(-50%, -3px)",
        "&[data-open=true]": { transform: "translate(-50%, 0)" },
        _after: { bottom: "calc(100% - 3px)" },
      },
    },
  },
  defaultVariants: { placement: "top" },
});

export interface TooltipProps {
  content: React.ReactNode;
  /** A single focusable element, e.g. an IconButton. */
  children: React.ReactElement<{ "aria-describedby"?: string }>;
  placement?: "top" | "bottom";
  /** Hover delay in ms before showing. Keyboard focus shows it at once. */
  delay?: number;
}

/**
 * A hint shown on hover (mouse/pen) or keyboard focus, hidden on Escape.
 * The trigger gets `aria-describedby` pointing at it, so it's read as a
 * description; it never replaces the trigger's own accessible name.
 */
export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  placement,
  delay = 400,
}) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  const clear = () => window.clearTimeout(timer.current);
  const show = (after = 0) => {
    clear();
    timer.current = window.setTimeout(() => setOpen(true), after);
  };
  const hide = () => {
    clear();
    setOpen(false);
  };

  useEffect(() => clear, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      window.clearTimeout(timer.current);
      setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const describedBy = [children.props["aria-describedby"], id].filter(Boolean).join(" ");

  return (
    <span
      className={anchor}
      onPointerEnter={(e) => e.pointerType !== "touch" && show(delay)}
      onPointerLeave={hide}
      onPointerDown={hide}
      onFocus={(e) => {
        // Only for keyboard focus; a click already shows what it does.
        if (e.target.matches(":focus-visible")) show();
      }}
      onBlur={hide}
    >
      {React.cloneElement(children, { "aria-describedby": describedBy })}
      <span id={id} role="tooltip" data-open={open} className={bubble({ placement })}>
        {content}
      </span>
    </span>
  );
};
