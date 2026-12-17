import React, { useId, useState } from "react";
import { createPortal } from "react-dom";
import LeaveIcon from "../../../icons/LeaveIcon";
import { Popper } from "../../molecules/Popper";

interface TimelineLeaveCountProps {
  count: number;
  label: string;
  details?: React.ReactNode;
}

const TOOLTIP_GAP = 6;
const VIEWPORT_MARGIN = 8;

const BADGE_CLASSES =
  "bg-semantic-amber-background border-semantic-amber-accent text-semantic-amber-text body3 flex shrink-0 items-center gap-1 rounded-full border px-3 py-0.5";

/**
 * An amber badge with a leave icon and a count of people on leave, shown by
 * TimelineGrid in each upper-row period. With `details`, the badge is a button
 * that shows them in a tooltip below it on hover or focus, and keeps it open
 * when clicked until it is clicked again, Escape is pressed or the pointer
 * goes down outside. The tooltip is rendered in `document.body`, so the
 * grid's scroll container and sticky header don't clip or cover it.
 *
 * @param count - Number shown in the badge
 * @param label - Accessible name and hover text, e.g. "2 people on leave"
 * @param details - Content of the tooltip, e.g. who is on leave in the period
 * @returns TSX.Element - Rendered leave count badge
 */
const TimelineLeaveCount: React.FC<TimelineLeaveCountProps> = ({
  count,
  label,
  details,
}) => {
  const tooltipId = useId();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const isOpen = isHovered || isPinned;

  if (!details) {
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

  const handleShowTooltip = () => setIsHovered(true);

  const handleHideTooltip = () => setIsHovered(false);

  const handleClose = () => {
    setIsPinned(false);
    setIsHovered(false);
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setIsPinned((pinned) => !pinned);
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
        className={`${BADGE_CLASSES} focus-visible:ring-primary-accent cursor-pointer focus:outline-none focus-visible:ring-2`}
        onMouseEnter={handleShowTooltip}
        onMouseLeave={handleHideTooltip}
        onFocus={handleShowTooltip}
        onBlur={handleHideTooltip}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <LeaveIcon width={12} height={12} aria-hidden="true" />
        {count}
      </button>
      {createPortal(
        <Popper
          anchorEl={anchorEl}
          open={isOpen}
          id={tooltipId}
          position="bottom-end"
          positionStrategy="fixed"
          ariaRole="tooltip"
          offset={TOOLTIP_GAP}
          viewportPadding={VIEWPORT_MARGIN}
          disableAutoFocus
          handleClose={handleClose}
          containerClassName="bg-secondary-text max-w-sm rounded-md px-2 py-1 text-[11px] text-white shadow-md"
        >
          {details}
        </Popper>,
        document.body,
      )}
    </>
  );
};

export default TimelineLeaveCount;
