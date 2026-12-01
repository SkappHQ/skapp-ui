import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import SelectableList from "./SelectableList";

const meta: Meta<typeof SelectableList> = {
  title: "Components/Molecules/SelectableList",
  component: SelectableList,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A selectable list component that displays a vertical list of options with keyboard navigation support. Features hover states, focus management, and optional ref-based navigation for complex layouts with multiple columns.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    options: {
      control: { type: "object" },
      description: "Array of options to display in the list",
    },
    selected: {
      control: { type: "text" },
      description: "Currently selected value",
    },
    onSelectionChange: {
      description: "Callback function triggered when selection changes",
      action: "selection changed",
    },
  },
};

export default meta;
type Story = StoryObj<typeof SelectableList>;

const SelectableListWrapper = (args: any) => {
  const [selected, setSelected] = useState(
    args.selected || args.options[0]?.value,
  );

  return (
    <div style={{ width: "300px" }}>
      <SelectableList {...args} selected={selected} setSelected={setSelected} />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <SelectableListWrapper {...args} />,
  args: {
    options: [
      { label: "Option 1", value: "option1" },
      { label: "Option 2", value: "option2" },
      { label: "Option 3", value: "option3" },
      { label: "Option 4", value: "option4" },
    ],
    selected: "option1",
  },
};
