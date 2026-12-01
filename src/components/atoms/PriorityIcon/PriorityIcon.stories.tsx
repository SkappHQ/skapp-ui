import React from "react";
import LowPriorityIcon from "../../../icons/LowPriorityIcon";
import MediumPriorityIcon from "../../../icons/MediumPriorityIcon";
import HighPriorityIcon from "../../../icons/HighPriorityIcon";
import type { Meta, StoryObj } from "@storybook/react";
import PriorityIcon from "./PriorityIcon";
import type { PriorityIconProps } from "./PriorityIcon";

const meta: Meta<PriorityIconProps> = {
  title: "Components/Atoms/PriorityIcon",
  component: PriorityIcon,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    icon: {
      control: false,
      description: "The icon element to display inside the priority container",
    },
    bgColor: {
      control: 'text',
      description: 'Tailwind class for background color (e.g., bg-[#D8F999])',
    },
  },
};

export default meta;

type Story = StoryObj<PriorityIconProps>;

const bgColors = {
  low: "bg-[#D8F999]",
  medium: "bg-[#FFF3C1]",
  high: "bg-[#FFD6D9]",
};

export const Low: Story = {
  args: {
    icon: <LowPriorityIcon />,
    bgColor: bgColors.low,
  },
};

export const Medium: Story = {
  args: {
    icon: <MediumPriorityIcon />,
    bgColor: bgColors.medium,
  },
};

export const High: Story = {
  args: {
    icon: <HighPriorityIcon />,
    bgColor: bgColors.high,
  },
};

