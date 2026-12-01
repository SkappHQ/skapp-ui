import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import SelectedFiltersDisplay from "./SelectedFiltersDisplay";

const meta: Meta<typeof SelectedFiltersDisplay> = {
  title: "Components/Molecules/SelectedFiltersDisplay",
  component: SelectedFiltersDisplay,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A component that displays selected filters organized by sections. Shows filter items as chips with support for custom header text and empty state messaging. Useful for displaying active filters in search/filter interfaces.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    filterSections: {
      control: { type: "object" },
      description: "Array of filter sections, each with a title and items",
    },
    headerText: {
      control: { type: "text" },
      description: "Custom header text (defaults to showing filter count)",
    },
    noFiltersText: {
      control: { type: "text" },
      description: "Text to display when no filters are selected",
    },
  },
};

export default meta;
type Story = StoryObj<typeof SelectedFiltersDisplay>;

export const WithFilters: Story = {
  args: {
    filterSections: [
      {
        title: "Status",
        items: ["Active", "Pending", "Completed"],
      },
      {
        title: "Priority",
        items: ["High", "Medium"],
      },
      {
        title: "Assignee",
        items: ["John Doe", "Jane Smith", "Bob Wilson"],
      },
    ],
  },
};

export const SingleSection: Story = {
  args: {
    filterSections: [
      {
        title: "Categories",
        items: ["Development", "Design", "Marketing", "Sales"],
      },
    ],
    headerText: "Selected Categories",
  },
};

export const EmptyFilters: Story = {
  args: {
    filterSections: [
      {
        title: "Status",
        items: [],
      },
      {
        title: "Priority",
        items: [],
      },
    ],
    noFiltersText: "No filters applied",
  },
};

export const ManyFilters: Story = {
  args: {
    filterSections: [
      {
        title: "Technologies",
        items: [
          "React",
          "TypeScript",
          "Node.js",
          "MongoDB",
          "PostgreSQL",
          "Docker",
        ],
      },
      {
        title: "Skills",
        items: [
          "Frontend Development",
          "Backend Development",
          "DevOps",
          "UI/UX Design",
        ],
      },
      {
        title: "Experience Level",
        items: ["Junior", "Mid-Level", "Senior"],
      },
      {
        title: "Location",
        items: ["Remote", "New York", "San Francisco", "London"],
      },
    ],
  },
};
