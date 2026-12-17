import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import LeaveIcon from "../../../icons/LeaveIcon";
import { Popper } from "../../molecules/Popper";
import {
  TIMELINE_LEAVE_BADGE_CLASSES,
  TIMELINE_TOOLTIP_CLASSES,
} from "./utils";

interface TimelineLeaveCountButtonProps {
  count: number;
  label: string;
  getDetails: () => React.ReactNode;
}

const TOOLTIP_GAP = 6;
const VIEWPORT_MARGIN = 8;
const HOVER_CLOSE_DELAY_MS = 120;

const isEmptyDetails = (details: React.ReactNode) =>
  details === null ||
  details === undefined ||
  details === false ||
  details === "";

/**
 * The leave count badge as a button that shows the period's details in a
 * tooltip. It opens on hover and on keyboard focus, stays open while the
 * pointer is over the tooltip, and stays open after a click until it is
 * clicked again, Escape is pressed, the pointer goes down outside, focus moves
 * on or the badge scrolls out of view. `getDetails` is called only while the
 * tooltip is open; when it returns nothing, the tooltip shows `label`.
 *
 * @param count - Number shown in the badge
 * @param label - Accessible name, and the tooltip text when `getDetails` returns nothing
 * @param getDetails - Returns the content of the tooltip, e.g. who is on leave in the period
 * @returns TSX.Element - Rendered leave count button with its tooltip
 */
const TimelineLeaveCountButton: React.FC<TimelineLeaveCountButtonProps> = ({
  count,
  label,
  getDetails,
}) => {
  const tooltipId = useId();
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const hoverCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isOpen = isHovered || isFocused || isPinned;

  const clearHoverCloseTimer = () => {
    if (hoverCloseTimer.current === null) return;
    clearTimeout(hoverCloseTimer.current);
    hoverCloseTimer.current = null;
  };

  const handleClose = useCallback(() => {
    if (hoverCloseTimer.current !== null) {
      clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    setIsPinned(false);
    setIsHovered(false);
    setIsFocused(false);
    setIsDismissed(true);
  }, []);

  useEffect(() => {
    const timer = hoverCloseTimer;
    return () => {
      if (timer.current !== null) clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleDocumentKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopImmediatePropagation();
      handleClose();
    };
    document.addEventListener("keydown", handleDocumentKeyDown, true);
    return () =>
      document.removeEventListener("keydown", handleDocumentKeyDown, true);
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (!isOpen || !anchorEl) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) handleClose();
    });
    observer.observe(anchorEl);
    return () => observer.disconnect();
  }, [isOpen, anchorEl, handleClose]);

  const handleMouseEnter = () => {
    clearHoverCloseTimer();
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    clearHoverCloseTimer();
    hoverCloseTimer.current = setTimeout(() => {
      hoverCloseTimer.current = null;
      setIsHovered(false);
    }, HOVER_CLOSE_DELAY_MS);
  };

  const handleFocus = (event: React.FocusEvent<HTMLButtonElement>) => {
    if (isDismissed || !event.currentTarget.matches(":focus-visible")) return;
    setIsFocused(true);
  };

  const handleBlur = (event: React.FocusEvent<HTMLButtonElement>) => {
    if (document.activeElement === event.currentTarget) return;
    setIsFocused(false);
    setIsDismissed(false);
    if (!isHovered) setIsPinned(false);
  };

  const handleClick = () => {
    if (isPinned) {
      handleClose();
      return;
    }
    setIsPinned(true);
  };

  const handleTooltipClick = (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation();
  };

  const details = isOpen ? getDetails() : null;

  return (
    <>
      <button
        ref={setAnchorEl}
        type="button"
        aria-label={label}
        aria-describedby={isOpen ? tooltipId : undefined}
        className={`${TIMELINE_LEAVE_BADGE_CLASSES} hover:border-semantic-amber-text focus-visible:ring-primary-accent cursor-pointer focus:outline-none focus-visible:ring-2`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onClick={handleClick}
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
            isFlip
            disableAutoFocus
            handleClose={handleClose}
            containerClassName={`${TIMELINE_TOOLTIP_CLASSES} max-w-[min(24rem,calc(100vw-16px))]`}
          >
            <div
              className="max-h-[50vh] overflow-y-auto break-words"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onClick={handleTooltipClick}
            >
              {isEmptyDetails(details) ? label : details}
            </div>
          </Popper>,
          document.body,
        )}
    </>
  );
};

export default TimelineLeaveCountButton;
