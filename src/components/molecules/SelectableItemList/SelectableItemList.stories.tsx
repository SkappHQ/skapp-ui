import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import SelectableItemList from "./SelectableItemList";

const meta: Meta<typeof SelectableItemList> = {
  title: "Components/Molecules/SelectableItemList",
  component: SelectableItemList,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A versatile selectable item list component that displays items as chips (for 5 or fewer items) or checkboxes (for more than 5 items). Supports multi-selection, keyboard navigation, and custom styling based on selection state.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Optional title displayed above the list",
    },
    items: {
      control: { type: "object" },
      description: "Array of items with label and value properties",
    },
    selectedValues: {
      control: { type: "object" },
      description: "Array of currently selected values",
    },
    onChipClick: {
      description: "Callback function triggered when an item is clicked",
      action: "item clicked",
    },
    chipRefs: {
      control: false,
      description:
        "Optional ref object for accessing individual item DOM elements",
    },
    checkboxThreshold: {
      control: { type: "number" },
      description:
        "Number of items above which the list renders as checkboxes instead of chips (default: 5)",
    },
    selectionMode: {
      control: { type: "radio" },
      options: ["multiple", "single"],
      description:
        'Selection mode — "multiple" (default) renders checkboxes/chips, "single" renders a radio button list',
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes appended to the scrollable checkbox",
    },
  },
};

export default meta;
type Story = StoryObj<typeof SelectableItemList>;

// Wrapper component to handle state
const SelectableItemListWrapper = (args: any) => {
  const [selectedValues, setSelectedValues] = useState<any[]>(
    args.selectedValues || [],
  );

  const handleChipClick = (value: any) => {
    setSelectedValues((prev) => {
      if (args.selectionMode === "single") {
        return prev.includes(value) ? [] : [value];
      }
      return prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value];
    });
    args.onChipClick?.(value);
  };

  return (
    <div style={{ width: "400px" }}>
      <SelectableItemList
        {...args}
        selectedValues={selectedValues}
        onChipClick={handleChipClick}
      />
    </div>
  );
};

export const ChipDisplay: Story = {
  render: (args) => <SelectableItemListWrapper {...args} />,
  args: {
    title: "Select Tags",
    items: [
      { label: "Frontend", value: "frontend" },
      { label: "Backend", value: "backend" },
      { label: "Design", value: "design" },
      { label: "Testing", value: "testing" },
      { label: "DevOps", value: "devops" },
    ],
    selectedValues: ["frontend", "design"],
  },
};

export const SingleSelect: Story = {
  render: (args) => <SelectableItemListWrapper {...args} />,
  args: {
    title: "Select a Role",
    selectionMode: "single",
    items: [
      { label: "Admin", value: "admin" },
      { label: "Manager", value: "manager" },
      { label: "Employee", value: "employee" },
      { label: "Viewer", value: "viewer" },
    ],
    selectedValues: ["manager"],
  },
};

export const CheckboxDisplay: Story = {
  render: (args) => <SelectableItemListWrapper {...args} />,
  args: {
    title: "Select Technologies",
    items: [
      { label: "React", value: "react" },
      { label: "Vue", value: "vue" },
      { label: "Angular", value: "angular" },
      { label: "Svelte", value: "svelte" },
      { label: "Node.js", value: "nodejs" },
      { label: "Django", value: "django" },
      { label: "Ruby on Rails", value: "rails" },
      { label: "Spring Boot", value: "spring" },
      { label: "Laravel", value: "laravel" },
      { label: "ASP.NET", value: "aspnet" },
    ],
    selectedValues: ["react", "nodejs", "django"],
  },
};
