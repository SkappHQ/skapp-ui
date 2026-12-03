import React, { useEffect, useMemo, useRef, useState } from "react";
import ChevronLeftIcon from "../../../icons/ChevronLeftIcon";
import ChevronRightIcon from "../../../icons/ChevronRightIcon";
import LeaveIcon from "../../../icons/LeaveIcon";
import IconButton from "../../atoms/IconButton/IconButton";
import GanttPlaceholder from "./GanttPlaceholder";
import GanttTodayLine from "./GanttTodayLine";
import {
  addDays,
  addMonths,
  differenceInCalendarDays,
  eachDayOfInterval,
  eachMonthOfInterval,
  eachQuarterOfInterval,
  eachWeekOfInterval,
  eachYearOfInterval,
  endOfMonth,
  endOfQuarter,
  endOfYear,
  GanttBarSpan,
  getDayRuns,
  getGanttBarSpan,
  getQuarter,
  startOfDay,
  startOfMonth,
  startOfQuarter,
  startOfWeek,
  startOfYear,
} from "./utils";

export type TimelineGridZoom = "week" | "month" | "quarter" | "year";

enum TodayDirection {
  LEFT = "LEFT",
  RIGHT = "RIGHT",
}

export interface TimelineGridTodayButtonLabel {
  back: string;
  forward: string;
}

/** A day greyed out across the rows, e.g. a weekend or a holiday. Its day number is boxed. `date` is read as a local calendar day, so build it with `new Date(year, monthIndex, day)`, not by parsing a "YYYY-MM-DD" string (which gives UTC midnight). */
export interface TimelineGridOffDay {
  date: Date;
  label?: string;
}

/** One day of leave of one person. `personKey` identifies the person, so each period counts a person once. `date` is read as a local calendar day, as in `TimelineGridOffDay`. */
export interface TimelineGridLeave {
  personKey: string;
  date: Date;
}

interface TimelineGridPeriod {
  key: string;
  date: Date;
  left: number;
  width: number;
}

interface TimelineLeaveCountProps {
  count: number;
  label?: string;
}

const TimelineLeaveCount: React.FC<TimelineLeaveCountProps> = ({
  count,
  label,
}) => (
  <span
    role="img"
    aria-label={label}
    title={label}
    className="bg-semantic-amber-background border-lemon-solstice text-semantic-amber-text body3 flex items-center gap-1 rounded-full border px-2 py-0.5"
  >
    <LeaveIcon width={14} height={14} aria-hidden="true" />
    {count}
  </span>
);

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
  /** X position, in px, of the start of `date`. */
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
  leaves?: TimelineGridLeave[];
  getLeaveCountLabel?: (count: number) => string;
  getQuarterLabel?: (quarter: number, year?: number) => string;
  className?: string;
}

const DEFAULT_DAY_WIDTH_BY_ZOOM: Record<TimelineGridZoom, number> = {
  week: 40,
  month: 9,
  quarter: 3,
  year: 1,
};

/**
 * A horizontally scrolling timeline with a two-row header, divider lines,
 * optional rows and a today line. The upper row groups the lower row: weeks
 * over days at week zoom, months over week starts at month zoom, quarters over
 * months at quarter zoom and years over quarters at year zoom. It scrolls to
 * show today when mounted or when the zoom changes. When today is scrolled out of view, a round
 * arrow button at the bottom points towards it and scrolls back to it.
 *
 * Rows are positioned by the caller, so they can mirror another list's rows.
 * Text props are used as-is (no built-in i18n defaults) — pass translated
 * strings from the consuming app.
 *
 * @param zoom - Time scale: "week", "month", "quarter" or "year"
 * @param dayWidthByZoom - Width of one day in px per zoom, merged over the defaults
 * @param today - Date treated as today. Defaults to the current date
 * @param monthsBefore - Minimum number of months shown before today. More are added when needed to fill the visible width with today a third of the way in. At quarter and year zoom the range starts at the start of that quarter or year
 * @param monthsAfter - Minimum number of months shown after today. More are added when needed to fill the visible width. At quarter and year zoom the range ends at the end of that quarter or year
 * @param locale - Locale used for week, month and year labels
 * @param headerHeight - Total header height (upper row + lower row), e.g. to match a list header
 * @param minMonthLabelWidth - Minimum width, in px, of an upper-row period needed to show its label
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
 * @param offDays - Days greyed out across the rows, e.g. weekends and holidays. Their day numbers are boxed, and a day's `label` is shown when hovering its number, so only for days that have a number in the lower row (every day at week zoom). Several entries for the same day are drawn once, keeping the first label given
 * @param leaves - Days people are on leave. Leave days get an amber line under them and, at week zoom, amber day numbers. Each upper-row period shows how many people are on leave in it at its right end, kept in view while the period is scrolled
 * @param getLeaveCountLabel - Accessible text of a leave count badge, e.g. "2 people on leave"
 * @param getQuarterLabel - Label of a quarter (1 to 4): with `year` for the upper row at quarter zoom (e.g. "Q4 2026"), without it for the lower row at year zoom (e.g. "Q1")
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
  leaves = [],
  getLeaveCountLabel,
  getQuarterLabel,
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
  const [viewportWidth, setViewportWidth] = useState(0);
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

  const isTodayMarked = zoom === "week" || zoom === "month";

  const { rangeStart, periods, subPeriods, ticks, totalWidth, todayLeft } =
    useMemo(() => {
      const today = todayTime === undefined ? new Date() : new Date(todayTime);
      const firstDay = new Date(
        Math.min(
          addMonths(today, -monthsBefore).getTime(),
          addDays(today, -Math.ceil(viewportWidth / 3 / dayWidth)).getTime(),
        ),
      );
      const lastDay = new Date(
        Math.max(
          addMonths(today, monthsAfter).getTime(),
          addDays(
            today,
            Math.ceil((viewportWidth * 2) / 3 / dayWidth),
          ).getTime(),
        ),
      );
      const rangeByZoom: Record<TimelineGridZoom, [Date, Date]> = {
        week: [startOfWeek(startOfMonth(firstDay)), endOfMonth(lastDay)],
        month: [startOfWeek(startOfMonth(firstDay)), endOfMonth(lastDay)],
        quarter: [startOfQuarter(firstDay), endOfQuarter(lastDay)],
        year: [startOfYear(firstDay), endOfYear(lastDay)],
      };
      const [start, end] = rangeByZoom[zoom];
      const offset = (date: Date) =>
        differenceInCalendarDays(date, start) * dayWidth;
      const toPeriod = (periodStart: Date, periodEnd: Date) => {
        const segmentStart = periodStart < start ? start : periodStart;
        const segmentEnd = periodEnd > end ? end : periodEnd;
        return {
          key: periodStart.toISOString(),
          date: periodStart,
          left: offset(segmentStart),
          width:
            (differenceInCalendarDays(segmentEnd, segmentStart) + 1) * dayWidth,
        };
      };
      const weeks = eachWeekOfInterval(start, end).map((week) =>
        toPeriod(week, addDays(week, 6)),
      );
      const months = eachMonthOfInterval(start, end).map((month) =>
        toPeriod(month, endOfMonth(month)),
      );
      const quarters = eachQuarterOfInterval(start, end).map((quarter) =>
        toPeriod(quarter, endOfQuarter(quarter)),
      );
      const years = eachYearOfInterval(start, end).map((year) =>
        toPeriod(year, endOfYear(year)),
      );
      const periodsByZoom: Record<
        TimelineGridZoom,
        [TimelineGridPeriod[], TimelineGridPeriod[]]
      > = {
        week: [weeks, []],
        month: [months, []],
        quarter: [quarters, months],
        year: [years, quarters],
      };
      const tickDatesByZoom: Record<TimelineGridZoom, Date[]> = {
        week: eachDayOfInterval(start, end),
        month: eachWeekOfInterval(start, end),
        quarter: [],
        year: [],
      };

      return {
        rangeStart: start,
        periods: periodsByZoom[zoom][0],
        subPeriods: periodsByZoom[zoom][1],
        ticks: tickDatesByZoom[zoom].map((date) => ({
          key: date.toISOString(),
          time: date.getTime(),
          label: String(date.getDate()),
          left: offset(date),
        })),
        totalWidth: (differenceInCalendarDays(end, start) + 1) * dayWidth,
        todayLeft: offset(today) + dayWidth / 2,
      };
    }, [zoom, dayWidth, todayTime, monthsBefore, monthsAfter, viewportWidth]);

  const labelFormatters = useMemo(
    () => ({
      week: new Intl.DateTimeFormat(locale, { month: "short", day: "numeric" }),
      month: new Intl.DateTimeFormat(locale, { month: "long" }),
      shortMonth: new Intl.DateTimeFormat(locale, { month: "short" }),
      year: new Intl.DateTimeFormat(locale, { year: "numeric" }),
    }),
    [locale],
  );

  const getPeriodLabel = (date: Date) => {
    const labelByZoom: Record<TimelineGridZoom, () => string | undefined> = {
      week: () => labelFormatters.week.formatRange(date, addDays(date, 6)),
      month: () => labelFormatters.month.format(date),
      quarter: () => getQuarterLabel?.(getQuarter(date), date.getFullYear()),
      year: () => labelFormatters.year.format(date),
    };
    return labelByZoom[zoom]();
  };

  const getSubPeriodLabel = (date: Date) =>
    zoom === "year"
      ? getQuarterLabel?.(getQuarter(date))
      : labelFormatters.shortMonth.format(date);

  const canPlace = !!onPlaceRow;
  const totalDays = Math.round(totalWidth / dayWidth);
  const todayDay = Math.round((todayLeft - dayWidth / 2) / dayWidth);
  const todayLabel = isTodayMarked
    ? String(addDays(rangeStart, todayDay).getDate())
    : undefined;

  const getOffset = useMemo(
    () => (date: Date) => differenceInCalendarDays(date, rangeStart) * dayWidth,
    [dayWidth, rangeStart],
  );

  const offDayLabels = new Map<number, string | undefined>();
  offDays.forEach((offDay) => {
    const time = startOfDay(offDay.date).getTime();
    offDayLabels.set(time, offDayLabels.get(time) ?? offDay.label);
  });
  const offDayIndexes = [...offDayLabels.keys()]
    .map((time) => differenceInCalendarDays(new Date(time), rangeStart))
    .filter((index) => index >= 0 && index < totalDays);
  const leaveDayTimes = new Set(
    leaves.map((leave) => startOfDay(leave.date).getTime()),
  );
  const leaveDayIndexes = [...leaveDayTimes]
    .map((time) => differenceInCalendarDays(new Date(time), rangeStart))
    .filter((index) => index >= 0 && index < totalDays);
  const leaveRuns = getDayRuns(leaveDayIndexes);
  const countPeopleOnLeave = (period: TimelineGridPeriod) =>
    new Set(
      leaves
        .filter((leave) => {
          const left = getOffset(leave.date);
          return left >= period.left && left < period.left + period.width;
        })
        .map((leave) => leave.personKey),
    ).size;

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
    const observer = new ResizeObserver(() => {
      setViewportWidth((width) => Math.max(width, container.clientWidth));
      updateTodayDirection();
    });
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
          {/* Upper row */}
          <div
            className="border-secondary-accent relative border-b"
            style={{ height: headerRowHeight }}
          >
            {periods.map((period) => {
              const leaveCount = countPeopleOnLeave(period);
              return (
                <div
                  key={period.key}
                  className="border-secondary-accent body3 text-secondary-text absolute top-0 flex h-full items-center gap-1.5 overflow-clip border-l px-2 whitespace-nowrap"
                  style={{ left: period.left, width: period.width }}
                >
                  {period.width >= minMonthLabelWidth &&
                    getPeriodLabel(period.date)}
                  {leaveCount > 0 && (
                    <span className="sticky right-2 ml-auto">
                      <TimelineLeaveCount
                        count={leaveCount}
                        label={getLeaveCountLabel?.(leaveCount)}
                      />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Lower row */}
          <div
            className="border-secondary-accent relative border-b"
            style={{ height: headerRowHeight }}
          >
            {subPeriods.map((subPeriod) => (
              <div
                key={subPeriod.key}
                className="border-secondary-accent body3 text-tertiary-text absolute top-0 flex h-full items-center justify-center overflow-hidden border-l whitespace-nowrap"
                style={{ left: subPeriod.left, width: subPeriod.width }}
              >
                {getSubPeriodLabel(subPeriod.date)}
              </div>
            ))}
            {leaveRuns.map((run) => (
              <span
                key={run.firstIndex}
                aria-hidden="true"
                className="bg-lemon-solstice absolute bottom-0 h-1 rounded-t-sm"
                style={{
                  left: run.firstIndex * dayWidth,
                  width: (run.lastIndex - run.firstIndex + 1) * dayWidth,
                }}
              />
            ))}
            {ticks.map((tick) => {
              const isOffDay = offDayLabels.has(tick.time);
              return (
                <span
                  key={tick.key}
                  title={offDayLabels.get(tick.time)}
                  className={`body3 absolute top-0 flex h-full -translate-x-1/2 items-center ${leaveDayTimes.has(tick.time) ? "text-semantic-amber-text" : "text-tertiary-text"}`}
                  style={{ left: tick.left + dayWidth / 2 }}
                >
                  <span
                    className={`flex h-5 min-w-5 items-center justify-center rounded-md px-1 ${isOffDay ? "border-border-surface-secondary border bg-white" : ""}`}
                  >
                    {tick.label}
                  </span>
                </span>
              );
            })}
          </div>

          {/* Off days */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0"
            style={{ top: headerHeight }}
            aria-hidden="true"
          >
            {offDayIndexes.map((index) => (
              <div
                key={index}
                className="bg-tertiary-background absolute top-0 bottom-0"
                style={getGanttBarSpan(index * dayWidth, 0, dayWidth)}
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
                          (pointerDay ?? todayDay) * dayWidth,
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

          {/* Divider lines */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0"
            style={{ top: headerHeight }}
            aria-hidden="true"
          >
            {(subPeriods.length > 0 ? subPeriods : periods).map((divider) => (
              <div
                key={divider.key}
                className="border-secondary-accent absolute top-0 bottom-0 border-l"
                style={{ left: divider.left }}
              />
            ))}
          </div>

          <GanttTodayLine
            left={todayLeft}
            top={headerRowHeight}
            label={todayLabel}
            isMarkerVisible={isTodayMarked}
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
