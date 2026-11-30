import type { Meta, StoryObj } from "@storybook/react";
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
