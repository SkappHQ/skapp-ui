import React, { useEffect, useMemo, useRef, useState } from "react";
import ChevronLeftIcon from "../../../icons/ChevronLeftIcon";
import ChevronRightIcon from "../../../icons/ChevronRightIcon";
import IconButton from "../../atoms/IconButton/IconButton";
import GanttPlaceholder from "./GanttPlaceholder";
import GanttTodayLine from "./GanttTodayLine";
import {
  addDays,
  addMonths,
  differenceInCalendarDays,
  eachDayOfInterval,
  eachMonthOfInterval,
  eachWeekOfInterval,
  endOfMonth,
  GanttBarSpan,
  getGanttBarSpan,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "./utils";

export type TimelineGridZoom = "week" | "month" | "quarter";

enum TodayDirection {
  LEFT = "LEFT",
  RIGHT = "RIGHT",
}

export interface TimelineGridTodayButtonLabel {
  back: string;
  forward: string;
}

/** A day greyed out across the rows, e.g. a weekend or a holiday. */
export interface TimelineGridOffDay {
  date: Date;
  label?: string;
}

/** A row of the grid, positioned relative to the top of the grid body. */
export interface TimelineGridRow {
  key: string;
  top: number;
  height: number;
  isPlaceable?: boolean;
}

/** Passed to `renderRowContent` so content can be placed by date. */
export interface TimelineGridHelpers {
  /** Width of one day in px at the current zoom. */
  dayWidth: number;
  /** X position, in px, of the middle of `date`, under its day number. */
  getOffset: (date: Date) => number;
  /** Left and width, in px, of a bar from `start` to `end`, as `GanttBar` draws it. Use its edges to anchor dependency arrows. */
  getBarSpan: (start: Date, end: Date) => GanttBarSpan;
  /** Whether the row is hovered, here or in a synced list. */
  isHovered: boolean;
}

export interface TimelineGridProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "className" | "children"> {
  zoom?: TimelineGridZoom;
  dayWidthByZoom?: Partial<Record<TimelineGridZoom, number>>;
  today?: Date;
  monthsBefore?: number;
  monthsAfter?: number;
  locale?: string;
  headerHeight?: number;
  minMonthLabelWidth?: number;
  rows?: TimelineGridRow[];
  hoveredRowKey?: string | null;
  onHoveredRowChange?: (key: string | null) => void;
  onPlaceRow?: (row: TimelineGridRow, start: Date) => void;
  placeholderHint?: string;
  placeholderDays?: number;
  rowLayerRef?: React.Ref<HTMLDivElement>;
  renderRowContent?: (
    row: TimelineGridRow,
    helpers: TimelineGridHelpers,
  ) => React.ReactNode;
  renderOverlay?: (
    helpers: Omit<TimelineGridHelpers, "isHovered">,
  ) => React.ReactNode;
  todayButtonLabel?: TimelineGridTodayButtonLabel;
  offDays?: TimelineGridOffDay[];
  className?: string;
}

const DEFAULT_DAY_WIDTH_BY_ZOOM: Record<TimelineGridZoom, number> = {
  week: 40,
  month: 9,
  quarter: 3,
};

/**
 * A horizontally scrolling timeline: a month row, a day row (days at week
 * zoom, week starts at month zoom, every other week at quarter zoom), month
 * divider lines, optional rows and a today line. It scrolls to show today when
 * mounted or when the zoom changes. When today is scrolled out of view, a round
 * arrow button at the bottom points towards it and scrolls back to it.
 *
 * Rows are positioned by the caller, so they can mirror another list's rows.
 * Text props are used as-is (no built-in i18n defaults) — pass translated
 * strings from the consuming app.
 *
 * @param zoom - Time scale: "week", "month" or "quarter"
 * @param dayWidthByZoom - Width of one day in px per zoom, merged over the defaults
 * @param today - Date treated as today. Defaults to the current date
 * @param monthsBefore - Number of months shown before today
 * @param monthsAfter - Number of months shown after today
 * @param locale - Locale used for month names
 * @param headerHeight - Total header height (month row + day row), e.g. to match a list header
 * @param minMonthLabelWidth - Minimum month width, in px, needed to show its label
 * @param rows - Rows to render, positioned relative to the top of the grid body
 * @param hoveredRowKey - Controlled hovered row key, e.g. to share hover with a list
 * @param onHoveredRowChange - Called with the hovered row key, or null when the pointer leaves
 * @param onPlaceRow - Called with the row and start date when its placeholder is clicked. Enables the placeholder
 * @param placeholderHint - Hint text shown below the placeholder
 * @param placeholderDays - Number of days the placeholder covers
 * @param rowLayerRef - Ref to the element wrapping the rows, e.g. for scroll sync
 * @param renderRowContent - Renders content inside each row, with date helpers
 * @param renderOverlay - Renders content across all rows (e.g. GanttDependencyArrow), positioned relative to the top of the grid body
 * @param todayButtonLabel - Accessible names of the arrow button when today is to the left (`back`) or right (`forward`). Enables the button
 * @param offDays - Days greyed out across the rows, e.g. weekends and holidays. A day's `label` is shown when hovering its number
 * @param className - Additional CSS classes for the scroll container
 * @returns TSX.Element - Rendered timeline grid
 */
const TimelineGrid: React.FC<TimelineGridProps> = ({
  zoom = "month",
  dayWidthByZoom,
  today: todayProp,
  monthsBefore = 1,
  monthsAfter = 4,
  locale,
  headerHeight = 60,
  minMonthLabelWidth = 72,
  rows = [],
  hoveredRowKey: hoveredRowKeyProp,
  onHoveredRowChange,
  onPlaceRow,
  placeholderHint,
  placeholderDays = 7,
  rowLayerRef,
  renderRowContent,
  renderOverlay,
  todayButtonLabel,
  offDays = [],
  className = "",
  "aria-label": ariaLabel,
  onScroll,
  ...rest
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [todayDirection, setTodayDirection] = useState<TodayDirection | null>(
    null,
  );
  const [internalHoveredKey, setInternalHoveredKey] = useState<string | null>(
    null,
  );
  const hoveredRowKey =
    hoveredRowKeyProp === undefined ? internalHoveredKey : hoveredRowKeyProp;
  const [pointerDay, setPointerDay] = useState<number | null>(null);
  const setHoveredRowKey = (key: string | null) => {
    setInternalHoveredKey(key);
    onHoveredRowChange?.(key);
  };
  const dayWidth = {
    ...DEFAULT_DAY_WIDTH_BY_ZOOM,
    ...dayWidthByZoom,
  }[zoom];
  const headerRowHeight = headerHeight / 2;
  const todayTime = todayProp?.getTime();

  const { rangeStart, months, ticks, totalWidth, todayLeft, todayLabel } =
    useMemo(() => {
      const today = todayTime === undefined ? new Date() : new Date(todayTime);
      const start = startOfWeek(startOfMonth(addMonths(today, -monthsBefore)));
      const end = endOfMonth(addMonths(today, monthsAfter));
      const offset = (date: Date) =>
        differenceInCalendarDays(date, start) * dayWidth;
      const monthFormatter = new Intl.DateTimeFormat(locale, {
        month: "long",
      });

      const monthSegments = eachMonthOfInterval(start, end).map((month) => {
        const segmentStart = month < start ? start : month;
        const monthEnd = endOfMonth(month);
        const segmentEnd = monthEnd > end ? end : monthEnd;
        return {
          key: month.toISOString(),
          label: monthFormatter.format(month),
          left: offset(segmentStart),
          width:
            (differenceInCalendarDays(segmentEnd, segmentStart) + 1) * dayWidth,
        };
      });

      const tickDates =
        zoom === "week"
          ? eachDayOfInterval(start, end)
          : eachWeekOfInterval(start, end).filter(
              (_, index) => zoom === "month" || index % 2 === 0,
            );

      return {
        rangeStart: start,
        months: monthSegments,
        ticks: tickDates.map((date) => ({
          key: date.toISOString(),
          time: date.getTime(),
          label: String(date.getDate()),
          left: offset(date),
        })),
        totalWidth: (differenceInCalendarDays(end, start) + 1) * dayWidth,
        todayLeft: offset(today) + dayWidth / 2,
        todayLabel: String(today.getDate()),
      };
    }, [zoom, dayWidth, todayTime, monthsBefore, monthsAfter, locale]);

  const canPlace = !!onPlaceRow;
  const totalDays = Math.round(totalWidth / dayWidth);
  const todayDay = Math.round((todayLeft - dayWidth / 2) / dayWidth);

  const getOffset = useMemo(
    () => (date: Date) =>
      differenceInCalendarDays(date, rangeStart) * dayWidth + dayWidth / 2,
    [dayWidth, rangeStart],
  );

  const offDayLabels = new Map(
    offDays.map((offDay) => [startOfDay(offDay.date).getTime(), offDay.label]),
  );

  const getBarSpan = (start: Date, end: Date) =>
    getGanttBarSpan(
      getOffset(start),
      differenceInCalendarDays(end, start),
      dayWidth,
    );

  const updateTodayDirection = () => {
    const container = scrollRef.current;
    if (!container) return;
    if (todayLeft < container.scrollLeft) {
      setTodayDirection(TodayDirection.LEFT);
    } else if (todayLeft > container.scrollLeft + container.clientWidth) {
      setTodayDirection(TodayDirection.RIGHT);
    } else {
      setTodayDirection(null);
    }
  };

  const getTodayScrollLeft = (container: HTMLDivElement) =>
    Math.max(todayLeft - container.clientWidth / 3, 0);

  const handleTodayClick = () => {
    const container = scrollRef.current;
    if (!container) return;
    container.focus({ preventScroll: true });
    container.scrollTo({
      left: getTodayScrollLeft(container),
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      container.scrollLeft = getTodayScrollLeft(container);
    }
    updateTodayDirection();
  }, [todayLeft, rangeStart]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => updateTodayDirection());
    observer.observe(container);
    return () => observer.disconnect();
  }, [todayLeft]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    updateTodayDirection();
    onScroll?.(e);
  };

  const todayButtonAriaLabel =
    todayDirection === TodayDirection.LEFT
      ? todayButtonLabel?.back
      : todayButtonLabel?.forward;
  const todayButtonIcon =
    todayDirection === TodayDirection.LEFT ? (
      <ChevronLeftIcon />
    ) : (
      <ChevronRightIcon />
    );

  return (
    <div className="relative flex h-full min-w-0 flex-1">
      <div
        ref={scrollRef}
        role="region"
        tabIndex={0}
        aria-label={ariaLabel}
        className={`focus-visible:ring-primary-accent h-full min-w-0 flex-1 overflow-x-auto overflow-y-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-inset ${className}`}
        onScroll={handleScroll}
        {...rest}
      >
        <div className="relative isolate h-full" style={{ width: totalWidth }}>
          {/* Month row */}
          <div
            className="border-secondary-accent relative border-b"
            style={{ height: headerRowHeight }}
          >
            {months.map((month) => (
              <div
                key={month.key}
                className="border-secondary-accent body3 text-secondary-text absolute top-0 flex h-full items-center overflow-hidden border-l px-2 whitespace-nowrap"
                style={{ left: month.left, width: month.width }}
              >
                {month.width >= minMonthLabelWidth && month.label}
              </div>
            ))}
          </div>

          {/* Day row */}
          <div
            className="border-secondary-accent relative border-b"
            style={{ height: headerRowHeight }}
          >
            {ticks.map((tick) => (
              <span
                key={tick.key}
                title={offDayLabels.get(tick.time)}
                className="body3 text-tertiary-text absolute top-0 flex h-full -translate-x-1/2 items-center"
                style={{ left: tick.left + dayWidth / 2 }}
              >
                {tick.label}
              </span>
            ))}
          </div>

          {/* Off days */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0"
            style={{ top: headerHeight }}
            aria-hidden="true"
          >
            {offDays.map((offDay) => (
              <div
                key={offDay.date.toISOString()}
                className="bg-secondary-background absolute top-0 bottom-0"
                style={{
                  left: getOffset(offDay.date) - dayWidth / 2,
                  width: dayWidth,
                }}
              />
            ))}
          </div>

          {/* Rows */}
          <div
            className="absolute inset-x-0 bottom-0 overflow-hidden"
            style={{ top: headerHeight }}
          >
            <div ref={rowLayerRef}>
              {rows.map((row) => {
                const isHovered = row.key === hoveredRowKey;
                const isPlacing = !!row.isPlaceable && canPlace;
                return (
                  <div
                    key={row.key}
                    className={`border-secondary-accent absolute inset-x-0 border-b ${isHovered ? "bg-secondary-background" : ""} ${isHovered && isPlacing ? "z-[1]" : ""}`}
                    style={{ top: row.top, height: row.height }}
                    onMouseEnter={() => setHoveredRowKey(row.key)}
                    onMouseLeave={() => {
                      setHoveredRowKey(null);
                      setPointerDay(null);
                    }}
                    onMouseMove={
                      canPlace && row.isPlaceable
                        ? (e) => {
                            const x =
                              e.clientX -
                              e.currentTarget.getBoundingClientRect().left;
                            const day =
                              Math.floor(x / dayWidth) -
                              Math.floor(placeholderDays / 2);
                            setPointerDay(
                              Math.min(
                                Math.max(day, 0),
                                totalDays - placeholderDays,
                              ),
                            );
                          }
                        : undefined
                    }
                  >
                    {isHovered && isPlacing && (
                      <GanttPlaceholder
                        {...getGanttBarSpan(
                          (pointerDay ?? todayDay) * dayWidth + dayWidth / 2,
                          placeholderDays - 1,
                          dayWidth,
                        )}
                        hint={placeholderHint}
                        style={{ top: (row.height - 24) / 2 }}
                        onClick={() =>
                          onPlaceRow(
                            row,
                            addDays(rangeStart, pointerDay ?? todayDay),
                          )
                        }
                      />
                    )}
                    {renderRowContent?.(row, {
                      dayWidth,
                      getOffset,
                      getBarSpan,
                      isHovered,
                    })}
                  </div>
                );
              })}
              {renderOverlay?.({ dayWidth, getOffset, getBarSpan })}
            </div>
          </div>

          {/* Month divider lines */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0"
            style={{ top: headerHeight }}
            aria-hidden="true"
          >
            {months.map((month) => (
              <div
                key={month.key}
                className="border-secondary-accent absolute top-0 bottom-0 border-l"
                style={{ left: month.left }}
              />
            ))}
          </div>

          <GanttTodayLine
            left={todayLeft}
            top={headerRowHeight}
            label={todayLabel}
            isMarkerVisible
          />
        </div>
      </div>
      {todayDirection && todayButtonLabel && (
        <div className="absolute bottom-6 left-1/2 z-[10] -translate-x-1/2 rounded-full shadow-lg">
          <IconButton
            shape="rounded"
            size="lg"
            variant="tertiary"
            icon={todayButtonIcon}
            aria-label={todayButtonAriaLabel}
            title={todayButtonAriaLabel}
            onClick={handleTodayClick}
          />
        </div>
      )}
    </div>
  );
};

export default TimelineGrid;
