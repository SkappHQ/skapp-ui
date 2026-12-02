import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fireEvent, fn, within } from "storybook/test";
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
    ariaLabel: "Verification code",
    getBoxAriaLabel: (position: number) => `Character ${position} of 6`,
  },
};

export const FourDigits: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    length: 4,
    onComplete: fn(),
    ariaLabel: "Verification code",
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

export const ReplaceAndAutofill: Story = {
  render: (args) => <Controlled {...args} />,
  args: { ...FourDigits.args, onComplete: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("group", { name: "Verification code" }),
    ).toBeInTheDocument();

    const firstBox = canvas.getByLabelText("Digit 1 of 4");
    fireEvent.change(firstBox, { target: { value: "1" } });
    await expect(firstBox).toHaveValue("1");

    // Caret before the old character: the new one is first.
    fireEvent.change(firstBox, { target: { value: "51" } });
    await expect(firstBox).toHaveValue("5");

    // An autofilled code on a filled first box fills every box.
    fireEvent.change(firstBox, { target: { value: "5678" } });
    await expect(args.onComplete).toHaveBeenCalledWith("5678");
  },
};
