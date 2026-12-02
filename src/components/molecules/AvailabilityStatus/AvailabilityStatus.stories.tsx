import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import AvailabilityStatus, { AvailabilityState } from "./AvailabilityStatus";

const meta: Meta<typeof AvailabilityStatus> = {
  title: "Components/Molecules/AvailabilityStatus",
  component: AvailabilityStatus,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Live status for a value checked against the server, with suggestion chips when it is unavailable. Pass a `min-h-*` class through `className` so content below never shifts.",
      },
    },
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-[25rem]">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    state: {
      control: "select",
      options: Object.values(AvailabilityState),
    },
    message: { control: "text" },
    suggestionsLabel: { control: "text" },
    className: { control: "text" },
  },
  args: {
    className: "min-h-12",
    suggestionsLabel: "Suggested domains",
    onSelectSuggestion: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof AvailabilityStatus>;

export const Checking: Story = {
  args: {
    state: AvailabilityState.CHECKING,
    message: "Checking availability…",
  },
};

export const Available: Story = {
  args: {
    state: AvailabilityState.AVAILABLE,
    message: "acme.skapp.com is available",
  },
};

export const Unavailable: Story = {
  args: {
    state: AvailabilityState.UNAVAILABLE,
    message: "That domain is already taken. Try another.",
    suggestions: ["acme-team", "acme-app"],
  },
};

export const ErrorState: Story = {
  args: {
    state: AvailabilityState.ERROR,
    message: "We couldn’t check availability. Try again.",
  },
};
