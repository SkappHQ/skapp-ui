import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import PasswordInputField from "./PasswordInputField";

const meta: Meta<typeof PasswordInputField> = {
  title: "Components/Molecules/PasswordInputField",
  component: PasswordInputField,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "InputField for passwords: masked by default with a show/hide toggle. Accepts every InputField prop except `type`, `rightIcon` and `suffix`.",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PasswordInputField>;

const Controlled = (args: React.ComponentProps<typeof PasswordInputField>) => {
  const [value, setValue] = useState("");
  return (
    <div className="w-96">
      <PasswordInputField
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    id: "password",
    label: "Password",
    placeholder: "Enter your password",
    required: true,
    fullWidth: true,
    showPasswordLabel: "Show password",
    hidePasswordLabel: "Hide password",
  },
};

export const WithError: Story = {
  render: (args) => <Controlled {...args} />,
  args: {
    ...Default.args,
    state: "error",
    errorMessage: "This field is required",
  },
};
