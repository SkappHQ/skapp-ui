import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "storybook/test";
import Legend from "./Legend";

const meta: Meta<typeof Legend> = {
  title: "Components/Atoms/Legend",
  component: Legend,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
# Legend Component

A legend item component designed as a rectangle container with a colored bullet, text label, and optional value display.

## Features

🎨 **Colored Bullet**: Circular indicator with customizable Tailwind colors  
📝 **Text Label**: Clean typography for the legend text  
🔢 **Optional Value**: Display numbers or text values at the end  
📦 **Rectangle Design**: Container with padding and rounded corners  

## Usage

\`\`\`tsx
import { Legend } from '@skapp/skapp-ui';

// Basic legend
<Legend color="bg-blue-500" label="Frontend" />

// Legend with value
<Legend color="bg-green-500" label="Completed" value={45} />

// Legend with percentage
<Legend color="bg-purple-500" label="In Progress" value="67%" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    color: {
      control: { type: "text" },
      description: "Tailwind background color class for the bullet",
      table: { category: "Styling" },
    },
    label: {
      control: { type: "text" },
      description: "Text label for the legend item",
      table: { category: "Content" },
    },
    value: {
      control: { type: "text" },
      description: "Optional value to display (number or string)",
      table: { category: "Content" },
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes",
      table: { category: "Styling" },
    },
    onClick: {
      action: "clicked",
      description:
        "Click handler; renders the legend item as a native button when provided",
      table: { category: "Events" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Legend>;

// Basic stories
export const Basic: Story = {
  name: "Basic",
  args: {
    color: "bg-blue-500",
    label: "Frontend Development",
  },
};

export const Clickable: Story = {
  name: "Clickable",
  args: {
    color: "bg-blue-500",
    label: "In Progress",
    value: 3,
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const legend = canvas.getByRole("button", { name: /In Progress/i });

    await userEvent.click(legend);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);

    await userEvent.keyboard(" ");
    await expect(args.onClick).toHaveBeenCalledTimes(3);
  },
};

export const WithValue: Story = {
  name: "With Value",
  args: {
    color: "bg-green-500",
    label: "Completed Tasks",
    value: 45,
  },
};

export const WithPercentage: Story = {
  name: "With Percentage",
  args: {
    color: "bg-purple-500",
    label: "Progress",
    value: "67%",
  },
};

export const CustomColors: Story = {
  name: "Custom Colors",
  args: {
    color: "bg-red-500",
    label: "Critical Issues",
    value: 12,
  },
};

// Different color variations
export const ColorVariations: Story = {
  name: "Color Variations",
  render: () => (
    <div className="space-y-2">
      <Legend color="bg-blue-500" label="Frontend" value={30} />
      <Legend color="bg-green-500" label="Backend" value={25} />
      <Legend color="bg-purple-500" label="Testing" value={15} />
      <Legend color="bg-orange-500" label="DevOps" value={10} />
      <Legend color="bg-pink-500" label="Design" value={8} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Multiple legend items with different colors to show variety.",
      },
    },
  },
};

export const LongText: Story = {
  name: "Long Text",
  args: {
    color: "bg-teal-500",
    label: "Very Long Legend Text That Might Wrap",
    value: "Complex Value",
  },
};

export const CustomStyling: Story = {
  name: "Custom Styling",
  args: {
    color: "bg-amber-500",
    label: "Custom Styled",
    value: 999,
    className: "border border-gray-300 shadow-sm",
  },
};
