import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import OtpInput from "./OtpInput";

const meta: Meta<typeof OtpInput> = {
  title: "Components/Molecules/OtpInput",
  component: OtpInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Verification code boxes. Typing advances, Backspace steps back, paste fills from the focused box, and filling the last box calls `onComplete`.",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof OtpInput>;

const Controlled = (args: React.ComponentProps<typeof OtpInput>) => {
  const [value, setValue] = useState("");
  return (
    <div className="w-[25rem]">
      <OtpInput {...args} value={value} onChange={setValue} />
    </div>
  );
};

export const SixAlphanumeric: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    length: 6,
    allowLetters: true,
    onComplete: fn(),
    getBoxAriaLabel: (position: number) => `Character ${position} of 6`,
  },
};

export const FourDigits: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    length: 4,
    onComplete: fn(),
    getBoxAriaLabel: (position: number) => `Digit ${position} of 4`,
  },
};

export const WithError: Story = {
  render: (args) => <Controlled {...args} />,
  args: { ...SixAlphanumeric.args, hasError: true },
};

export const Disabled: Story = {
  render: (args) => <Controlled {...args} />,
  args: { ...FourDigits.args, disabled: true },
};
