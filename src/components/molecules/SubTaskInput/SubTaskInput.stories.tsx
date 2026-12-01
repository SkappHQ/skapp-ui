import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import SubTaskInput from "./SubTaskInput";
import { SubTaskIssueIcon } from "../../../icons";
import { Dropdown } from "../Dropdown";

const meta: Meta<typeof SubTaskInput> = {
  title: "Components/Molecules/SubTaskInput",
  component: SubTaskInput,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "SubTaskInput component for creating and editing subtasks. Provides input field with validation and save/cancel actions.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    icon: {
      control: false,
      description: "Icon component to display",
    },
    prefixNode: {
      control: false,
      description: "React node to display before the input field",
    },
    onSave: {
      action: "saved",
      description: "Callback when subtask is saved",
    },
    onCancel: {
      action: "cancelled",
      description: "Callback when editing is cancelled",
    },
    onValueChange: {
      action: "valueChanged",
      description: "Callback fired on every input value change",
    },
    ariaLabels: {
      control: { type: "object" },
      description: "Accessibility labels for different parts of the component",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text for the input field",
    },
    maxLength: {
      control: { type: "number" },
      description: "Maximum length of the input text",
    },
    required: {
      control: { type: "boolean" },
      description: "Whether the input field is required",
    },
    errorMessage: {
      control: { type: "text" },
      description:
        "Error message displayed below the input field using the standard InputField error state",
    },
    hasError: {
      control: { type: "boolean" },
      description:
        "Whether the input field or prefixNode is showing an error, so the row top-aligns instead of centering against a taller sibling",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: <SubTaskIssueIcon />,
    onSave: (title: string) => {
      alert(`Entered Task: ${title}`);
    },
    onCancel: () => {
      alert("Editing cancelled");
    },
    ariaLabels: {
      group: "Subtask Input",
      saveButton: "Save subtask",
      cancelButton: "Cancel subtask creation",
    },
    placeholder: "Enter subtask title",
    maxLength: 255,
    required: true,
  },
};

export const WithPrefixDropdown: Story = {
  args: {
    icon: <SubTaskIssueIcon />,
    prefixNode: (
      <Dropdown
        options={[
          { id: "1", label: "Todo", value: "todo" },
          { id: "2", label: "In Progress", value: "in-progress" },
          { id: "3", label: "Done", value: "done" },
        ]}
        value="todo"
        placeholder="Select status"
        onChange={(value, option) => {
          console.log(`Selected: ${option.label} (${value})`);
        }}
        variant="secondary"
        className="w-24"
      />
    ),
    onSave: (title: string) => {
      alert(`Entered Task: ${title}`);
    },
    onCancel: () => {
      alert("Editing cancelled");
    },
    ariaLabels: {
      group: "Subtask Input with Dropdown",
      saveButton: "Save subtask",
      cancelButton: "Cancel subtask creation",
    },
    placeholder: "Enter subtask title",
    maxLength: 255,
    required: true,
  },
};

export const WithError: Story = {
  args: {
    icon: <SubTaskIssueIcon />,
    onSave: (title: string) => {
      alert(`Entered Task: ${title}`);
    },
    onCancel: () => {
      alert("Editing cancelled");
    },
    ariaLabels: {
      group: "Subtask Input with Error",
      saveButton: "Save subtask",
      cancelButton: "Cancel subtask creation",
    },
    placeholder: "Enter subtask title",
    maxLength: 255,
    required: true,
    errorMessage: "Title contains invalid characters",
  },
};

export const WithPrefixText: Story = {
  args: {
    icon: <SubTaskIssueIcon />,
    prefixNode: (
      <span className="px-2 text-sm font-medium text-gray-600">SK-123</span>
    ),
    onSave: (title: string) => {
      alert(`Entered Task: ${title}`);
    },
    onCancel: () => {
      alert("Editing cancelled");
    },
    ariaLabels: {
      group: "Subtask Input with Text Prefix",
      saveButton: "Save subtask",
      cancelButton: "Cancel subtask creation",
    },
    placeholder: "Enter subtask title",
    maxLength: 255,
    required: true,
  },
};
