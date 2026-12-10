import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  addDays,
  DayRun,
  differenceInCalendarDays,
  getAutoScrollStep,
  getDayRuns,
  getGanttBarSpan,
  getScrollParent,
} from "./utils";

type GanttBarHandle = "body" | "start" | "end";

export type GanttBarLinkSide = "start" | "end";

export type GanttBarTooltipPlacement = "top" | "bottom";

export type GanttBarVariant = "item" | "level1";

export interface GanttBarDateRange {
  start: Date;
  end: Date;
}

export interface GanttBarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "className"> {
  start: Date;
  end: Date;
  left: number;
  dayWidth: number;
  label?: string;
  variant?: GanttBarVariant;
  color?: string;
  borderColor?: string;
  textColor?: string;
  locale?: string;
  tooltipPlacement?: GanttBarTooltipPlacement;
  leaveDays?: Date[];
  getTooltipText?: (rangeText: string, hasLeave: boolean) => string;
  getLeaveDayTooltip?: (day: Date) => React.ReactNode;
  isDisabled?: boolean;
  onDatesChange?: (start: Date, end: Date) => void;
  onDragChange?: (range: GanttBarDateRange | null) => void;
  onLinkStart?: (
    e: React.PointerEvent<HTMLElement>,
    side: GanttBarLinkSide,
  ) => void;
  className?: string;
}

interface DragState {
  handle: GanttBarHandle;
  pointerOffset: number;
  deltaDays: number;
  start: Date;
  end: Date;
  isEmitted: boolean;
}

interface GanttBarSegment extends DayRun {
  isLeave: boolean;
}

const SEGMENT_GAP = 4;
const SEGMENT_GAP_MAX_DAY_SHARE = 1 / 4;
const SEGMENT_CLASSES = {
  leave:
    "border-semantic-amber-accent bg-[repeating-linear-gradient(135deg,var(--color-semantic-amber-accent)_0_1.5px,var(--color-semantic-amber-background)_1.5px_5px)]",
  work: "border-(--gantt-border) bg-(--gantt-fill)",
};
const VARIANT_COLORS: Record<
  GanttBarVariant,
  { color: string; borderColor?: string; textColor: string }
> = {
  item: {
    color: "var(--color-primary-background)",
    textColor: "var(--color-primary-text)",
  },
  level1: {
    color: "var(--color-label-bg-purple)",
    borderColor: "var(--color-label-text-purple)",
    textColor: "var(--color-label-text-purple)",
  },
};
const EDGE_MIN_BAR_WIDTH = 12;
const EDGE_NARROW_BAR_WIDTH = 24;

const getDragRange = (drag: DragState) => {
  const durationDays = differenceInCalendarDays(drag.end, drag.start);
  const startDelta =
    drag.handle === "end"
      ? 0
      : drag.handle === "start"
        ? Math.min(drag.deltaDays, durationDays)
        : drag.deltaDays;
  const endDelta =
    drag.handle === "start"
      ? 0
      : drag.handle === "end"
        ? Math.max(drag.deltaDays, -durationDays)
        : drag.deltaDays;
  return {
    start: addDays(drag.start, startDelta),
    end: addDays(drag.end, endDelta),
    startDelta,
  };
};

const getBarSegments = (
  leaveDays: Date[],
  start: Date,
  durationDays: number,
): GanttBarSegment[] => {
  const leaveRuns = getDayRuns(
    leaveDays
      .map((day) => differenceInCalendarDays(day, start))
      .filter((index) => index >= 0 && index <= durationDays),
  );
  const segments: GanttBarSegment[] = [];
  let nextIndex = 0;
  leaveRuns.forEach((run) => {
    if (run.firstIndex > nextIndex) {
      segments.push({
        firstIndex: nextIndex,
        lastIndex: run.firstIndex - 1,
        isLeave: false,
      });
    }
    segments.push({ ...run, isLeave: true });
    nextIndex = run.lastIndex + 1;
  });
  if (nextIndex <= durationDays) {
    segments.push({
      firstIndex: nextIndex,
      lastIndex: durationDays,
      isLeave: false,
    });
  }
  return segments;
};

const getTooltipPosition = (
  dayIndex: number | null,
  durationDays: number,
  dayWidth: number,
): React.CSSProperties => {
  if (dayIndex === null) return { left: 0 };
  if (dayIndex > durationDays / 2) {
    return { right: (durationDays - dayIndex) * dayWidth };
  }
  return { left: dayIndex * dayWidth };
};

/**
 * A bar on a TimelineGrid row that can be dragged, resized and linked. While dragging near an edge of the scrolling container, it scrolls sideways.
 *
 * @param start - First day of the bar
 * @param end - Last day of the bar (inclusive)
 * @param left - X position of the start of `start`, in px (e.g. `getOffset(start)` from TimelineGrid)
 * @param dayWidth - Width of one day, in px; drags snap to it
 * @param label - Text shown inside the bar
 * @param variant - Default colors of the bar: "item" (blue) or "level1" (purple, e.g. an epic). `color`, `borderColor` and `textColor` override them
 * @param color - Any CSS color for the bar fill
 * @param borderColor - Any CSS color for the border. Defaults to the variant's border: purple for "level1", or `color` mixed with the primary text color for "item"
 * @param textColor - Any CSS color for the label
 * @param locale - Locale used to format the date range in the tooltip
 * @param tooltipPlacement - Shows the tooltip above or below the bar, e.g. "top" for the last row so it isn't clipped
 * @param leaveDays - Days the assignee is on leave. The bar splits around those inside it, which show as amber hatched segments
 * @param getTooltipText - Text of the hover tooltip, from the formatted date range and whether the bar has leave days, e.g. "SKAPP-42 · Oct 29 – Nov 11 · overlaps approved leave". Defaults to the date range
 * @param getLeaveDayTooltip - Content of the tooltip while the pointer is over a hatched day, e.g. who is on holiday that day. It replaces the bar tooltip (including `getTooltipText`) and lines up with that day, from its left edge in the first half of the bar and its right edge in the second half. Return null, false or an empty string to keep the bar tooltip. Format dates with the same `locale`. The tooltip is visual only, so put anything screen reader users need in the bar's `aria-label`
 * @param isDisabled - Makes the bar read-only: no dragging, resizing, linking or arrow keys
 * @param children - Extra decorative content inside the bar, e.g. an icon. It must not be interactive (the bar is a button); mark it `aria-hidden`
 * @param onDatesChange - Called with the new start and end dates when a drag or key press changes them
 * @param onDragChange - Called with the live dates while dragging, and with null when the drag ends, e.g. to move dependency arrows with the bar
 * @param onLinkStart - Called when a link handle is pressed with the primary button. Shows a handle at each end on hover; the caller tracks the pointer and creates the link (see `GanttDependencyArrow`)
 * @param className - Additional CSS classes for the bar
 * @returns TSX.Element - Rendered Gantt bar
 */
const GanttBar: React.FC<GanttBarProps> = ({
  start,
  end,
  left,
  dayWidth,
  label,
  variant = "item",
  color = VARIANT_COLORS[variant].color,
  borderColor = VARIANT_COLORS[variant].borderColor ??
    `color-mix(in srgb, ${color} 75%, var(--color-primary-text))`,
  textColor = VARIANT_COLORS[variant].textColor,
  locale,
  tooltipPlacement = "bottom",
  leaveDays = [],
  getTooltipText,
  getLeaveDayTooltip,
  isDisabled = false,
  onDatesChange,
  onDragChange,
  onLinkStart,
  className = "",
  style,
  children,
  onPointerDown,
  onPointerMove,
  onPointerLeave,
  onPointerUp,
  onPointerCancel,
  onLostPointerCapture,
  onClickCapture,
  onKeyDown,
  "aria-label": ariaLabel,
  ...rest
}) => {
  const barRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<DragState | null>(null);
  const [hoveredDayIndex, setHoveredDayIndex] = useState<number | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const isClickSuppressedRef = useRef(false);
  const onDragChangeRef = useRef(onDragChange);
  onDragChangeRef.current = onDragChange;
  const leftRef = useRef(left);
  leftRef.current = left;
  const startRef = useRef(start);
  startRef.current = start;
  const scrollParentRef = useRef<HTMLElement | null>(null);
  const pointerXRef = useRef(0);
  const autoScrollFrameRef = useRef<number | null>(null);

  const updateDrag = (next: DragState | null) => {
    dragRef.current = next;
    setDrag(next);
  };

  const stopAutoScroll = () => {
    if (autoScrollFrameRef.current === null) return;
    cancelAnimationFrame(autoScrollFrameRef.current);
    autoScrollFrameRef.current = null;
  };

  const emitDragEndOnUnmount = () => {
    stopAutoScroll();
    if (dragRef.current?.isEmitted) onDragChangeRef.current?.(null);
  };

  useEffect(() => emitDragEndOnUnmount, []);

  const formatter = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" }),
    [locale],
  );

  const durationDays = differenceInCalendarDays(end, start);
  const dragRange = drag && getDragRange(drag);
  const previewStart = dragRange?.start ?? start;
  const previewEnd = dragRange?.end ?? end;
  const dragLeft = drag
    ? left + differenceInCalendarDays(drag.start, start) * dayWidth
    : left;
  const startX = dragLeft + (dragRange?.startDelta ?? 0) * dayWidth;
  const previewDurationDays = differenceInCalendarDays(
    previewEnd,
    previewStart,
  );
  const { left: barLeft, width: barWidth } = getGanttBarSpan(
    startX,
    previewDurationDays,
    dayWidth,
  );
  const segments = getBarSegments(leaveDays, previewStart, previewDurationDays);
  const hasLeave = segments.some((segment) => segment.isLeave);
  const rangeText = formatter.formatRange(previewStart, previewEnd);
  const tooltipText = getTooltipText?.(rangeText, hasLeave) ?? rangeText;
  const isLeaveDayHovered =
    !drag &&
    hoveredDayIndex !== null &&
    segments.some(
      (segment) =>
        segment.isLeave &&
        hoveredDayIndex >= segment.firstIndex &&
        hoveredDayIndex <= segment.lastIndex,
    );
  const customTooltip =
    isLeaveDayHovered && hoveredDayIndex !== null
      ? getLeaveDayTooltip?.(addDays(previewStart, hoveredDayIndex))
      : null;
  const leaveDayTooltip =
    customTooltip || customTooltip === 0 ? customTooltip : null;
  const tooltipPosition = getTooltipPosition(
    leaveDayTooltip === null ? null : hoveredDayIndex,
    previewDurationDays,
    dayWidth,
  );
  const segmentGap = Math.min(
    SEGMENT_GAP,
    dayWidth * SEGMENT_GAP_MAX_DAY_SHARE,
  );
  const isLinkable = !!onLinkStart && !isDisabled;
  const isEdgeVisible = !isDisabled && barWidth >= EDGE_MIN_BAR_WIDTH;
  const isNarrow = barWidth < EDGE_NARROW_BAR_WIDTH;

  const getContentX = (clientX: number) => {
    const parent = barRef.current?.offsetParent;
    return clientX - (parent?.getBoundingClientRect().left ?? 0);
  };

  const startDrag =
    (handle: GanttBarHandle) => (e: React.PointerEvent<HTMLElement>) => {
      if (isDisabled || e.button !== 0) return;
      e.stopPropagation();
      barRef.current?.setPointerCapture(e.pointerId);
      isClickSuppressedRef.current = false;
      pointerXRef.current = e.clientX;
      scrollParentRef.current = getScrollParent(barRef.current);
      updateDrag({
        handle,
        pointerOffset: getContentX(e.clientX) - left,
        deltaDays: 0,
        start,
        end,
        isEmitted: false,
      });
    };

  const moveDrag = (clientX: number) => {
    const current = dragRef.current;
    if (!current) return null;
    const originLeft =
      leftRef.current +
      differenceInCalendarDays(current.start, startRef.current) * dayWidth;
    const deltaDays = Math.round(
      (getContentX(clientX) - originLeft - current.pointerOffset) / dayWidth,
    );
    if (deltaDays === current.deltaDays) return current;
    const next = { ...current, deltaDays, isEmitted: true };
    updateDrag(next);
    const range = getDragRange(next);
    onDragChangeRef.current?.({ start: range.start, end: range.end });
    return next;
  };

  const autoScroll = () => {
    autoScrollFrameRef.current = null;
    const container = scrollParentRef.current;
    if (!dragRef.current || !container) return;
    const step = getAutoScrollStep(pointerXRef.current, container);
    if (step === 0) return;
    container.scrollLeft += step;
    moveDrag(pointerXRef.current);
    autoScrollFrameRef.current = requestAnimationFrame(autoScroll);
  };

  const startAutoScroll = () => {
    if (autoScrollFrameRef.current !== null) return;
    autoScrollFrameRef.current = requestAnimationFrame(autoScroll);
  };

  const endDrag = (final: DragState | null, isCommitted: boolean) => {
    if (!final) return;
    stopAutoScroll();
    updateDrag(null);
    if (final.isEmitted) onDragChange?.(null);
    const range = getDragRange(final);
    const isChanged =
      range.start.getTime() !== final.start.getTime() ||
      range.end.getTime() !== final.end.getTime();
    if (isCommitted && isChanged) {
      isClickSuppressedRef.current = true;
      setHoveredDayIndex(null);
      onDatesChange?.(range.start, range.end);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      isClickSuppressedRef.current = false;
      e.currentTarget.click();
      return;
    }
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step || isDisabled || !onDatesChange) return;
    setHoveredDayIndex(null);
    if (e.shiftKey || e.altKey) {
      const nextDuration = durationDays + (e.shiftKey ? step : -step);
      if (nextDuration < 0) return;
      e.preventDefault();
      if (e.shiftKey) onDatesChange(start, addDays(end, step));
      else onDatesChange(addDays(start, step), end);
      return;
    }
    e.preventDefault();
    onDatesChange(addDays(start, step), addDays(end, step));
  };

  const startLink =
    (side: GanttBarLinkSide) => (e: React.PointerEvent<HTMLElement>) => {
      e.stopPropagation();
      if (e.button !== 0 || !onLinkStart) return;
      onLinkStart(e, side);
    };

  const edge = `absolute -top-px -bottom-px z-[2] cursor-ew-resize ${isNarrow ? "w-1" : "w-2"}`;
  const isHandleVisible = isLinkable && !drag;
  const linkZone = `absolute -inset-y-1 z-[3] flex w-5 items-center ${isHandleVisible ? "pointer-events-none group-hover:pointer-events-auto" : "pointer-events-none"}`;
  const linkDot = `size-3 cursor-crosshair rounded-full border-2 border-(--gantt-border) bg-white transition-opacity ${isHandleVisible ? "opacity-0 group-hover:opacity-100" : "opacity-0"}`;

  const barStyle: React.CSSProperties & Record<`--${string}`, string> = {
    left: barLeft,
    width: barWidth,
    background: hasLeave ? "transparent" : color,
    borderColor: hasLeave ? "transparent" : borderColor,
    color: textColor,
    "--gantt-border": borderColor,
    "--gantt-fill": color,
    ...style,
  };

  return (
    <div
      ref={barRef}
      role="button"
      tabIndex={0}
      aria-disabled={isDisabled || undefined}
      aria-label={ariaLabel ?? (label ? `${label}, ${rangeText}` : rangeText)}
      className={`group absolute top-1/2 -mt-3 flex h-6 min-w-0 touch-none items-center rounded-md border text-[11px] whitespace-nowrap select-none focus-visible:z-[6] focus-visible:ring-2 focus-visible:ring-(--gantt-border) focus-visible:outline-none ${drag ? "z-[6] cursor-grabbing shadow-md" : "z-[4] hover:z-[6]"} ${isDisabled ? "cursor-default opacity-60" : drag ? "" : "cursor-grab"} ${className}`}
      style={barStyle}
      {...rest}
      onPointerDown={(e) => {
        onPointerDown?.(e);
        startDrag("body")(e);
      }}
      onPointerMove={(e) => {
        onPointerMove?.(e);
        if (getLeaveDayTooltip) {
          setHoveredDayIndex(
            Math.floor((getContentX(e.clientX) - left) / dayWidth),
          );
        }
        if ((e.buttons & 1) === 0) {
          endDrag(dragRef.current, false);
          return;
        }
        pointerXRef.current = e.clientX;
        if (moveDrag(e.clientX)?.isEmitted) startAutoScroll();
      }}
      onPointerLeave={(e) => {
        onPointerLeave?.(e);
        setHoveredDayIndex(null);
      }}
      onPointerUp={(e) => {
        onPointerUp?.(e);
        endDrag(moveDrag(e.clientX), true);
      }}
      onPointerCancel={(e) => {
        onPointerCancel?.(e);
        endDrag(dragRef.current, false);
      }}
      onLostPointerCapture={(e) => {
        onLostPointerCapture?.(e);
        endDrag(dragRef.current, false);
      }}
      onClickCapture={(e) => {
        if (isClickSuppressedRef.current) {
          isClickSuppressedRef.current = false;
          e.stopPropagation();
          e.preventDefault();
          return;
        }
        onClickCapture?.(e);
      }}
      onKeyDown={handleKeyDown}
    >
      {hasLeave && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px -z-[1]"
        >
          {segments.map((segment) => {
            const segmentLeft =
              segment.firstIndex * dayWidth +
              (segment.firstIndex > 0 ? segmentGap / 2 : 0);
            const segmentRight =
              (segment.lastIndex + 1) * dayWidth -
              (segment.lastIndex < previewDurationDays ? segmentGap / 2 : 0);
            return (
              <span
                key={segment.firstIndex}
                className={`absolute inset-y-0 rounded-md border ${SEGMENT_CLASSES[segment.isLeave ? "leave" : "work"]}`}
                style={{ left: segmentLeft, width: segmentRight - segmentLeft }}
              />
            );
          })}
        </span>
      )}
      {children}
      {label && (
        <span
          aria-hidden="true"
          className="pointer-events-none min-w-0 truncate px-2"
        >
          {label}
        </span>
      )}
      <span
        aria-hidden="true"
        className={`bg-secondary-text pointer-events-none absolute rounded-md px-2 py-1 text-[11px] whitespace-nowrap text-white shadow-md transition-opacity ${tooltipPlacement === "top" ? "bottom-full mb-1.5" : "top-full mt-1.5"} ${drag ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"}`}
        style={tooltipPosition}
      >
        {leaveDayTooltip ?? tooltipText}
      </span>
      {isEdgeVisible && (
        <>
          <span
            aria-hidden="true"
            className={`${edge} ${isNarrow ? "left-0" : "-left-0.5"}`}
            onPointerDown={startDrag("start")}
          />
          <span
            aria-hidden="true"
            className={`${edge} ${isNarrow ? "right-0" : "-right-0.5"}`}
            onPointerDown={startDrag("end")}
          />
        </>
      )}
      {isLinkable && (
        <>
          <span
            aria-hidden="true"
            className={`${linkZone} right-full justify-start`}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <span className={linkDot} onPointerDown={startLink("start")} />
          </span>
          <span
            aria-hidden="true"
            className={`${linkZone} left-full justify-end`}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <span className={linkDot} onPointerDown={startLink("end")} />
          </span>
        </>
      )}
    </div>
  );
};

export default GanttBar;
