import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import ActionPrompt from "./ActionPrompt";

const meta: Meta<typeof ActionPrompt> = {
  title: "Components/Atoms/ActionPrompt",
  component: ActionPrompt,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A short line of text followed by a link, as used under auth forms. Pass `onActionClick` for client-side routing.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    prompt: { control: "text" },
    actionLabel: { control: "text" },
    href: { control: "text" },
    target: { control: "select", options: ["_self", "_blank"] },
  },
  args: { onActionClick: fn() },
};

export default meta;
type Story = StoryObj<typeof ActionPrompt>;

export const Default: Story = {
  args: {
    prompt: "Don’t have an account?",
    actionLabel: "Sign up",
    href: "#",
  },
};

export const WithoutHref: Story = {
  args: {
    prompt: "Didn’t get the code?",
    actionLabel: "Resend",
  },
};
