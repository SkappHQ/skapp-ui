import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import ItemAddForm, { ItemAddFormTypeOption } from "./ItemAddForm";
import {
  BugIcon,
  TaskIcon,
  BulbIcon,
  TransparentEnterIcon,
} from "../../../icons";
import { fn } from "storybook/internal/test";

// Sample item type options for stories using theme colors
const itemTypeOptions: ItemAddFormTypeOption[] = [
  {
    id: "bug",
    label: (
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-semantic-red-accent)] text-white">
          <BugIcon />
        </span>
        <span className="font-medium">Bug</span>
      </div>
    ),
    value: "Bug",
    icon: (
      <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-semantic-red-accent)] text-white">
        <BugIcon />
      </span>
    ),
  },
  {
    id: "task",
    label: (
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-primary-accent)] text-white">
          <TaskIcon />
        </span>
        <span className="font-medium">Task</span>
      </div>
    ),
    value: "Task",
    icon: (
      <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-primary-accent)] text-white">
        <TaskIcon />
      </span>
    ),
  },
  {
    id: "feature",
    label: (
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-semantic-amber-accent)] text-white">
          <BulbIcon />
        </span>
        <span className="font-medium">Feature</span>
      </div>
    ),
    value: "Feature",
    icon: (
      <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-semantic-amber-accent)] text-white">
        <BulbIcon />
      </span>
    ),
  },
];

const meta: Meta<typeof ItemAddForm> = {
  title: "Components/Molecules/ItemAddForm",
  component: ItemAddForm,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A reusable form component for adding new items with a dropdown selector for item types and an input field.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    itemTypeOptions: {
      description: "Array of item type options to display in the dropdown",
    },
    defaultSelectedItemType: {
      description: "The initially selected item type",
    },
    onSave: {
      description:
        "Callback function called when the save button is clicked or Enter key is pressed",
      action: "saved",
    },
    onCancel: {
      description: "Callback function called when the form is cancelled",
      action: "cancelled",
    },
    inputFieldPlaceholder: {
      description: "Placeholder text for the input field",
    },
    maxLength: {
      description: "Maximum character length for the input field",
      control: { type: "number" },
    },
    required: {
      description: "Whether the input field is required",
      control: { type: "boolean" },
    },
    actionButton: {
      description: "Props for the action button including icon",
    },
    className: {
      description: "Additional CSS classes to apply to the component",
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    itemTypeOptions: itemTypeOptions,
    defaultSelectedItemType: itemTypeOptions[1]?.value,
    onSave: (value: string, itemType?: string) => {
      alert(`Saved item: "${value}" with type: "${itemType}"`);
    },
    onCancel: fn(),
    inputFieldPlaceholder: "Enter item description",
    maxLength: 255,
    required: true,
    actionButton: {
      variant: "outlined",
      icon: <TransparentEnterIcon />,
    },
    className: "rounded-[8px]",
  },
};