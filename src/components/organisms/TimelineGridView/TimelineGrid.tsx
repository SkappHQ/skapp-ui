import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import ChevronLeftIcon from "../../../icons/ChevronLeftIcon";
import ChevronRightIcon from "../../../icons/ChevronRightIcon";
import IconButton from "../../atoms/IconButton/IconButton";
import GanttPlaceholder from "./GanttPlaceholder";
import GanttTodayLine, { GANTT_TODAY_LABEL_HEIGHT } from "./GanttTodayLine";
import TimelineLeaveCount from "./TimelineLeaveCount";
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
  getTickLabelPlacement,
  getValidTime,
  getViewPeriod,
  getZoomRange,
  keepSameViewDays,
  startOfDay,
  startOfMonth,
  startOfWeek,
  TIMELINE_TOOLTIP_CLASSES,
  TimelineGridTickAlign,
  TimelineGridViewDays,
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

/** Leave days, the accessible text of each period's leave count badge, e.g. `(count) => \`${count} people on leave\``, and the details its tooltip shows for the days of a period inside the grid's range, e.g. who is on leave in them. `start` and `end` are copies at local midnight of the first and last day, so compare them by calendar day. `getDetails` is called during render, on every render while the tooltip is open, so it must be pure: to load data, return a component that fetches it. The content is a tooltip, so it must not be interactive. */
export interface TimelineGridLeaves {
  days: TimelineGridLeave[];
  getCountLabel: (count: number) => string;
  getDetails?: (period: TimelineGridRange) => React.ReactNode;
}

/** First and last day the grid renders, both inclusive. */
export interface TimelineGridRange {
  start: Date;
  end: Date;
}

interface TimelineGridDivider {
  key: string;
  left: number;
}

interface TimelineGridPeriod {
  key: string;
  date: Date;
  segment: TimelineGridRange;
  left: number;
  width: number;
}

interface TimelineGridScale {
  periods: TimelineGridPeriod[];
  subPeriods: TimelineGridPeriod[];
  tickDates: Date[];
}

interface TimelineGridScrollAnchor {
  zoom: TimelineGridZoom;
  dayWidth: number;
  todayTime?: number;
  rangeStart: Date;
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
  leaves?: TimelineGridLeaves;
  getQuarterLabel?: (quarter: number, year?: number) => string;
  onRangeChange?: (range: TimelineGridRange) => void;
  contentRange?: TimelineGridRange;
  className?: string;
}

const DEFAULT_DAY_WIDTH_BY_ZOOM: Record<TimelineGridZoom, number> = {
  week: 40,
  month: 9,
  quarter: 3,
  year: 1,
};

const TODAY_VIEWPORT_SHARE = 1 / 3;

const CONTENT_PADDING_DAYS = 21;
/** Days from the range start to the last day of its leading week, which can fall in the previous month. */
const LEADING_WEEK_LAST_DAY_OFFSET = 6;
const VIEW_SETTLE_DELAY_MS = 150;

// Stays blue even when a consumer overrides --color-primary-accent.
const TODAY_COLOR = "var(--color-blue-mid)";

const DAY_NUMBER_TEXT_CLASSES = {
  leave: "text-semantic-amber-text",
  regular: "text-tertiary-text",
};

const DAY_NUMBER_BOX_CLASSES = {
  offDay: "border-border-surface-secondary border bg-white",
  workday: "",
};

const DAY_NUMBER_ALIGN_CLASSES: Record<TimelineGridTickAlign, string> = {
  center: "justify-center",
  start: "justify-start",
  end: "justify-end",
};

/**
 * A horizontally scrolling timeline with a two-row header, divider lines,
 * optional rows and a blue today line with a diamond on top, plus today's day
 * number at week and month zoom. Divider lines separate the upper-row periods
 * at week and month zoom, and the lower-row periods at quarter and year zoom.
 * The upper row groups the lower row: weeks over days at week zoom, months
 * over week starts at month zoom, quarters over months at quarter zoom and
 * years over quarters at year zoom. It scrolls to show today when mounted or
 * when the zoom or today changes; when the range grows because the grid got
 * wider, the visible dates stay in place. When today is scrolled out of view,
 * a round arrow button at the bottom points towards it and scrolls back to it.
 * Hovering it shows its label.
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
 * @param renderRowContent - Renders content inside each row, with date helpers. Divider lines are drawn under rows, so an opaque row background covers them
 * @param renderOverlay - Renders content across all rows (e.g. GanttDependencyArrow), positioned relative to the top of the grid body
 * @param todayButtonLabel - Accessible names of the arrow button when today is to the left (`back`) or right (`forward`). Enables the button
 * @param offDays - Days greyed out across the rows, e.g. weekends and holidays. Their day numbers are boxed, and a day's `label` is shown when hovering its number, so only for days that have a number in the lower row (every day at week zoom). Several entries for the same day are drawn once, keeping the first label given
 * @param leaves - Days people are on leave (`days`) and the accessible text of the leave count badge (`getCountLabel`). Leave days get an amber line under them and, at week zoom, amber day numbers. Each upper-row period shows how many people are on leave in it at its right end, kept in view while the period is scrolled but never over the period label. With `getDetails`, that badge is a button that shows the details in a tooltip
 * @param getQuarterLabel - Label of a quarter (1 to 4): with `year` for the upper row at quarter zoom (e.g. "Q4 2026"), without it for the lower row at year zoom (e.g. "Q1")
 * @param onRangeChange - Called with the first and last rendered day on mount and whenever they change, e.g. to fetch leave or holidays for the whole range. The range can be wider than `monthsBefore` / `monthsAfter`
 * @param contentRange - First and last day of the content, e.g. the earliest and latest bar, including one being dragged. The range keeps 3 weeks before and after it and today's week, growing with the content and shrinking back when it does, but never past the dates in view, so the view doesn't jump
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
  leaves,
  getQuarterLabel,
  onRangeChange,
  contentRange,
  className = "",
  "aria-label": ariaLabel,
  onScroll,
  ...rest
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollAnchorRef = useRef<TimelineGridScrollAnchor | null>(null);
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
  const [viewDays, setViewDays] = useState<TimelineGridViewDays>();
  const viewSettleTimerRef = useRef<number | null>(null);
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
  const contentStartTime = getValidTime(contentRange?.start);
  const contentEndTime = getValidTime(contentRange?.end);
  const hasContentRange =
    contentStartTime !== undefined && contentEndTime !== undefined;
  const viewKey = `${zoom}:${dayWidth}:${todayTime}`;
  const view = viewDays?.viewKey === viewKey ? viewDays : undefined;
  const viewStartTime = view?.start;
  const viewEndTime = view?.end;

  const hasTodayLabel = zoom === "week" || zoom === "month";

  const {
    rangeStart,
    rangeEnd,
    periods,
    subPeriods,
    ticks,
    totalWidth,
    todayLeft,
    todayLabel,
  } = useMemo(() => {
    const today = todayTime === undefined ? new Date() : new Date(todayTime);
    const firstDay = new Date(
      Math.min(
        addMonths(today, -monthsBefore).getTime(),
        addDays(
          today,
          -Math.ceil((viewportWidth * TODAY_VIEWPORT_SHARE) / dayWidth),
        ).getTime(),
        hasContentRange
          ? addDays(startOfWeek(today), -CONTENT_PADDING_DAYS).getTime()
          : Infinity,
        contentStartTime === undefined
          ? Infinity
          : addDays(
              new Date(contentStartTime),
              -CONTENT_PADDING_DAYS,
            ).getTime(),
        viewStartTime ?? Infinity,
      ),
    );
    const lastDay = new Date(
      Math.max(
        addMonths(today, monthsAfter).getTime(),
        addDays(
          today,
          Math.ceil((viewportWidth * (1 - TODAY_VIEWPORT_SHARE)) / dayWidth),
        ).getTime(),
        hasContentRange
          ? addDays(startOfWeek(today), 6 + CONTENT_PADDING_DAYS).getTime()
          : -Infinity,
        contentEndTime === undefined
          ? -Infinity
          : addDays(new Date(contentEndTime), CONTENT_PADDING_DAYS).getTime(),
        viewEndTime ?? -Infinity,
      ),
    );
    const { start, end } = getZoomRange(zoom, firstDay, lastDay);
    const offset = (date: Date) =>
      differenceInCalendarDays(date, start) * dayWidth;
    const toPeriod = (periodStart: Date, periodEnd: Date) => {
      const segmentStart = periodStart < start ? start : periodStart;
      const segmentEnd = periodEnd > end ? end : periodEnd;
      return {
        key: periodStart.toISOString(),
        date: periodStart,
        segment: { start: segmentStart, end: segmentEnd },
        left: offset(segmentStart),
        width:
          (differenceInCalendarDays(segmentEnd, segmentStart) + 1) * dayWidth,
      };
    };
    const getWeeks = () =>
      eachWeekOfInterval(start, end).map((week) =>
        toPeriod(week, addDays(week, 6)),
      );
    const getMonths = () =>
      eachMonthOfInterval(start, end).map((month) =>
        toPeriod(month, endOfMonth(month)),
      );
    const getQuarters = () =>
      eachQuarterOfInterval(start, end).map((quarter) =>
        toPeriod(quarter, endOfQuarter(quarter)),
      );
    const getYears = () =>
      eachYearOfInterval(start, end).map((year) =>
        toPeriod(year, endOfYear(year)),
      );
    const getScale = (): TimelineGridScale => {
      switch (zoom) {
        case "week":
          return {
            periods: getWeeks(),
            subPeriods: [],
            tickDates: eachDayOfInterval(start, end),
          };
        case "month":
          return {
            periods: getMonths(),
            subPeriods: [],
            tickDates: eachWeekOfInterval(start, end),
          };
        case "quarter":
          return {
            periods: getQuarters(),
            subPeriods: getMonths(),
            tickDates: [],
          };
        case "year":
          return {
            periods: getYears(),
            subPeriods: getQuarters(),
            tickDates: [],
          };
      }
    };
    const scale = getScale();

    return {
      rangeStart: start,
      rangeEnd: end,
      periods: scale.periods,
      subPeriods: scale.subPeriods,
      ticks: scale.tickDates.map((date) => ({
        key: date.toISOString(),
        time: date.getTime(),
        label: String(date.getDate()),
        left: offset(date),
      })),
      totalWidth: (differenceInCalendarDays(end, start) + 1) * dayWidth,
      todayLeft: offset(today) + dayWidth / 2,
      todayLabel: String(today.getDate()),
    };
  }, [
    zoom,
    dayWidth,
    todayTime,
    monthsBefore,
    monthsAfter,
    viewportWidth,
    contentStartTime,
    contentEndTime,
    viewStartTime,
    viewEndTime,
  ]);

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
    switch (zoom) {
      case "week":
        return labelFormatters.week.formatRange(date, addDays(date, 6));
      case "month":
        return labelFormatters.month.format(date);
      case "quarter":
        return getQuarterLabel?.(getQuarter(date), date.getFullYear());
      case "year":
        return labelFormatters.year.format(date);
    }
  };

  const getSubPeriodLabel = (date: Date) =>
    zoom === "year"
      ? getQuarterLabel?.(getQuarter(date))
      : labelFormatters.shortMonth.format(date);

  const canPlace = !!onPlaceRow;
  const totalDays = Math.round(totalWidth / dayWidth);
  const todayDay = Math.round((todayLeft - dayWidth / 2) / dayWidth);
  const todayMarkerLabel = hasTodayLabel ? todayLabel : undefined;
  const rangeStartTime = rangeStart.getTime();
  const rangeEndTime = rangeEnd.getTime();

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
    leaves?.days.map((leave) => startOfDay(leave.date).getTime()),
  );
  const leaveDayIndexes = [...leaveDayTimes]
    .map((time) => differenceInCalendarDays(new Date(time), rangeStart))
    .filter((index) => index >= 0 && index < totalDays);
  const leaveRuns = getDayRuns(leaveDayIndexes);
  const countPeopleOnLeave = (
    leaveDays: TimelineGridLeave[],
    period: TimelineGridPeriod,
  ) =>
    new Set(
      leaveDays
        .filter((leave) => {
          const left = getOffset(leave.date);
          return left >= period.left && left < period.left + period.width;
        })
        .map((leave) => leave.personKey),
    ).size;

  const getLeaveDetails = leaves?.getDetails;

  const getDividers = (): TimelineGridDivider[] =>
    subPeriods.length > 0 ? subPeriods : periods;
  const lowerRowDividerLefts =
    zoom === "month" ? periods.map((period) => period.left) : [];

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
    Math.max(todayLeft - container.clientWidth * TODAY_VIEWPORT_SHARE, 0);

  const handleTodayClick = () => {
    const container = scrollRef.current;
    if (!container) return;
    container.focus({ preventScroll: true });
    container.scrollTo({
      left: getTodayScrollLeft(container),
      behavior: "smooth",
    });
  };

  useLayoutEffect(() => {
    const container = scrollRef.current;
    const anchor = scrollAnchorRef.current;
    if (container) {
      const isSameView =
        anchor?.zoom === zoom &&
        anchor.dayWidth === dayWidth &&
        anchor.todayTime === todayTime;
      if (isSameView) {
        const shift =
          differenceInCalendarDays(anchor.rangeStart, rangeStart) * dayWidth;
        if (shift !== 0) container.scrollLeft += shift;
      } else {
        container.scrollLeft = getTodayScrollLeft(container);
      }
    }
    scrollAnchorRef.current = { zoom, dayWidth, todayTime, rangeStart };
    updateTodayDirection();
  }, [todayLeft, rangeStart]);

  useEffect(() => {
    onRangeChange?.({ start: rangeStart, end: rangeEnd });
  }, [rangeStartTime, rangeEndTime]);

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

  const getViewDays = (): TimelineGridViewDays | undefined => {
    const container = scrollRef.current;
    if (!container) return undefined;
    const firstFullMonth = startOfMonth(
      addDays(rangeStart, LEADING_WEEK_LAST_DAY_OFFSET),
    );
    const firstVisibleDay = addDays(
      rangeStart,
      Math.floor(container.scrollLeft / dayWidth),
    );
    const { start, end } = getViewPeriod(
      zoom,
      firstVisibleDay < firstFullMonth ? firstFullMonth : firstVisibleDay,
      addDays(
        rangeStart,
        Math.ceil((container.scrollLeft + container.clientWidth) / dayWidth) -
          1,
      ),
    );
    return { viewKey, start: start.getTime(), end: end.getTime() };
  };
  const getViewDaysRef = useRef(getViewDays);
  getViewDaysRef.current = getViewDays;

  const settleViewDays = () => {
    viewSettleTimerRef.current = null;
    const settled = getViewDaysRef.current();
    if (settled) setViewDays((current) => keepSameViewDays(current, settled));
  };

  useEffect(
    () => () => {
      if (viewSettleTimerRef.current !== null) {
        clearTimeout(viewSettleTimerRef.current);
      }
    },
    [],
  );

  const updateViewDays = () => {
    const next = getViewDays();
    if (!next) return;
    setViewDays((current) =>
      keepSameViewDays(current, {
        ...next,
        start:
          current?.viewKey === next.viewKey
            ? Math.min(current.start, next.start)
            : next.start,
      }),
    );
    if (viewSettleTimerRef.current !== null) {
      clearTimeout(viewSettleTimerRef.current);
    }
    viewSettleTimerRef.current = window.setTimeout(
      settleViewDays,
      VIEW_SETTLE_DELAY_MS,
    );
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    updateTodayDirection();
    updateViewDays();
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
              const leaveCount = leaves
                ? countPeopleOnLeave(leaves.days, period)
                : 0;
              const periodLabel = getPeriodLabel(period.date);
              return (
                <div
                  key={period.key}
                  className="border-secondary-accent body3 text-secondary-text absolute top-0 flex h-full items-center overflow-clip border-l px-2 whitespace-nowrap"
                  style={{ left: period.left, width: period.width }}
                >
                  {period.width >= minMonthLabelWidth && (
                    <span className="min-w-0 truncate" title={periodLabel}>
                      {periodLabel}
                    </span>
                  )}
                  {leaves && leaveCount > 0 && (
                    // Fills the space after the label, so the sticky badge stops at the label
                    <span className="flex shrink-0 grow justify-end pl-1.5">
                      <span className="sticky right-2 flex">
                        <TimelineLeaveCount
                          count={leaveCount}
                          label={leaves.getCountLabel(leaveCount)}
                          getDetails={
                            getLeaveDetails &&
                            (() =>
                              getLeaveDetails({
                                start: new Date(period.segment.start),
                                end: new Date(period.segment.end),
                              }))
                          }
                        />
                      </span>
                    </span>
                  )}
                </div>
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

          {/* Divider lines */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0"
            style={{
              top: subPeriods.length > 0 ? headerHeight : headerRowHeight,
            }}
            aria-hidden="true"
          >
            {getDividers().map((divider) => (
              <div
                key={divider.key}
                className="border-secondary-accent absolute top-0 bottom-0 border-l"
                style={{ left: divider.left }}
              />
            ))}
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
                className="bg-semantic-amber-accent absolute bottom-0 h-1 rounded-t-sm"
                style={{
                  left: run.firstIndex * dayWidth,
                  width: (run.lastIndex - run.firstIndex + 1) * dayWidth,
                }}
              />
            ))}
            {ticks.map((tick) => {
              const isOffDay = offDayLabels.has(tick.time);
              const isTodayUnderLabel =
                todayMarkerLabel !== undefined &&
                Math.round(tick.left / dayWidth) === todayDay;
              const placement = getTickLabelPlacement(
                tick.left,
                dayWidth,
                isTodayUnderLabel ? [] : lowerRowDividerLefts,
              );
              return (
                <span
                  key={tick.key}
                  title={offDayLabels.get(tick.time)}
                  className={`body3 absolute top-0 flex h-full items-center ${DAY_NUMBER_ALIGN_CLASSES[placement.align]} ${DAY_NUMBER_TEXT_CLASSES[leaveDayTimes.has(tick.time) ? "leave" : "regular"]}`}
                  style={{ left: placement.left, width: placement.width }}
                >
                  <span
                    className={`flex h-5 min-w-5 items-center justify-center rounded-md px-1 ${DAY_NUMBER_BOX_CLASSES[isOffDay ? "offDay" : "workday"]}`}
                  >
                    {tick.label}
                  </span>
                </span>
              );
            })}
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
                    className={`border-secondary-accent absolute inset-x-0 border-b ${isHovered && isPlacing ? "z-[1]" : ""}`}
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

          <GanttTodayLine
            left={todayLeft}
            top={
              todayMarkerLabel === undefined
                ? headerRowHeight
                : headerRowHeight +
                  (headerRowHeight - GANTT_TODAY_LABEL_HEIGHT) / 2
            }
            label={todayMarkerLabel}
            color={TODAY_COLOR}
          />
        </div>
      </div>
      {todayDirection && todayButtonAriaLabel && (
        <div className="group absolute bottom-12 left-1/2 z-[10] -translate-x-1/2">
          <IconButton
            shape="rounded"
            hasDropShadow
            icon={todayButtonIcon}
            aria-label={todayButtonAriaLabel}
            onClick={handleTodayClick}
          />
          <span
            aria-hidden="true"
            className={`${TIMELINE_TOOLTIP_CLASSES} pointer-events-none absolute bottom-full left-1/2 mb-1.5 -translate-x-1/2 whitespace-nowrap opacity-0 group-focus-within:opacity-100 group-hover:opacity-100`}
          >
            {todayButtonAriaLabel}
          </span>
        </div>
      )}
    </div>
  );
};

export default TimelineGrid;
