import React from "react";
import PlusIcon from "../../../icons/PlusIcon";
import { TIMELINE_TOOLTIP_CLASSES } from "./utils";

export interface GanttPlaceholderProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  left: number;
  width: number;
  hint?: string;
  className?: string;
}

/**
 * A dashed "+" slot shown in a timeline/Gantt row for an item without dates.
 * Clicking it lets the caller place the item; positioning and click handling
 * are owned by the caller. Sits at z-4. Text props are used as-is (no built-in
 * i18n defaults) — pass translated strings from the consuming app.
 *
 * @param left - X position of the slot, in px
 * @param width - Width of the slot, in px
 * @param hint - Text shown below the slot on hover/focus; also the accessible name. Omit to hide it
 * @param className - Additional CSS classes for the button
 * @returns TSX.Element - Rendered placeholder button
 */
const GanttPlaceholder: React.FC<GanttPlaceholderProps> = ({
  left,
  width,
  hint,
  className = "",
  style,
  "aria-label": ariaLabel,
  ...rest
}) => (
  <button
    type="button"
    aria-label={ariaLabel ?? hint}
    className={`group border-border-surface-secondary bg-secondary-background text-secondary-icon hover:border-secondary-icon hover:bg-tertiary-background focus-visible:bg-tertiary-background focus-visible:ring-primary-accent absolute top-2 z-[4] flex h-6 cursor-pointer items-center justify-center rounded-md border border-dashed transition-colors duration-200 focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    style={{ left, width, ...style }}
    {...rest}
  >
    <PlusIcon />
    {hint && (
      <span
        aria-hidden="true"
        className={`${TIMELINE_TOOLTIP_CLASSES} pointer-events-none absolute top-full right-0 mt-1.5 whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 group-disabled:hidden`}
      >
        {hint}
      </span>
    )}
  </button>
);

export default GanttPlaceholder;
