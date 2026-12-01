import React from "react";
import ChevronLeftIcon from "../../../icons/ChevronLeftIcon";
import ChevronRightIcon from "../../../icons/ChevronRightIcon";

export interface VerticalTabProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "disabled"
  > {
  label: string;
  isExpanded?: boolean;
  className?: string;
}

/**
 * A narrow full-height tab with a vertical label, used to expand or collapse
 * an adjacent panel (e.g. the "FIELDS" tab beside the timeline grid).
 * Pass `aria-controls` with the panel's id so screen readers know which
 * panel it controls.
 *
 * @param label - Text shown vertically on the tab
 * @param isExpanded - Whether the panel is expanded; sets `aria-expanded` and the chevron direction
 * @param className - Additional CSS classes for the button
 * @returns TSX.Element - Rendered vertical tab
 */
const VerticalTab: React.FC<VerticalTabProps> = ({
  label,
  isExpanded = false,
  className = "",
  ...rest
}) => (
  <button
    type="button"
    aria-expanded={isExpanded}
    className={`bg-secondary-background text-secondary-text hover:bg-tertiary-background border-secondary-accent flex w-[26px] flex-none cursor-pointer items-center justify-start gap-2 border-0 border-r py-4 text-[10.5px] font-semibold tracking-[0.08em] [writing-mode:vertical-rl] ${className}`}
    {...rest}
  >
    <span className="mt-6">{label}</span>
    {isExpanded ? <ChevronLeftIcon /> : <ChevronRightIcon />}
  </button>
);

export default VerticalTab;
