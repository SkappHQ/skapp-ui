import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import SelectableListItem from "./SelectableListItem";

const meta: Meta<typeof SelectableListItem> = {
  title: "Components/Atoms/SelectableListItem",
  component: SelectableListItem,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A single selectable list item rendered as a button. Displays selected and unselected states with keyboard navigation support.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Text displayed inside the item",
    },
    isSelected: {
      control: { type: "boolean" },
      description: "Whether the item is currently selected",
    },
    onClick: {
      action: "clicked",
      description: "Callback when the item is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof SelectableListItem>;

export const Default: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: "300px" }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Option 1",
    isSelected: false,
  },
};
