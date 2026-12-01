import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DatePicker } from "./DatePicker";
import Button from "../Button/Button";
import CalendarIcon from "../../../icons/CalendarIcon";

const meta: Meta<typeof DatePicker> = {
  title: "Components/Atoms/DatePicker",
  component: DatePicker,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: [
          "A date picker that opens a calendar popover from any trigger element passed as `children`.",
          "",
          "**Keyboard behaviour**",
          "- The calendar toggles on the trigger's `click`. Use a natively activatable trigger (e.g. a button) so Enter / Space open it from the keyboard.",
          "- **Escape** inside the open calendar closes only the calendar. The key event is stopped there, so an enclosing modal or side panel stays open.",
        ].join("\n"),
      },
    },
  },
  argTypes: {
    children: {
      control: false,
    },
    popperProps: {
      control: false,
    },
    isOpen: {
      control: { type: "boolean" },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  render: () => {
    const [selected, setSelected] = useState<Date | undefined>(undefined);

    return (
      <div className="mx-auto max-w-md space-y-4 p-6">
        <div className="flex flex-col gap-2">
          <DatePicker
            mode="single"
            selected={selected}
            onSelect={setSelected}
            popperProps={{ position: "bottom" }}
          >
            <Button variant="primary">
              <CalendarIcon />
              {selected ? selected.toLocaleDateString() : "Select Date"}
            </Button>
          </DatePicker>
        </div>
      </div>
    );
  },
};

export const SingleDateSelection: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = useState<Date>();

    return (
      <div className="mx-auto max-w-md space-y-4 p-6">
        <div className="flex flex-col gap-2">
          <DatePicker
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            popperProps={{ position: "bottom-start" }}
          >
            <Button variant="primary">
              <CalendarIcon />
              {selectedDate ? selectedDate.toLocaleDateString() : "Choose Date"}
            </Button>
          </DatePicker>
        </div>
      </div>
    );
  },
};

export const MultipleDatesSelection: Story = {
  render: () => {
    const [selected, setSelected] = useState<Date[]>([]);

    return (
      <div className="mx-auto max-w-md space-y-4 p-6">
        <div className="flex flex-col gap-2">
          <DatePicker
            mode="multiple"
            selected={selected}
            onSelect={setSelected}
            required
            popperProps={{ position: "bottom" }}
          >
            <Button variant="secondary">
              <CalendarIcon />
              {selected?.length
                ? `${selected.length} dates selected`
                : "Select Multiple Dates"}
            </Button>
          </DatePicker>
        </div>
      </div>
    );
  },
};

export const DateRangeSelection: Story = {
  render: () => {
    const [selected, setSelected] = useState<any>();

    return (
      <div className="mx-auto max-w-md space-y-4 p-6">
        <div className="flex flex-col gap-2">
          <DatePicker
            mode="range"
            selected={selected}
            onSelect={setSelected}
            popperProps={{ position: "bottom" }}
          >
            <Button variant="tertiary">
              <CalendarIcon />
              {selected?.from && selected?.to
                ? `${selected.from.toLocaleDateString()} - ${selected.to.toLocaleDateString()}`
                : selected?.from
                  ? `${selected.from.toLocaleDateString()} - ...`
                  : "Select Date Range"}
            </Button>
          </DatePicker>
        </div>
      </div>
    );
  },
};

export const DisabledWeekends: Story = {
  render: () => {
    const [selectedDate, setSelectedDate] = useState<Date>();
    const disableWeekends = [{ dayOfWeek: [0, 6] }];

    return (
      <div className="max-w-md p-6">
        <div className="flex flex-col gap-2">
          <DatePicker
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            disabled={disableWeekends}
            popperProps={{ position: "bottom-start" }}
          >
            <Button variant="primary">
              {selectedDate
                ? selectedDate.toLocaleDateString()
                : "Pick a Weekday"}
            </Button>
          </DatePicker>
        </div>
      </div>
    );
  },
};
