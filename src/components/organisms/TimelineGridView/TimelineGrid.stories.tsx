import React, { useEffect, useRef, useState } from "react";
import { Meta, StoryFn } from "@storybook/react";
import TimelineGrid, {
  TimelineGridLeave,
  TimelineGridOffDay,
  TimelineGridProps,
  TimelineGridRow,
} from "./TimelineGrid";
import GanttBar, { GanttBarLinkSide, GanttBarVariant } from "./GanttBar";
import GanttDependencyArrow, { GanttPoint } from "./GanttDependencyArrow";
import { addDays, startOfDay } from "./utils";

export default {
  title: "Components/Organisms/TimelineGridView",
  component: TimelineGrid,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A horizontally scrolling timeline with a period row, a day, week or sub-period row, divider lines, optional rows and a blue today line with a diamond (GanttTodayLine). Dividers separate the upper-row periods at week and month zoom and the lower-row sub-periods at quarter and year zoom. When today is out of view, an arrow button scrolls back to it and shows its label on hover or focus. Rows are positioned by the caller so they can mirror another list's rows; use `rowLayerRef` to keep them in line with that list's scroll. Hover is shared with a list through `hoveredRowKey`, and a hovered row marked `isPlaceable` shows a GanttPlaceholder when `onPlaceRow` is set. Draw other content in a row with `renderRowContent`, and content spanning rows (such as GanttDependencyArrow) with `renderOverlay`.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    zoom: {
      control: { type: "radio" },
      options: ["week", "month", "quarter", "year"],
    },
    monthsBefore: { control: { type: "number", min: 0 } },
    monthsAfter: { control: { type: "number", min: 0 } },
    locale: { control: "text" },
    headerHeight: { control: { type: "number", min: 40 } },
    minMonthLabelWidth: { control: { type: "number", min: 0 } },
    placeholderHint: { control: "text" },
    placeholderDays: { control: { type: "number", min: 1 } },
    todayButtonLabel: { control: "object" },
    contentRange: { control: "object" },
  },
  args: {
    "aria-label": "Timeline",
    todayButtonLabel: { back: "Back to today", forward: "Forward to today" },
    getQuarterLabel: (quarter: number, year?: number) =>
      year ? `Q${quarter} ${year}` : `Q${quarter}`,
  },
} as Meta<typeof TimelineGrid>;

const ROW_HEIGHT = 60;

const sampleRows: TimelineGridRow[] = Array.from({ length: 6 }, (_, index) => ({
  key: `row-${index}`,
  top: index * ROW_HEIGHT,
  height: ROW_HEIGHT,
}));

const Template: StoryFn<TimelineGridProps> = (args) => (
  <div className="flex h-[480px] w-[900px] rounded-xl border border-gray-200 bg-white">
    <TimelineGrid {...args} />
  </div>
);

export const Default = Template.bind({});
Default.args = {
  zoom: "month",
  rows: sampleRows,
};

export const WeekZoom = Template.bind({});
WeekZoom.args = {
  zoom: "week",
  rows: sampleRows,
};

export const YearZoom = Template.bind({});
YearZoom.args = {
  zoom: "year",
  rows: sampleRows,
};

const today = new Date();

const sampleOffDays: TimelineGridOffDay[] = Array.from(
  { length: 365 },
  (_, index) => addDays(today, index - 182),
)
  .filter((date) => date.getDay() === 0 || date.getDay() === 6)
  .map((date) => ({ date }));

const sampleLeaveDetails = [
  {
    personKey: "1",
    name: "Alex",
    type: "Annual leave",
    dates: [addDays(today, 1), addDays(today, 2)],
  },
  {
    personKey: "2",
    name: "Sam",
    type: "Sick leave",
    dates: [addDays(today, 2)],
  },
];

const sampleLeaves: TimelineGridLeave[] = sampleLeaveDetails.flatMap((leave) =>
  leave.dates.map((date) => ({ personKey: leave.personKey, date })),
);

/**
 * Weekends are greyed out across the rows, with their day numbers boxed. Leave
 * days have amber numbers with an amber line under them, and each week shows
 * how many people are on leave in it.
 */
export const WithOffDays = Template.bind({});
WithOffDays.args = {
  zoom: "week",
  rows: sampleRows,
  offDays: sampleOffDays,
  leaves: {
    days: sampleLeaves,
    getCountLabel: (count) => `${count} people on leave`,
    getDetails: (period) => (
      <span className="flex flex-col gap-1">
        <span className="font-semibold">Approved leave</span>
        {sampleLeaveDetails
          .filter((leave) =>
            leave.dates.some(
              (date) =>
                startOfDay(date) >= startOfDay(period.start) &&
                startOfDay(date) <= startOfDay(period.end),
            ),
          )
          .map((leave) => (
            <span key={leave.personKey}>
              {leave.name} · {leave.type}
            </span>
          ))}
      </span>
    ),
  },
};

const placeableRows = sampleRows.map((row, index) => ({
  ...row,
  isPlaceable: index % 2 === 1,
}));

/**
 * Hover a row without dates (every second row): the placeholder follows the
 * pointer, snapping to days, and clicking it calls `onPlaceRow` with its start.
 */
export const PlaceOnHover = Template.bind({});
PlaceOnHover.args = {
  zoom: "month",
  rows: placeableRows,
  placeholderHint: "Click to place",
  onPlaceRow: (row, start) =>
    alert(`Place ${row.key} from ${start.toDateString()}`),
};

interface SampleBar {
  key: string;
  label: string;
  start: Date;
  end: Date;
  variant?: GanttBarVariant;
  leaveDays?: Date[];
}

const initialBars: SampleBar[] = [
  {
    key: "row-0",
    label: "Epic",
    start: addDays(today, -2),
    end: addDays(today, 40),
    variant: "level1",
  },
  {
    key: "row-1",
    label: "Design",
    start: addDays(today, -2),
    end: addDays(today, 8),
    leaveDays: [addDays(today, 2), addDays(today, 3)],
  },
  {
    key: "row-2",
    label: "Build",
    start: addDays(today, 9),
    end: addDays(today, 40),
  },
  {
    key: "row-3",
    label: "Review",
    start: addDays(today, 4),
    end: addDays(today, 14),
  },
  {
    key: "row-4",
    label: "Docs",
    start: addDays(today, 3),
    end: addDays(today, 8),
  },
  {
    key: "row-5",
    label: "Launch",
    start: addDays(today, -1),
    end: addDays(today, 6),
  },
];

/** Finish-to-start link: `from` blocks `to`. */
interface Link {
  from: string;
  to: string;
}

interface LinkDrag {
  key: string;
  side: GanttBarLinkSide;
  /** Pointer position relative to the row layer. */
  pointer: GanttPoint;
}

export const WithBarsAndDependencies: StoryFn<TimelineGridProps> = (args) => {
  const [bars, setBars] = useState(initialBars);
  const [links, setLinks] = useState<Link[]>([
    { from: "row-1", to: "row-2" },
    { from: "row-2", to: "row-3" },
    { from: "row-3", to: "row-5" },
  ]);
  const [preview, setPreview] = useState<SampleBar | null>(null);
  const [linkDrag, setLinkDrag] = useState<LinkDrag | null>(null);
  const [selectedLink, setSelectedLink] = useState<string | null>(null);
  const rowLayerRef = useRef<HTMLDivElement>(null);

  const rowByKey = new Map(sampleRows.map((row) => [row.key, row]));
  const barByKey = new Map(
    bars.map((bar) => [bar.key, preview?.key === bar.key ? preview : bar]),
  );
  const shownBars = [...barByKey.values()];
  const getContentRange = () => {
    if (args.contentRange) {
      return {
        start: new Date(args.contentRange.start),
        end: new Date(args.contentRange.end),
      };
    }
    if (shownBars.length === 0) return undefined;
    return {
      start: new Date(Math.min(...shownBars.map((bar) => bar.start.getTime()))),
      end: new Date(Math.max(...shownBars.map((bar) => bar.end.getTime()))),
    };
  };
  const contentRange = getContentRange();

  const toLayerPoint = (e: { clientX: number; clientY: number }) => {
    const rect = rowLayerRef.current?.getBoundingClientRect();
    return {
      x: e.clientX - (rect?.left ?? 0),
      y: e.clientY - (rect?.top ?? 0),
    };
  };

  /** Removes the window listeners of an unfinished link drag. */
  const stopLinkRef = useRef<(() => void) | null>(null);
  useEffect(() => () => stopLinkRef.current?.(), []);

  const startLink = (
    e: React.PointerEvent<HTMLElement>,
    key: string,
    side: GanttBarLinkSide,
  ) => {
    e.preventDefault();
    setLinkDrag({ key, side, pointer: toLayerPoint(e) });

    const onMove = (ev: PointerEvent) =>
      setLinkDrag({ key, side, pointer: toLayerPoint(ev) });
    const stop = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      stopLinkRef.current = null;
      setLinkDrag(null);
    };
    const onCancel = () => stop();
    const onUp = (ev: PointerEvent) => {
      stop();
      const target = document
        .elementFromPoint(ev.clientX, ev.clientY)
        ?.closest<HTMLElement>("[data-bar-key]")?.dataset.barKey;
      if (!target || target === key) return;
      const link =
        side === "end" ? { from: key, to: target } : { from: target, to: key };
      /** Rejects duplicates and direct reverse links; full cycle checks belong to the consuming app. */
      setLinks((current) =>
        current.some(
          (l) =>
            (l.from === link.from && l.to === link.to) ||
            (l.from === link.to && l.to === link.from),
        )
          ? current
          : [...current, link],
      );
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    stopLinkRef.current = stop;
  };

  return (
    <div
      className="flex h-[480px] w-[900px] rounded-xl border border-gray-200 bg-white"
      onClick={() => setSelectedLink(null)}
    >
      <TimelineGrid
        {...args}
        rows={sampleRows}
        rowLayerRef={rowLayerRef}
        contentRange={contentRange}
        renderRowContent={(row, { dayWidth, getOffset }) => {
          const bar = barByKey.get(row.key);
          return (
            bar && (
              <GanttBar
                data-bar-key={bar.key}
                start={bar.start}
                end={bar.end}
                left={getOffset(bar.start)}
                dayWidth={dayWidth}
                label={bar.label}
                aria-roledescription="draggable bar"
                variant={bar.variant}
                leaveDays={bar.leaveDays}
                getLeaveDayTooltip={
                  bar.leaveDays &&
                  ((day) => (
                    <span className="flex gap-3">
                      <span>Alex Morgan</span>
                      <span>
                        {`Annual leave · ${day.toLocaleDateString(args.locale, { month: "short", day: "numeric" })}`}
                      </span>
                    </span>
                  ))
                }
                onDragChange={(range) =>
                  setPreview(range && { ...bar, ...range })
                }
                onDatesChange={(start, end) =>
                  setBars((current) =>
                    current.map((item) =>
                      item.key === bar.key ? { ...item, start, end } : item,
                    ),
                  )
                }
                onLinkStart={(e, side) => startLink(e, bar.key, side)}
              />
            )
          );
        }}
        renderOverlay={({ getBarSpan }) => {
          const pointAt = (key: string, side: GanttBarLinkSide) => {
            const bar = barByKey.get(key);
            const row = rowByKey.get(key);
            if (!bar || !row) return null;
            const span = getBarSpan(bar.start, bar.end);
            return {
              x: side === "end" ? span.left + span.width : span.left,
              y: row.top + row.height / 2,
            };
          };
          const anchor = linkDrag && pointAt(linkDrag.key, linkDrag.side);

          return (
            <>
              {links.map(({ from, to }) => {
                const start = pointAt(from, "end");
                const end = pointAt(to, "start");
                return (
                  start &&
                  end && (
                    <GanttDependencyArrow
                      key={`${from}-${to}`}
                      from={start}
                      to={end}
                      rowHeight={ROW_HEIGHT}
                      isSelected={selectedLink === `${from}-${to}`}
                      onSelect={() => setSelectedLink(`${from}-${to}`)}
                      label={`${from} blocks ${to}`}
                      onRemove={() => {
                        setLinks((current) =>
                          current.filter((l) => l.from !== from || l.to !== to),
                        );
                        setSelectedLink(null);
                      }}
                      removeLabel={`Remove link from ${from} to ${to}`}
                    />
                  )
                );
              })}
              {linkDrag && anchor && (
                <GanttDependencyArrow
                  from={linkDrag.side === "end" ? anchor : linkDrag.pointer}
                  to={linkDrag.side === "end" ? linkDrag.pointer : anchor}
                  rowHeight={ROW_HEIGHT}
                  isDashed
                />
              )}
            </>
          );
        }}
      />
    </div>
  );
};
WithBarsAndDependencies.args = { zoom: "month" };
WithBarsAndDependencies.parameters = {
  docs: {
    description: {
      story:
        "Drag a bar to move it, or its edges to resize it; its arrows follow. Hover a bar and drag the dot at its end onto another bar to link them (this bar blocks that one), or the dot at its start (that bar blocks this one). Click an arrow to select it, then click × to remove the link. The Design bar's assignee is on leave for two days, so the bar splits around an amber hatched leave segment. Review and Launch start before the bars blocking them end, so their arrows loop around through the gaps next to their rows; the one to Launch crosses the Docs row behind its bar.",
    },
  },
};
