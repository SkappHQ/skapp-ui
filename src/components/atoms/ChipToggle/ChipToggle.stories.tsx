import type { Meta, StoryObj } from "@storybook/react";
import { ChipToggle } from "./ChipToggle";
import React, { useState } from "react";

const meta: Meta<typeof ChipToggle> = {
  title: "Components/Atoms/ChipToggle",
  component: ChipToggle,
  tags: ["autodocs"],
  argTypes: {
    selectedId: {
      control: { type: "select" },
      options: ["monthly", "yearly"],
    },
    disabled: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof ChipToggle>;

const ChipToggleWithState = (args: any) => {
  const [selectedId, setSelectedId] = useState(args.selectedId);

  return (
    <ChipToggle {...args} selectedId={selectedId} onChange={setSelectedId} />
  );
};

export const Default: Story = {
  render: (args) => <ChipToggleWithState {...args} />,
  args: {
    leftOption: {
      id: "monthly",
      label: "Monthly",
    },
    rightOption: {
      id: "yearly",
      label: "Yearly",
    },
    selectedId: "monthly",
    ariaLabel: "Select billing frequency",
  },
};

export const WithBadge: Story = {
  render: (args) => <ChipToggleWithState {...args} />,
  args: {
    leftOption: {
      id: "monthly",
      label: "Monthly",
    },
    rightOption: {
      id: "yearly",
      label: "Yearly",
      badge: {
        text: "Save 30%",
        backgroundColor: "bg-label-bg-purple",
        textColor: "text-label-text-purple",
      },
    },
    selectedId: "monthly",
    ariaLabel: "Select billing frequency",
  },
};

export const YearlySelected: Story = {
  render: (args) => <ChipToggleWithState {...args} />,
  args: {
    leftOption: {
      id: "monthly",
      label: "Monthly",
    },
    rightOption: {
      id: "yearly",
      label: "Yearly",
      badge: {
        text: "Save 30%",
        backgroundColor: "bg-label-bg-purple",
        textColor: "text-label-text-purple",
      },
    },
    selectedId: "yearly",
    ariaLabel: "Select billing frequency",
  },
};

export const Disabled: Story = {
  render: (args) => <ChipToggleWithState {...args} />,
  args: {
    leftOption: {
      id: "monthly",
      label: "Monthly",
    },
    rightOption: {
      id: "yearly",
      label: "Yearly",
      badge: {
        text: "Save 30%",
        backgroundColor: "bg-label-bg-purple",
        textColor: "text-label-text-purple",
      },
    },
    selectedId: "monthly",
    disabled: true,
    ariaLabel: "Select billing frequency",
  },
};

export const CustomLabels: Story = {
  render: (args) => <ChipToggleWithState {...args} />,
  args: {
    leftOption: {
      id: "list",
      label: "List View",
    },
    rightOption: {
      id: "grid",
      label: "Grid View",
      badge: {
        text: "New",
        backgroundColor: "bg-label-bg-green",
        textColor: "text-label-text-green",
      },
    },
    selectedId: "list",
    ariaLabel: "Select view type",
  },
};
