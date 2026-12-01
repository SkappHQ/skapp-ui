import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import RadioButton from "./RadioButton";

const meta: Meta<typeof RadioButton> = {
  title: "Components/Atoms/RadioButton",
  component: RadioButton,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A basic RadioButton component that displays selected or unselected state",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isSelected: {
      control: "boolean",
      description: "Whether the radio button is selected",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
    variant: {
      control: "radio",
      options: ["tick", "dot"],
      description:
        "'tick' shows a green tick when selected (default), 'dot' shows a filled/outlined circle",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isSelected: false,
  },
};

export const Selected: Story = {
  args: {
    isSelected: true,
  },
};

export const DotUnselected: Story = {
  args: {
    isSelected: false,
    variant: "dot",
  },
};

export const DotSelected: Story = {
  args: {
    isSelected: true,
    variant: "dot",
  },
};

const interactiveOptions = [
  { id: "immediate", label: "No, they begin accruing immediately on hire" },
  { id: "waiting-period", label: "Yes, there is a waiting period" },
];

export const Interactive: Story = {
  args: {
    variant: "dot",
  },
  argTypes: {
    isSelected: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Click an option to select it, like a real radio group. Use the variant control to compare the 'tick' and 'dot' styles.",
      },
    },
  },
  render: (args) => {
    const [selectedId, setSelectedId] = React.useState(
      interactiveOptions[0].id,
    );

    return (
      <div className="flex flex-col gap-2">
        {interactiveOptions.map((option) => (
          <div
            key={option.id}
            className="flex cursor-pointer items-center gap-2"
            onClick={() => setSelectedId(option.id)}
          >
            <RadioButton
              variant={args.variant}
              isSelected={selectedId === option.id}
            />
            <span className="text-sm text-black">{option.label}</span>
          </div>
        ))}
      </div>
    );
  },
};
