import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import AvailabilityStatus from "./AvailabilityStatus";

const meta: Meta<typeof AvailabilityStatus> = {
  title: "Components/Molecules/AvailabilityStatus",
  component: AvailabilityStatus,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Live status for a value checked against the server, with suggestion chips when it is unavailable. Reserve a fixed height with `reservedHeightClassName` so content below never shifts.",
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
  args: { reservedHeightClassName: "h-12", onSelectSuggestion: fn() },
};

export default meta;
type Story = StoryObj<typeof AvailabilityStatus>;

export const Checking: Story = {
  args: { state: "checking", message: "Checking availability…" },
};

export const Available: Story = {
  args: { state: "available", message: "acme.skapp.com is available" },
};

export const Unavailable: Story = {
  args: {
    state: "unavailable",
    message: "That domain is already taken. Try another.",
    suggestions: ["acme-team", "acme-app"],
  },
};
