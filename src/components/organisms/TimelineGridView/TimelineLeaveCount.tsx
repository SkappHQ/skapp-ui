import React, { useId, useState } from "react";
import { createPortal } from "react-dom";
import LeaveIcon from "../../../icons/LeaveIcon";
import { Popper } from "../../molecules/Popper";
import { TIMELINE_TOOLTIP_CLASSES } from "./utils";

interface TimelineLeaveCountProps {
  count: number;
  label: string;
  getDetails?: () => React.ReactNode;
}

const TOOLTIP_GAP = 6;
const VIEWPORT_MARGIN = 8;

const BADGE_CLASSES =
  "bg-semantic-amber-background border-semantic-amber-accent text-semantic-amber-text body3 flex shrink-0 items-center gap-1 rounded-full border px-3 py-0.5";

/**
 * An amber badge with a leave icon and a count of people on leave, shown by
 * TimelineGrid in each upper-row period. With `getDetails`, the badge is a
 * button that shows the details in a tooltip below it on hover or focus, and
 * keeps it open when clicked until it is clicked again, Escape is pressed or
 * the pointer goes down outside. `getDetails` is called only while the
 * tooltip is open. The tooltip is rendered in `document.body`, so the grid's
 * scroll container and sticky header don't clip or cover it.
 *
 * @param count - Number shown in the badge
 * @param label - Accessible name and hover text, e.g. "2 people on leave"
 * @param getDetails - Returns the content of the tooltip, e.g. who is on leave in the period
 * @returns TSX.Element - Rendered leave count badge
 */
const TimelineLeaveCount: React.FC<TimelineLeaveCountProps> = ({
  count,
  label,
  getDetails,
}) => {
  const tooltipId = useId();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const isOpen = isHovered || isFocused || isPinned;

  if (!getDetails) {
    return (
      <span
        role="img"
        aria-label={label}
        title={label}
        className={BADGE_CLASSES}
      >
        <LeaveIcon width={12} height={12} aria-hidden="true" />
        {count}
      </span>
    );
  }

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => setIsHovered(false);

  const handleFocus = () => setIsFocused(true);

  const handleBlur = () => setIsFocused(false);

  const handleClose = () => {
    setIsPinned(false);
    setIsHovered(false);
    setIsFocused(false);
  };

  const handleClick = () => {
    if (isPinned) {
      handleClose();
      return;
    }
    setIsPinned(true);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Escape") handleClose();
  };

  return (
    <>
      <button
        ref={setAnchorEl}
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        aria-describedby={isOpen ? tooltipId : undefined}
        className={`${BADGE_CLASSES} hover:border-semantic-amber-text focus-visible:ring-primary-accent cursor-pointer focus:outline-none focus-visible:ring-2`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <LeaveIcon width={12} height={12} aria-hidden="true" />
        {count}
      </button>
      {isOpen &&
        createPortal(
          <Popper
            anchorEl={anchorEl}
            open
            id={tooltipId}
            position="bottom-end"
            positionStrategy="fixed"
            ariaRole="tooltip"
            offset={TOOLTIP_GAP}
            viewportPadding={VIEWPORT_MARGIN}
            disableAutoFocus
            handleClose={handleClose}
            containerClassName={`${TIMELINE_TOOLTIP_CLASSES} max-w-sm`}
          >
            {getDetails()}
          </Popper>,
          document.body,
        )}
    </>
  );
};

export default TimelineLeaveCount;
