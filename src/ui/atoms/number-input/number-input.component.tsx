import React, { useEffect, useEffectEvent, useRef, useState } from "react";
import { css, cva, cx } from "../../../../styled-system/css";
import { lcdGlass } from "../lcd-display/lcd-display.component";
import { formatNumber, normalize, parseNumber } from "./number-input.utils";

// Stacks the unlit "888" under the real input. The ghost is an inert input
// too, so the browser lays out both texts identically and the segments line up.
const stack = css({ position: "relative", display: "inline-flex" });

const focusRing = css({
  "&:has(input:focus-visible)": {
    outlineWidth: "2px",
    outlineStyle: "solid",
    outlineColor: "focus",
    outlineOffset: "2px",
  },
});

// A recessed light window, for small numbers inside forms.
const lightWindow = cva({
  base: {
    display: "inline-flex",
    alignItems: "center",
    px: "2.5",
    borderRadius: "key",
    bg: "surface.raised",
    boxShadow: "well",
    fontFamily: "body",
    fontWeight: "600",
    fontVariantNumeric: "tabular-nums",
  },
  variants: {
    size: {
      sm: { height: "7", fontSize: "12px" },
      md: { height: "9", fontSize: "14px" },
      lg: { height: "12", fontSize: "20px" },
    },
  },
  defaultVariants: { size: "md" },
});

const input = cva({
  base: {
    p: "0",
    bg: "transparent",
    borderWidth: "0",
    outline: "none",
    font: "inherit",
    letterSpacing: "inherit",
    textAlign: "right",
    // Vertical drags change the value; once focused, it's a text field.
    cursor: "ns-resize",
    touchAction: "none",
    _focus: { cursor: "text" },
    _disabled: { cursor: "not-allowed", opacity: 0.5 },
  },
  variants: {
    tone: {
      lcd: {
        caretColor: "lcd.on",
        _selection: { bg: "rgba(255,59,31,.35)" },
      },
      light: { color: "fg", _selection: { bg: "cardCyan.200" } },
    },
    layer: {
      lit: { position: "relative" },
      ghost: { position: "absolute", inset: "0", color: "lcd.off", pointerEvents: "none" },
    },
  },
  compoundVariants: [
    {
      tone: "lcd",
      layer: "lit",
      // Inputs clip their text (and its text-shadow) to the content box, so
      // the LCD glow is a drop-shadow filter, applied after the clipping.
      css: {
        color: "lcd.on",
        filter: "drop-shadow(0 0 3px rgba(255,59,31,.65))",
      },
    },
  ],
  defaultVariants: { tone: "lcd", layer: "lit" },
});

export interface NumberInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange" | "size" | "min" | "max" | "step" | "type"
> {
  value: number;
  onValueChange: (value: number) => void;
  /** Accessible name (there's usually an engraved Label next to it instead). */
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  /** `lcd`: the red 7-segment window (BPM). `light`: a plain recessed field. */
  tone?: "lcd" | "light";
  size?: "sm" | "md" | "lg";
  /** Width in digit cells. */
  digits?: number;
  /** Pixels of vertical drag per step (default 4). */
  dragSensitivity?: number;
  /** Spoken value, e.g. "120 BPM". */
  valueText?: string;
}

/**
 * A number you can type, drag up/down, scroll (while focused) or step with
 * the arrow keys (Shift or PageUp/PageDown: ×10, Home/End: min/max).
 * It's an ARIA spinbutton; ± buttons around it belong to a molecule.
 */
export const NumberInput: React.FC<NumberInputProps> = ({
  value,
  onValueChange,
  label,
  min,
  max,
  step = 1,
  tone = "lcd",
  size,
  digits = 3,
  dragSensitivity = 4,
  valueText,
  disabled,
  className,
  onBlur,
  onKeyDown,
  ...props
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const drag = useRef<{
    pointerId: number;
    y: number;
    start: number;
    moved: boolean;
  } | null>(null);
  // Text being typed; null when not editing (shows the formatted value).
  const [draft, setDraft] = useState<string | null>(null);

  const range = { min, max, step };
  const commit = (next: number) => {
    const normalized = normalize(next, range);
    if (normalized !== value) onValueChange(normalized);
  };
  const commitDraft = () => {
    if (draft === null) return;
    const parsed = parseNumber(draft);
    if (parsed !== undefined) commit(parsed);
    setDraft(null);
  };
  const stepBy = (steps: number) => {
    const typed = draft !== null ? parseNumber(draft) : undefined;
    const base = typed ?? value;
    commit(base + steps * step);
    setDraft(null);
  };

  // React's wheel listeners are passive, so preventDefault needs a native one.
  const onWheel = useEffectEvent((e: WheelEvent) => {
    if (
      disabled ||
      document.activeElement !== inputRef.current ||
      e.deltaY === 0
    )
      return;
    e.preventDefault();
    stepBy(e.deltaY < 0 ? 1 : -1);
  });
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    const listener = (e: WheelEvent) => onWheel(e);
    el.addEventListener("wheel", listener, { passive: false });
    return () => el.removeEventListener("wheel", listener);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    const big = e.shiftKey ? 10 : 1;
    const keys: Record<string, (() => void) | undefined> = {
      ArrowUp: () => stepBy(big),
      ArrowDown: () => stepBy(-big),
      PageUp: () => stepBy(10),
      PageDown: () => stepBy(-10),
      Home: min !== undefined ? () => (commit(min), setDraft(null)) : undefined,
      End: max !== undefined ? () => (commit(max), setDraft(null)) : undefined,
      Enter: commitDraft,
      Escape: () => setDraft(null),
    };
    const action = keys[e.key];
    if (action) {
      e.preventDefault();
      action();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLInputElement>) => {
    // Once focused, pointer input places the caret / selects text instead.
    if (
      disabled ||
      e.button !== 0 ||
      document.activeElement === e.currentTarget
    )
      return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      pointerId: e.pointerId,
      y: e.clientY,
      start: value,
      moved: false,
    };
  };
  const handlePointerMove = (e: React.PointerEvent<HTMLInputElement>) => {
    const d = drag.current;
    if (!d || d.pointerId !== e.pointerId) return;
    const dy = d.y - e.clientY;
    if (!d.moved && Math.abs(dy) < 3) return;
    d.moved = true;
    commit(d.start + Math.round(dy / dragSensitivity) * step);
  };
  const handlePointerUp = (e: React.PointerEvent<HTMLInputElement>) => {
    const d = drag.current;
    drag.current = null;
    // A click without a drag starts typing.
    if (d && !d.moved) {
      e.currentTarget.focus();
      e.currentTarget.select();
    }
  };

  const text = draft ?? formatNumber(value, step);
  const isLcd = tone === "lcd";
  // DSEG digits are all 1ch wide (and "." is zero-width).
  const width = isLcd ? `${digits}ch` : `${digits + 0.5}ch`;

  return (
    <span
      className={cx(
        isLcd ? lcdGlass({ size }) : lightWindow({ size }),
        focusRing,
        className,
      )}
    >
      <span className={stack}>
        {isLcd && (
          <input
            aria-hidden
            inert
            readOnly
            tabIndex={-1}
            value={"8.".repeat(digits)}
            style={{ width }}
            className={input({ tone, layer: "ghost" })}
          />
        )}
        <input
          ref={inputRef}
          type="text"
          role="spinbutton"
          inputMode={step % 1 === 0 && (min ?? 0) >= 0 ? "numeric" : "decimal"}
          autoComplete="off"
          spellCheck={false}
          aria-label={label}
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuetext={valueText}
          disabled={disabled}
          value={text}
          style={{ width }}
          className={input({ tone })}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={(e) => {
            commitDraft();
            onBlur?.(e);
          }}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => (drag.current = null)}
          {...props}
        />
      </span>
    </span>
  );
};
