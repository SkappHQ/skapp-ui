import React from "react";
import LeaveIcon from "../../../icons/LeaveIcon";

export interface TimelineLeaveCountProps
  extends Omit<
    React.HTMLAttributes<HTMLSpanElement>,
    "className" | "children"
  > {
  count: number;
  label: string;
  className?: string;
}

/**
 * An amber badge with a leave icon and a count, e.g. how many people are on
 * leave in a timeline period. Text props are used as-is (no built-in i18n
 * defaults) — pass translated strings from the consuming app.
 *
 * @param count - Number shown in the badge
 * @param label - Accessible name and hover text, e.g. "2 people on leave"
 * @param className - Additional CSS classes for the badge
 * @returns TSX.Element - Rendered leave count badge
 */
const TimelineLeaveCount: React.FC<TimelineLeaveCountProps> = ({
  count,
  label,
  className = "",
  ...rest
}) => (
  <span
    role="img"
    aria-label={label}
    title={label}
    className={`bg-semantic-amber-background border-lemon-solstice text-semantic-amber-text body3 flex items-center gap-1 rounded-full border px-2 py-0.5 ${className}`}
    {...rest}
  >
    <LeaveIcon width={14} height={14} aria-hidden="true" />
    {count}
  </span>
);

export default TimelineLeaveCount;
