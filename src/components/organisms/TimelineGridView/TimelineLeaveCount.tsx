import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import LeaveIcon from "../../../icons/LeaveIcon";

interface TimelineLeaveCountProps {
  count: number;
  label: string;
  details?: React.ReactNode;
}

interface TooltipPosition {
  top: number;
  left: number;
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
 * grid's scroll container doesn't clip it.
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
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const tooltipId = useId();
  const [isHovered, setIsHovered] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [position, setPosition] = useState<TooltipPosition | null>(null);
  const isOpen = (isHovered || isPinned) && !!details;

  const updatePosition = () => {
    const button = buttonRef.current;
    const tooltip = tooltipRef.current;
    if (!button || !tooltip) return;
    const buttonRect = button.getBoundingClientRect();
    const maxLeft = window.innerWidth - tooltip.offsetWidth - VIEWPORT_MARGIN;
    setPosition({
      top: buttonRect.bottom + TOOLTIP_GAP,
      left: Math.max(
        VIEWPORT_MARGIN,
        Math.min(buttonRect.right - tooltip.offsetWidth, maxLeft),
      ),
    });
  };

  useLayoutEffect(() => {
    if (!isOpen) {
      setPosition(null);
      return;
    }
    updatePosition();
  }, [isOpen, details]);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        buttonRef.current?.contains(target) ||
        tooltipRef.current?.contains(target)
      ) {
        return;
      }
      setIsPinned(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsPinned(false);
      setIsHovered(false);
    };
    window.addEventListener("scroll", updatePosition, true);
    window.addEventListener("resize", updatePosition);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", updatePosition, true);
      window.removeEventListener("resize", updatePosition);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!details) {
    return (
      <span role="img" aria-label={label} title={label} className={BADGE_CLASSES}>
        <LeaveIcon width={12} height={12} aria-hidden="true" />
        {count}
      </span>
    );
  }

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setIsPinned((pinned) => !pinned);
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        aria-describedby={isOpen ? tooltipId : undefined}
        className={`${BADGE_CLASSES} focus-visible:ring-primary-accent cursor-pointer focus:outline-none focus-visible:ring-2`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        onClick={handleClick}
      >
        <LeaveIcon width={12} height={12} aria-hidden="true" />
        {count}
      </button>
      {isOpen &&
        createPortal(
          <div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            className="bg-secondary-text pointer-events-auto fixed z-[1000] max-w-sm rounded-md px-2 py-1 text-[11px] text-white shadow-md"
            style={position ?? { top: 0, left: 0, visibility: "hidden" }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {details}
          </div>,
          document.body,
        )}
    </>
  );
};

export default TimelineLeaveCount;
