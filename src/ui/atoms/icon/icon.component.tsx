import React from "react";
import { css, cx } from "../../../../styled-system/css";

/**
 * Icons drawn on a 16×16 grid with a 1.6px stroke in `currentColor`, so they
 * take the colour of the key or text they sit in. Solid shapes (record, play,
 * stop) are filled; everything else is a line drawing.
 */
const paths = {
  record: <circle cx="8" cy="8" r="5" fill="currentColor" stroke="none" />,
  play: <path d="M5 3.2 12.8 8 5 12.8Z" fill="currentColor" stroke="none" />,
  stop: <rect x="3.8" y="3.8" width="8.4" height="8.4" rx="1" fill="currentColor" stroke="none" />,
  trash: (
    <>
      <path d="M2.8 4.5h10.4" />
      <path d="M6.2 4.5V2.8h3.6v1.7" />
      <path d="m4.3 4.5.8 8.7h5.8l.8-8.7" />
      <path d="M6.8 7v3.8M9.2 7v3.8" />
    </>
  ),
  undo: (
    <>
      <path d="M5.2 3 2.4 5.8l2.8 2.8" />
      <path d="M2.6 5.8h6.9a3.6 3.6 0 0 1 0 7.2H6.3" />
    </>
  ),
  redo: (
    <>
      <path d="m10.8 3 2.8 2.8-2.8 2.8" />
      <path d="M13.4 5.8H6.5a3.6 3.6 0 0 0 0 7.2h3.2" />
    </>
  ),
  check: <path d="m2.8 8.6 3.4 3.4 7-8" />,
  close: <path d="m3.8 3.8 8.4 8.4m0-8.4-8.4 8.4" />,
  plus: <path d="M8 3v10M3 8h10" />,
  minus: <path d="M3 8h10" />,
  scissors: (
    <>
      <circle cx="4.5" cy="11.6" r="2" />
      <circle cx="11.5" cy="11.6" r="2" />
      <path d="M5.8 10.1 12 2.6M10.2 10.1 4 2.6" />
    </>
  ),
  duplicate: (
    <>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 3.2v-.2a.8.8 0 0 0-.8-.8H3a.8.8 0 0 0-.8.8v6.7c0 .4.4.8.8.8h.2" />
    </>
  ),
  note: (
    <>
      <circle cx="5.6" cy="12" r="2.1" fill="currentColor" stroke="none" />
      <path d="M7.6 12V2.8l4.6 1.6v2.4L7.6 5.2" />
    </>
  ),
  chevronDown: <path d="m4 6 4 4 4-4" />,
  chevronUp: <path d="m4 10 4-4 4 4" />,
  chevronLeft: <path d="m10 4-4 4 4 4" />,
  chevronRight: <path d="m6 4 4 4-4 4" />,
  // Tab bar icons.
  sound: <path d="M1.5 8c1.6-5.4 3.7-5.4 5.3 0s3.7 5.4 5.3 0c.5-1.6 1.1-2.6 2.4-2.6" />,
  tempo: (
    <>
      <path d="M5.6 2.5h4.8L13 13.5H3z" />
      <path d="m8 10.5 4-6.5" />
    </>
  ),
  loop: (
    <>
      <path d="M13 8a5 5 0 1 1-1.5-3.6" />
      <path d="M12 1.8v2.8H9.2" />
    </>
  ),
  layers: (
    <>
      <path d="M8 2.2 14 5.3 8 8.4 2 5.3z" />
      <path d="m2 8.2 6 3.1 6-3.1" />
      <path d="m2 11 6 3.1 6-3.1" />
    </>
  ),
  edit: (
    <>
      <path d="m10.4 2.8 2.8 2.8-7.6 7.6H2.8v-2.8z" />
      <path d="m8.8 4.4 2.8 2.8" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;
export const iconNames = Object.keys(paths) as IconName[];

const icon = css({ display: "inline-block", flexShrink: "0", verticalAlign: "middle" });

export interface IconProps extends Omit<React.SVGAttributes<SVGSVGElement>, "name"> {
  name: IconName;
  /** Width and height in px (default 16). */
  size?: number;
  /**
   * Accessible name. Leave it out when the icon sits next to text or inside
   * a labelled button: it's then decorative and hidden from assistive tech.
   */
  label?: string;
}

/** A line icon from the faceplate's icon set. */
export const Icon: React.FC<IconProps> = ({ name, size = 16, label, className, ...props }) => (
  <svg
    viewBox="0 0 16 16"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cx(icon, className)}
    {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    focusable={false}
    {...props}
  >
    {paths[name]}
  </svg>
);
