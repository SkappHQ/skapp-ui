import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import AuthLayout from "./AuthLayout";
import ButtonV2 from "../../atoms/ButtonV2/Button";
import ActionPrompt from "../../atoms/ActionPrompt/ActionPrompt";
import InputField from "../../molecules/InputField/InputField";

const meta: Meta<typeof AuthLayout> = {
  title: "Components/Templates/AuthLayout",
  component: AuthLayout,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Full-viewport layout for sign-in and sign-up. The logo and a 25rem card are centred and the footer is pinned, so the form fits above the fold on desktop.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    heading: { control: "text" },
    subheading: { control: "text" },
    isSpacious: { control: "boolean" },
    isLoading: { control: "boolean" },
    loadingLabel: { control: "text" },
    newTabLabel: { control: "text" },
    onSubmit: { action: "submitted" },
  },
  args: {
    newTabLabel: "(opens in a new tab)",
    logo: <span className="h2 text-black">skapp</span>,
    footerLinks: [
      { id: "terms", label: "Terms & Conditions", href: "#" },
      { id: "privacy", label: "Privacy Policy", href: "#" },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof AuthLayout>;

export const Workspace: Story = {
  args: {
    heading: "Sign in to Skapp",
    subheading: "Enter your company’s Skapp workspace to continue.",
    isSpacious: true,
    onSubmit: fn(),
    children: (
      <>
        <InputField
          label="Workspace"
          placeholder="your-company"
          suffix=".skapp.com"
          required
          fullWidth
        />
        <ButtonV2 type="submit" size="lg" isFullWidth>
          Continue
        </ButtonV2>
        <ActionPrompt
          prompt="Don’t have an account?"
          actionLabel="Sign up"
          href="#"
          className="pt-2"
        />
      </>
    ),
  },
};

export const Loading: Story = {
  args: { heading: "Sign in", isLoading: true, loadingLabel: "Loading" },
};
