import React from "react";

export type NumberMarkerState =
  | "default"
  | "hover"
  | "selected"
  | "complete"
  | "error"
  | "disabled";

export type NumberMarkerSize = 20 | 24 | 32;

/**
 * A small circle that holds a number, or a tick when its state is "complete". It numbers list items
 * and options, and can show a step or status. It is decorative unless `label` is given.
 *
 * @param number - Number shown inside; ignored when `state` is "complete", which shows a tick
 * @param state - Visual state of the marker; it is set by the parent, so "hover" does not react to the pointer on its own
 * @param size - Diameter of the circle in pixels: 20, 24 or 32
 * @param label - Text that gives the marker a meaning for screen readers, e.g. "Step 2, complete"; without it the marker is hidden from them
 * @param className - Additional class names for the root element
 * @param rest - Other HTML attributes, applied to the root element
 * @returns TSX.Element - Rendered number marker
 */
export interface NumberMarkerProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  number: number | string;
  state?: NumberMarkerState;
  size?: NumberMarkerSize;
  label?: string;
  className?: string;
}

const STATE_STYLES: Record<NumberMarkerState, string> = {
  default: "border-secondary-icon text-secondary-icon",
  hover: "bg-tertiary-background border-secondary-icon text-secondary-text",
  selected: "bg-primary-background border-primary-accent text-primary-text",
  complete:
    "bg-semantic-green-background border-semantic-green-accent text-semantic-green-text",
  error:
    "bg-semantic-red-background border-semantic-red-accent text-semantic-red-text",
  disabled:
    "bg-secondary-background border-secondary-accent text-secondary-accent",
};

const SIZE_STYLES: Record<NumberMarkerSize, string> = {
  20: "size-5 text-[11px] font-medium",
  24: "size-6 subtitle4",
  32: "size-8 subtitle3",
};

const TICK_STYLES: Record<NumberMarkerSize, string> = {
  20: "size-3",
  24: "size-[15px]",
  32: "size-5",
};

const NumberMarker: React.FC<NumberMarkerProps> = ({
  number,
  state = "default",
  size = 24,
  label,
  className = "",
  ...rest
}) => (
  <span
    {...rest}
    aria-hidden={label ? undefined : true}
    className={`box-border inline-flex shrink-0 items-center justify-center rounded-full border-[1.5px] ${SIZE_STYLES[size]} ${STATE_STYLES[state]} ${className}`}
  >
    {label && <span className="sr-only">{label}</span>}
    {state === "complete" ? (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        className={TICK_STYLES[size]}
      >
        <path d="M5.5 12.5l4.2 4.2L18.5 7.5" />
      </svg>
    ) : (
      <span aria-hidden={label ? true : undefined}>{number}</span>
    )}
  </span>
);

export default NumberMarker;
