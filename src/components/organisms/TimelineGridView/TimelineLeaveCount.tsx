import React from "react";
import LeaveIcon from "../../../icons/LeaveIcon";

interface TimelineLeaveCountProps {
  count: number;
  label: string;
}

/**
 * An amber badge with a leave icon and a count of people on leave, shown by
 * TimelineGrid in each upper-row period.
 *
 * @param count - Number shown in the badge
 * @param label - Accessible name and hover text, e.g. "2 people on leave"
 * @returns TSX.Element - Rendered leave count badge
 */
const TimelineLeaveCount: React.FC<TimelineLeaveCountProps> = ({
  count,
  label,
}) => (
  <span
    role="img"
    aria-label={label}
    title={label}
    className="bg-semantic-amber-background border-semantic-amber-accent text-semantic-amber-text body3 flex items-center gap-1 rounded-full border px-3 py-[3px] leading-4"
  >
    <LeaveIcon width={12} height={12} aria-hidden="true" />
    {count}
  </span>
);

export default TimelineLeaveCount;
