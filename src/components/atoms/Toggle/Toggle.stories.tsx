import React, { useState } from "react";
import Toggle, { ToggleProps } from "./Toggle";
import type { Meta, StoryObj } from "@storybook/react";

const meta: Meta<ToggleProps> = {
  title: "Components/Atoms/Toggle",
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A toggle switch component for binary on/off states. Useful for settings and preferences.",
      },
    },
  },
  component: Toggle,
  tags: ["autodocs"],
};
export default meta;

type Story = StoryObj<ToggleProps>;

export const Default: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(args.checked ?? false);
    return <Toggle {...args} checked={checked} onChange={setChecked} />;
  },
  args: {
    checked: false,
  },
};

export const Disabled: Story = {
  args: {
    checked: false,
    disabled: true,
  },
};
