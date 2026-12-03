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
