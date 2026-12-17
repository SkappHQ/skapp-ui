import React from "react";
import LeaveIcon from "../../../icons/LeaveIcon";
import TimelineLeaveCountButton from "./TimelineLeaveCountButton";
import { TIMELINE_LEAVE_BADGE_CLASSES } from "./utils";

interface TimelineLeaveCountProps {
  count: number;
  label: string;
  getDetails?: () => React.ReactNode;
}

/**
 * An amber badge with a leave icon and a count of people on leave, shown by
 * TimelineGrid in each upper-row period. With `getDetails`, it is a
 * TimelineLeaveCountButton that shows the details in a tooltip.
 *
 * @param count - Number shown in the badge
 * @param label - Accessible name. Without `getDetails` it is also the hover text, e.g. "2 people on leave"
 * @param getDetails - Returns the content of the tooltip, e.g. who is on leave in the period
 * @returns TSX.Element - Rendered leave count badge
 */
const TimelineLeaveCount: React.FC<TimelineLeaveCountProps> = ({
  count,
  label,
  getDetails,
}) => {
  if (getDetails) {
    return (
      <TimelineLeaveCountButton
        count={count}
        label={label}
        getDetails={getDetails}
      />
    );
  }

  return (
    <span
      role="img"
      aria-label={label}
      title={label}
      className={TIMELINE_LEAVE_BADGE_CLASSES}
    >
      <LeaveIcon width={12} height={12} aria-hidden="true" />
      {count}
    </span>
  );
};

export default TimelineLeaveCount;
