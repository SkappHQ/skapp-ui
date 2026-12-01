import type { Meta, StoryObj } from "@storybook/react";
import AddTile from "./AddTile";
import React from "react";
import { fn } from "storybook/test";

const meta: Meta<typeof AddTile> = {
  title: "Components/Atoms/AddTile",
  component: AddTile,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A specialized button component for adding new items. Features a dashed border with a plus icon, hover and focus states, and error state styling. Perfect for adding new projects, items, or any 'create new' actions.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    id: {
      control: { type: "text" },
      description: "Unique identifier for the button element",
    },
    error: {
      control: { type: "boolean" },
      description: "Whether the tile is in error state (red styling)",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes to apply to the button",
    },
    onClick: {
      action: "clicked",
      description: "Function called when the tile is clicked",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the button is disabled",
    },
    title: {
      control: { type: "text" },
      description: "Tooltip text displayed on hover",
    },
    "aria-label": {
      control: { type: "text" },
      description: "ARIA label for accessibility",
    },
  },
  args: {
    onClick: () => alert("AddTile clicked!"),
    id: "add-tile-1",
    error: false,
    disabled: false,
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// DEFAULT STATE
export const Default: Story = {
  args: {
    id: "add-tile-default",
    onClick: () => alert("Default AddTile clicked!"),
  },
};

// ERROR STATE
export const ErrorState: Story = {
  args: {
    id: "add-tile-error",
    error: true,
    onClick: () => alert("Error state AddTile clicked!"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows the AddTile in error state with red border and text color.",
      },
    },
  },
};

// WITH CUSTOM STYLING
export const CustomStyling: Story = {
  args: {
    id: "add-tile-custom",
    className: "shadow-lg transform hover:scale-105",
    onClick: () => alert("Custom styled AddTile clicked!"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates how to add custom styling with the className prop.",
      },
    },
  },
};

// WITH ACCESSIBILITY
export const WithAccessibility: Story = {
  args: {
    id: "add-tile-accessible",
    "aria-label": "Add new project",
    title: "Click to add a new project",
    onClick: () => alert("Accessible AddTile clicked!"),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows proper accessibility implementation with ARIA labels and title attributes.",
      },
    },
  },
};
