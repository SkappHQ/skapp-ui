import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { DateRange } from "react-day-picker";
import DateRangePicker from "./DateRangePicker";

const meta: Meta<typeof DateRangePicker> = {
  title: "Components/Molecules/DateRangePicker",
  component: DateRangePicker,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A date range field built on top of the DatePicker atom. Displays a label with From/To input-style fields, each opening its own single-date calendar (the To calendar disables dates before From, and vice versa). Commonly used as a filter field inside BasicFilterStructure.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "Label displayed above the From/To fields.",
    },
    fromPlaceholder: {
      control: "text",
      description: "Placeholder text for the 'From' date field.",
    },
    toPlaceholder: {
      control: "text",
      description: "Placeholder text for the 'To' date field.",
    },
    value: {
      control: false,
      description: "Currently selected date range ({ from, to }).",
    },
    onChange: {
      control: false,
      description: "Callback fired when either the From or To date changes.",
    },
  },
  args: {
    label: "Date range",
    fromPlaceholder: "From",
    toPlaceholder: "To",
  },
};

export default meta;
type Story = StoryObj<typeof DateRangePicker>;

const DateRangePickerWrapper = (
  props: React.ComponentProps<typeof DateRangePicker>,
) => {
  const [range, setRange] = useState<DateRange | undefined>(props.value);

  return (
    <div className="w-80">
      <DateRangePicker {...props} value={range} onChange={setRange} />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <DateRangePickerWrapper {...args} />,
};

export const WithSelectedRange: Story = {
  render: (args) => (
    <DateRangePickerWrapper
      {...args}
      value={{
        from: new Date(new Date().setDate(new Date().getDate() - 5)),
        to: new Date(),
      }}
    />
  ),
};

export const CustomLabels: Story = {
  render: (args) => (
    <DateRangePickerWrapper
      {...args}
      label="Project duration"
      fromPlaceholder="Start date"
      toPlaceholder="End date"
    />
  ),
};
