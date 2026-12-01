import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import SwimLaneHeader from "./SwimLaneHeader";
import type { SwimLaneHeaderProps } from "./SwimLaneHeader";

const meta: Meta<SwimLaneHeaderProps> = {
  title: "Components/Molecules/SwimLaneHeader",
  component: SwimLaneHeader,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "The title of the swim lane",
    },
    color: {
      control: { type: "select" },
      options: ["blue", "green", "red", "yellow", "purple"],
      description: "Color identifier for the swim lane",
    },
    taskCount: {
      control: { type: "number" },
      description: "Number of tasks to display in the count badge",
    },
    ariaLabelTaskCount: {
      control: { type: "text" },
      description: "Accessibility label for the task count",
    },
  },
};

export default meta;
type Story = StoryObj<SwimLaneHeaderProps>;

const defaultColorClasses = {
  blue: "bg-blue-500",
  green: "bg-green-500",
  red: "bg-red-500",
  yellow: "bg-yellow-500",
  purple: "bg-purple-500",
};

export const Default: Story = {
  args: {
    title: "To Do",
    color: "blue",
    colorClasses: defaultColorClasses,
    taskCount: 5,
    ariaLabelTaskCount: "5 tasks in To Do column",
  },
};

export const InProgress: Story = {
  args: {
    title: "In Progress",
    color: "yellow",
    colorClasses: defaultColorClasses,
    taskCount: 3,
    ariaLabelTaskCount: "3 tasks in In Progress column",
  },
};

export const Done: Story = {
  args: {
    title: "Done",
    color: "green",
    colorClasses: defaultColorClasses,
    taskCount: 12,
    ariaLabelTaskCount: "12 tasks in Done column",
  },
};

export const EmptyColumn: Story = {
  args: {
    title: "Backlog",
    color: "purple",
    colorClasses: defaultColorClasses,
    taskCount: 0,
    ariaLabelTaskCount: "0 tasks in Backlog column",
  },
};

export const LongTitle: Story = {
  args: {
    title: "Ready for Testing and Review",
    color: "red",
    colorClasses: defaultColorClasses,
    taskCount: 7,
    ariaLabelTaskCount: "7 tasks in Ready for Testing and Review column",
  },
};

export const HighTaskCount: Story = {
  args: {
    title: "Sprint Backlog",
    color: "blue",
    colorClasses: defaultColorClasses,
    taskCount: 99,
    ariaLabelTaskCount: "99 tasks in Sprint Backlog column",
  },
};

export const WithFixedWidthContainer: Story = {
  args: {
    title: "In Progress",
    color: "green",
    colorClasses: defaultColorClasses,
    taskCount: 12,
    ariaLabelTaskCount: "12 tasks in progress",
  },
  render: (args) => (
    <div style={{ width: 500 }}>
      <SwimLaneHeader {...args} />
    </div>
  ),
};
