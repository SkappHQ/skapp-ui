import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import PasswordStrengthChecklist from "./PasswordStrengthChecklist";

const meta: Meta<typeof PasswordStrengthChecklist> = {
  title: "Components/Molecules/PasswordStrengthChecklist",
  component: PasswordStrengthChecklist,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Live strength meter with a two-column rule checklist. The consumer works out which rules are met and the strength level; this component only displays them.",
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
};

export default meta;
type Story = StoryObj<typeof PasswordStrengthChecklist>;

const RULE_LABELS = [
  "8 characters or above",
  "Lower case character",
  "Upper case character",
  "Numeric character",
  "Special character (@,$,%,etc)",
];

const buildRules = (met: boolean[]) =>
  RULE_LABELS.map((label, index) => ({
    id: `rule-${index + 1}`,
    label,
    isMet: met[index],
    isFullWidth: index === RULE_LABELS.length - 1,
  }));

export const Empty: Story = {
  args: {
    strength: "none",
    strengthLabel: "",
    rules: buildRules([false, false, false, false, false]),
  },
};

export const Fair: Story = {
  args: {
    strength: "fair",
    strengthLabel: "Fair",
    rules: buildRules([false, true, true, true, false]),
  },
};

export const Strong: Story = {
  args: {
    strength: "strong",
    strengthLabel: "Strong",
    rules: buildRules([true, true, true, true, true]),
  },
};
