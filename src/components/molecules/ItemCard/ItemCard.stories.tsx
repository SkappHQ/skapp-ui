import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ItemCard } from "./ItemCard";
import { BugIcon, TaskIcon, BulbIcon } from "../../../icons";

// Sample item type options for stories using theme colors
const itemTypeOptions = [
  {
    id: "bug",
    label: (
      <div className="flex items-center gap-2">
        <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-semantic-red-accent)] text-white">
          <BugIcon />
        </span>
        <span className="font-medium">Bug</span>
      </div>
    ),
    value: "Bug",
    icon: (
      <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-semantic-red-accent)] text-white">
        <BugIcon />
      </span>
    ),
  },
  {
    id: "task",
    label: (
      <div className="flex items-center gap-2">
        <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-primary-accent)] text-white">
          <TaskIcon />
        </span>
        <span className="font-medium">Task</span>
      </div>
    ),
    value: "Task",
    icon: (
      <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-primary-accent)] text-white">
        <TaskIcon />
      </span>
    ),
  },
  {
    id: "feature",
    label: (
      <div className="flex items-center gap-2">
        <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-semantic-amber-accent)] text-white">
          <BulbIcon />
        </span>
        <span className="font-medium">Feature</span>
      </div>
    ),
    value: "Feature",
    icon: (
      <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-semantic-amber-accent)] text-white">
        <BulbIcon />
      </span>
    ),
  },
];

const meta: Meta<typeof ItemCard> = {
  title: "Components/Molecules/ItemCard",
  component: ItemCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    placeholder: {
      control: "text",
      description: "Placeholder text for the text area",
    },
    onChange: {
      action: "value changed",
      description: "Callback when value is changed",
    },
    primaryAction: {
      action: "action menu clicked",
      description: "Click handler for the action menu",
    },
    textareaAriaLabel: {
      control: "text",
      description: "ARIA label for the textarea",
    },
    onItemTypeChange: {
      action: "item type changed",
      description: "Callback when item type is changed",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Enter task description...",
    buttonAriaLabel: "Enter task",
    itemTypeOptions,
  },
};

export const WithAssignee: Story = {
  args: {
    placeholder: "Enter task description...",
    itemTypeOptions,
    buttonAriaLabel: "Enter task",
    assigneeProps: {
      id: "user-123",
      firstName: "John",
      lastName: "Doe",
      size: "xs",
    },
  },
};

export const Interactive: Story = {
  args: {
    placeholder: "Start typing your task...",
    itemTypeOptions,
    onChange: (value) => {
      console.log(`Value changed to: ${value}`);
    },
    onItemTypeChange: () => {
      alert(`Item type changed`);
    },
    primaryAction: () => alert("Action menu clicked!"),
    textareaAriaLabel: "Bug report title and description",
    buttonAriaLabel: "Edit bug report",
    assigneeProps: {
      id: "user-456",
      firstName: "Jane",
      lastName: "Smith",
      size: "xs",
      onClick: () => alert("Avatar clicked!"),
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates all interactive elements: Type in the text area to see value changes, select different item types from dropdown to see type changes, click the action button, and interact with the avatar. Check the console for both value and item type change logs.",
      },
    },
  },
};

export const WithOnlyOneItemType: Story = {
  args: {
    placeholder: "Start typing your task...",
    itemTypeOptions: [
      {
        id: "bug",
        label: (
          <div className="flex items-center gap-2">
            <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-semantic-red-accent)] text-white">
              <BugIcon />
            </span>
            <span className="font-medium">Bug</span>
          </div>
        ),
        value: "Bug",
      },
    ],
    onChange: (value) => {
      console.log(`Value changed to: ${value}`);
    },
    onItemTypeChange: () => {
      alert(`Item type changed`);
    },
    primaryAction: () => alert("Action menu clicked!"),
    textareaAriaLabel: "Bug report title and description",
    buttonAriaLabel: "Edit bug report",
  },
  parameters: {
    docs: {
      description: {
        story:
          "When only one item type is provided, the dropdown is not rendered, and the single item type is displayed as a static badge.",
      },
    },
  },
};
