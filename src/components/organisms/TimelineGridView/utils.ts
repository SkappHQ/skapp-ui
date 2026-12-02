const MS_PER_DAY = 24 * 60 * 60 * 1000;

export const startOfDay = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate());

export const startOfMonth = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth(), 1);

export const endOfMonth = (date: Date): Date =>
  new Date(date.getFullYear(), date.getMonth() + 1, 0);

export const addMonths = (date: Date, months: number): Date =>
  new Date(date.getFullYear(), date.getMonth() + months, 1);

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
): GanttBarSpan =>
  durationDays === 0
    ? { left: startX - dayWidth / 2, width: dayWidth }
    : { left: startX, width: durationDays * dayWidth };
