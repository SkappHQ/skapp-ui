import React, { useState } from "react";
import CloseIcon from "../../../icons/CloseIcon";

export interface GanttPoint {
  x: number;
  y: number;
}

interface GanttDependencyArrowBaseProps
  extends Omit<
    React.SVGProps<SVGSVGElement>,
    "className" | "from" | "to" | "ref" | "onSelect"
  > {
  from: GanttPoint;
  to: GanttPoint;
  color?: string;
  selectedColor?: string;
  isDashed?: boolean;
  isSelected?: boolean;
  className?: string;
}

type GanttDependencyArrowSelectProps =
  | { onSelect: () => void; label: string }
  | { onSelect?: never; label?: string };

type GanttDependencyArrowRemoveProps =
  | { onRemove: () => void; removeLabel: string }
  | { onRemove?: never; removeLabel?: never };

export type GanttDependencyArrowProps = GanttDependencyArrowBaseProps &
  GanttDependencyArrowSelectProps &
  GanttDependencyArrowRemoveProps;

const ARROW_SIZE = 5;
const ARROW_TIP_GAP = 2;
const LOOP_REACH = 24;
const LOOP_MAX_HEIGHT = 30;

const getBend = (from: GanttPoint, to: GanttPoint) =>
  Math.max(30, Math.min(80, Math.abs(to.x - from.x) / 2));

const getCurvePath = (from: GanttPoint, to: GanttPoint) => {
  const bend = getBend(from, to);
  return `M ${from.x} ${from.y} C ${from.x + bend} ${from.y}, ${to.x - bend} ${to.y}, ${to.x} ${to.y}`;
};

const getLoopPath = (from: GanttPoint, to: GanttPoint) => {
  const rowDistance = to.y - from.y;
  const loopHeight =
    Math.sign(rowDistance) *
    Math.min(Math.abs(rowDistance) / 2, LOOP_MAX_HEIGHT);
  const lineStart = { x: from.x, y: from.y + loopHeight };
  const lineEnd = { x: to.x, y: to.y - loopHeight };
  const lineWidth = lineEnd.x - lineStart.x;
  const lineHeight = lineEnd.y - lineStart.y;
  const lineLength = Math.hypot(lineWidth, lineHeight);
  const reachX = (lineWidth / lineLength) * LOOP_REACH;
  const reachY = (lineHeight / lineLength) * LOOP_REACH;
  return [
    `M ${from.x} ${from.y}`,
    `C ${from.x + LOOP_REACH} ${from.y}, ${lineStart.x - reachX} ${lineStart.y - reachY}, ${lineStart.x} ${lineStart.y}`,
    `L ${lineEnd.x} ${lineEnd.y}`,
    `C ${lineEnd.x + reachX} ${lineEnd.y + reachY}, ${to.x - LOOP_REACH} ${to.y}, ${to.x} ${to.y}`,
  ].join(" ");
};

const getPath = (from: GanttPoint, to: GanttPoint) => {
  const backwardDistance = from.x - to.x;
  const isLooped = backwardDistance > Math.abs(to.y - from.y) / 2;
  return isLooped ? getLoopPath(from, to) : getCurvePath(from, to);
};

/**
 * @param from - Point the arrow starts at: the right edge of the blocking bar, vertically centred
 * @param to - Point the arrow leads to: the left edge of the blocked bar, vertically centred. The tip stops just before it so the bar does not cover it. When it is well to the left of `from`, the line loops around through the gap between the rows
 * @param color - Any CSS color for the arrow
 * @param selectedColor - Any CSS color for the arrow and close button while selected or focused
 * @param isDashed - Draws a dashed line, e.g. while a link is being dragged
 * @param isSelected - Highlights the arrow and shows the close button
 * @param onSelect - Called when the arrow is clicked or activated from the keyboard. Makes it clickable and focusable
 * @param label - Accessible name of the arrow, e.g. "PM-12 blocks PM-14". Required with `onSelect`
 * @param onRemove - Called when the close button is clicked, or Delete is pressed on the focused arrow
 * @param removeLabel - Accessible name of the close button. Required with `onRemove`
 * @param className - Additional CSS classes for the SVG
 * @returns TSX.Element - Rendered dependency arrow
 */
const GanttDependencyArrow: React.FC<GanttDependencyArrowProps> = ({
  from,
  to,
  color = "var(--color-secondary-icon)",
  selectedColor = "var(--color-primary-accent)",
  isDashed = false,
  isSelected = false,
  onSelect,
  label,
  onRemove,
  removeLabel,
  className = "",
  ...rest
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const isHighlighted = isSelected || isFocused;
  const stroke = isHighlighted ? selectedColor : color;
  const strokeWidth = isHighlighted ? 2 : 1.5;
  const tip = { x: to.x - ARROW_TIP_GAP, y: to.y };
  const path = getPath(from, tip);
  const midpoint = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };

  return (
    <>
      <svg
        aria-hidden={onSelect ? undefined : true}
        width={1}
        height={1}
        className={`pointer-events-none absolute top-0 left-0 overflow-visible ${isHighlighted ? "z-[5]" : "z-[3]"} ${className}`}
        {...rest}
      >
        <path
          d={path}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeDasharray={isDashed ? "4 3" : undefined}
          strokeLinecap="round"
        />
        <path
          d={`M ${tip.x - ARROW_SIZE} ${tip.y - ARROW_SIZE} L ${tip.x} ${tip.y} L ${tip.x - ARROW_SIZE} ${tip.y + ARROW_SIZE}`}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {onSelect && (
          <path
            d={path}
            role="button"
            tabIndex={0}
            aria-label={label}
            aria-pressed={isSelected}
            fill="none"
            stroke="transparent"
            strokeWidth={12}
            className="pointer-events-auto cursor-pointer outline-none"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect();
              } else if (
                onRemove &&
                (e.key === "Delete" || e.key === "Backspace")
              ) {
                e.preventDefault();
                onRemove();
              }
            }}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
        )}
      </svg>
      {isSelected && onRemove && (
        <button
          type="button"
          aria-label={removeLabel}
          className="focus-visible:ring-primary-accent absolute z-[6] -mt-3 -ml-3 grid size-6 cursor-pointer place-items-center rounded-full border-2 bg-white focus-visible:ring-2 focus-visible:outline-none"
          style={{
            left: midpoint.x,
            top: midpoint.y,
            borderColor: selectedColor,
            color: selectedColor,
          }}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
        >
          <CloseIcon width={14} height={14} aria-hidden="true" />
        </button>
      )}
    </>
  );
};

export default GanttDependencyArrow;
