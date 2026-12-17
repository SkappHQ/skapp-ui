import type { ReactNode } from "react";
import type { GanttPoint } from "./GanttDependencyArrow";
import type { TimelineGridRange, TimelineGridZoom } from "./TimelineGrid";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const startOfMonth = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), 1);

export const endOfMonth = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth() + 1, 0);

export const addMonths = (date: Date, months: number): Date =>
  new Date(date.getFullYear(), date.getMonth() + months, 1);

export const startOfYear = (date: Date): Date =>
  new Date(date.getFullYear(), 0, 1);

export const endOfYear = (date: Date): Date =>
  new Date(date.getFullYear(), 11, 31);

export const getQuarter = (date: Date): number =>
  Math.floor(date.getMonth() / 3) + 1;

export const startOfQuarter = (date: Date): Date =>
  new Date(date.getFullYear(), (getQuarter(date) - 1) * 3, 1);

export const endOfQuarter = (date: Date): Date =>
  endOfMonth(addMonths(startOfQuarter(date), 2));

/** Monday on or before `date`. */
export const startOfWeek = (date: Date): Date => {
  const day = startOfDay(date);
  const daysSinceMonday = (day.getDay() + 6) % 7;
  return new Date(
    day.getFullYear(),
    day.getMonth(),
    day.getDate() - daysSinceMonday,
  );
};

/** Whole calendar days from `from` to `to` (negative when `to` is earlier). */
export const differenceInCalendarDays = (to: Date, from: Date): number =>
  Math.round(
    (startOfDay(to).getTime() - startOfDay(from).getTime()) / MS_PER_DAY,
  );

export const addDays = (date: Date, days: number): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);

export const eachDayOfInterval = (start: Date, end: Date): Date[] => {
  const days: Date[] = [];
  for (let day = startOfDay(start); day <= end; day = addDays(day, 1)) {
    days.push(day);
  }
  return days;
};

/** Mondays from the week containing `start` up to `end`. */
export const eachWeekOfInterval = (start: Date, end: Date): Date[] => {
  const weeks: Date[] = [];
  for (let week = startOfWeek(start); week <= end; week = addDays(week, 7)) {
    weeks.push(week);
  }
  return weeks;
};

/** First day of each quarter from the quarter of `start` up to `end`. */
export const eachQuarterOfInterval = (start: Date, end: Date): Date[] => {
  const quarters: Date[] = [];
  for (
    let quarter = startOfQuarter(start);
    quarter <= end;
    quarter = addMonths(quarter, 3)
  ) {
    quarters.push(quarter);
  }
  return quarters;
};

/** January 1st of each year from the year of `start` up to `end`. */
export const eachYearOfInterval = (start: Date, end: Date): Date[] => {
  const years: Date[] = [];
  for (let year = startOfYear(start); year <= end; year = addMonths(year, 12)) {
    years.push(year);
  }
  return years;
};

/** First day of each month from the month of `start` up to `end`. */
export const eachMonthOfInterval = (start: Date, end: Date): Date[] => {
  const months: Date[] = [];
  for (
    let month = startOfMonth(start);
    month <= end;
    month = addMonths(month, 1)
  ) {
    months.push(month);
  }
  return months;
};

export interface GanttBarSpan {
  left: number;
  width: number;
}

export const getGanttBarSpan = (
  startX: number,
  durationDays: number,
  dayWidth: number,
): GanttBarSpan => ({ left: startX, width: (durationDays + 1) * dayWidth });

const LOOP_REACH = 24;
const LOOP_MIN_HEIGHT = 16;

const getBend = (from: GanttPoint, to: GanttPoint) =>
  Math.max(30, Math.min(80, Math.abs(to.x - from.x) / 2));

const getCurvePath = (from: GanttPoint, to: GanttPoint) => {
  const bend = getBend(from, to);
  return `M ${from.x} ${from.y} C ${from.x + bend} ${from.y}, ${to.x - bend} ${to.y}, ${to.x} ${to.y}`;
};

const getLoopPath = (from: GanttPoint, to: GanttPoint, rowHeight: number) => {
  const rowDistance = to.y - from.y;
  const loopHeight =
    (Math.sign(rowDistance) * Math.min(Math.abs(rowDistance), rowHeight)) / 2;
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

/** Loops through the gaps between the rows when `to` is left of `from` by more than half their vertical distance, and is a plain curve otherwise. */
export const getDependencyArrowPath = (
  from: GanttPoint,
  to: GanttPoint,
  rowHeight: number,
) => {
  const halfRowDistance = Math.abs(to.y - from.y) / 2;
  const isLooped =
    halfRowDistance >= LOOP_MIN_HEIGHT && from.x - to.x > halfRowDistance;
  return isLooped ? getLoopPath(from, to, rowHeight) : getCurvePath(from, to);
};

export interface DayRun {
  firstIndex: number;
  lastIndex: number;
}

/** Groups day indexes into runs of consecutive days, sorted and without repeats, e.g. `[3, 1, 2, 7]` -> `[{ firstIndex: 1, lastIndex: 3 }, { firstIndex: 7, lastIndex: 7 }]`. */
export const getDayRuns = (dayIndexes: number[]): DayRun[] => {
  const runs: DayRun[] = [];
  [...new Set(dayIndexes)]
    .sort((a, b) => a - b)
    .forEach((index) => {
      const lastRun = runs[runs.length - 1];
      if (lastRun && lastRun.lastIndex === index - 1) {
        lastRun.lastIndex = index;
      } else {
        runs.push({ firstIndex: index, lastIndex: index });
      }
    });
  return runs;
};

export const getZoomRange = (
  zoom: TimelineGridZoom,
  firstDay: Date,
  lastDay: Date,
): TimelineGridRange => {
  switch (zoom) {
    case "week":
    case "month":
      return {
        start: startOfWeek(startOfMonth(firstDay)),
        end: endOfMonth(lastDay),
      };
    case "quarter":
      return { start: startOfQuarter(firstDay), end: endOfQuarter(lastDay) };
    case "year":
      return { start: startOfYear(firstDay), end: endOfYear(lastDay) };
  }
};

const AUTO_SCROLL_EDGE_PX = 48;
const AUTO_SCROLL_MAX_STEP_PX = 16;

export const getScrollParent = (
  element: HTMLElement | null,
): HTMLElement | null => {
  for (let node = element?.parentElement; node; node = node.parentElement) {
    if (/(auto|scroll)/.test(getComputedStyle(node).overflowX)) return node;
  }
  return null;
};

/** Pixels to scroll this frame while dragging: more the deeper the pointer is in the container's edge zone, 0 outside it. */
export const getAutoScrollStep = (clientX: number, container: HTMLElement) => {
  const { left, right } = container.getBoundingClientRect();
  const toStep = (depth: number) =>
    Math.ceil(
      Math.min(depth / AUTO_SCROLL_EDGE_PX, 1) * AUTO_SCROLL_MAX_STEP_PX,
    );
  if (clientX < left + AUTO_SCROLL_EDGE_PX) {
    return -toStep(left + AUTO_SCROLL_EDGE_PX - clientX);
  }
  if (clientX > right - AUTO_SCROLL_EDGE_PX) {
    return toStep(clientX - (right - AUTO_SCROLL_EDGE_PX));
  }
  return 0;
};

export interface TimelineGridViewDays {
  viewKey: string;
  start: number;
  end: number;
}

export const getValidTime = (date?: Date) => {
  const time = date?.getTime();
  return Number.isFinite(time) ? time : undefined;
};

/** The visible days rounded out to whole months (week and month zoom) or the zoom's period, so they only change when scrolling crosses one. */
export const getViewPeriod = (
  zoom: TimelineGridZoom,
  firstDay: Date,
  lastDay: Date,
): TimelineGridRange =>
  zoom === "week" || zoom === "month"
    ? { start: startOfMonth(firstDay), end: endOfMonth(lastDay) }
    : getZoomRange(zoom, firstDay, lastDay);

export const keepSameViewDays = (
  current: TimelineGridViewDays | undefined,
  next: TimelineGridViewDays,
) =>
  current?.viewKey === next.viewKey &&
  current.start === next.start &&
  current.end === next.end
    ? current
    : next;

export type TimelineGridTickAlign = "center" | "start" | "end";

export interface TimelineGridTickLabelPlacement {
  left: number;
  width: number;
  align: TimelineGridTickAlign;
}

export const TIMELINE_TOOLTIP_CLASSES =
  "bg-secondary-text rounded-md px-2 py-1 font-[family-name:var(--font-family-sans)] text-[11px] text-white shadow-md";

export const TIMELINE_LEAVE_BADGE_CLASSES =
  "bg-semantic-amber-background border-semantic-amber-accent text-semantic-amber-text body3 flex shrink-0 items-center gap-1 rounded-full border px-3 py-0.5";

/** Whether tooltip details have nothing to show, e.g. `null`, `false` or `""`. */
export const isEmptyDetails = (details: ReactNode): boolean =>
  details === null ||
  details === undefined ||
  details === false ||
  details === "";

const TICK_LABEL_WIDTH = 24;
const TICK_LABEL_DIVIDER_GAP = 2;

/** Where a lower-row day number sits: centred on its day, or moved to the side of a divider line it would otherwise cross, e.g. a month line next to a week start at month zoom. `(96, 24, [])` -> `{ left: 96, width: 24, align: "center" }`, `(96, 24, [118])` -> `{ left: 92, width: 24, align: "end" }`. */
export const getTickLabelPlacement = (
  tickLeft: number,
  dayWidth: number,
  dividerLefts: number[],
): TimelineGridTickLabelPlacement => {
  const center = tickLeft + dayWidth / 2;
  const reach = TICK_LABEL_WIDTH / 2 + TICK_LABEL_DIVIDER_GAP;
  const divider = dividerLefts.find(
    (left) => left > center - reach && left < center + reach,
  );
  if (divider === undefined) {
    return { left: tickLeft, width: dayWidth, align: "center" };
  }
  return divider > center
    ? {
        left: divider - TICK_LABEL_DIVIDER_GAP - TICK_LABEL_WIDTH,
        width: TICK_LABEL_WIDTH,
        align: "end",
      }
    : {
        left: divider + TICK_LABEL_DIVIDER_GAP,
        width: TICK_LABEL_WIDTH,
        align: "start",
      };
};
