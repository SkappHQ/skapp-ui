import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import Card from "./Card";

const meta: Meta<typeof Card> = {
  title: "Components/Atoms/Card",
  component: Card,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A card component that provides a container with optional selection styling",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isSelected: {
      control: "boolean",
      description: "Whether the card is in a selected state",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
    children: {
      control: false,
      description: "Card content",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: <div className="p-4">Card Content</div>,
    isSelected: false,
  },
};

export const Selected: Story = {
  args: {
    children: <div className="p-4">Selected Card Content</div>,
    isSelected: true,
  },
};

export const WithCustomClass: Story = {
  args: {
    children: <div className="p-4">Custom Card Content</div>,
    isSelected: false,
    className: "shadow-lg",
  },
};
