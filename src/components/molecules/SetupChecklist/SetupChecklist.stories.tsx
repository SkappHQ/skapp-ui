import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import SetupChecklist from "./SetupChecklist";
import type { SetupStep } from "./SetupChecklist";

const meta: Meta<typeof SetupChecklist> = {
  title: "Components/Molecules/SetupChecklist",
  component: SetupChecklist,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "SetupChecklist displays an onboarding or setup flow as a vertical list of steps. Each step shows a status indicator (completed, active, or pending), a title, a description, and a navigation chevron.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    steps: {
      control: { type: "object" },
      description:
        "Array of setup steps, each with an id, title, description, status, and optional onClick handler",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes for the container",
    },
    onFocusedStepChange: {
      action: "focused step changed",
      description:
        "Called whenever a step receives focus, exposing the focused step to parent components",
      table: {
        category: "Events",
      },
    },
  },
} satisfies Meta<typeof SetupChecklist>;

export default meta;
type Story = StoryObj<typeof meta>;

type SetupChecklistStoryArgs = React.ComponentProps<typeof SetupChecklist>;

const defaultSteps = [
  {
    id: "invite-employees",
    title: "Invite Employees",
    description: "Quickly add your employees and get them onboard.",
    status: "completed" as const,
    onClick: () => alert("Invite Employees clicked"),
  },
  {
    id: "define-teams",
    title: "Define Teams",
    description: "Organize employees into structured teams.",
    status: "completed" as const,
    onClick: () => alert("Define Teams clicked"),
  },
  {
    id: "define-job-families",
    title: "Define Job Families",
    description: "Define job titles and group them into job families.",
    status: "active" as const,
    onClick: () => alert("Define Job Families clicked"),
  },
  {
    id: "set-up-holidays",
    title: "Set Up Holidays",
    description: "Set up company-wide holidays to align with your policies.",
    status: "pending" as const,
    onClick: () => alert("Set Up Holidays clicked"),
  },
  {
    id: "set-up-leave-types",
    title: "Set Up Leave Types",
    description: "Set up leave policies to match your organization's needs.",
    status: "pending" as const,
    onClick: () => alert("Set Up Leave Types clicked"),
  },
];

export const Default: Story = {
  args: {
    steps: defaultSteps,
  },
};

export const AllCompleted: Story = {
  args: {
    steps: defaultSteps.map((step) => ({
      ...step,
      status: "completed" as const,
    })),
  },
};

export const AllPending: Story = {
  args: {
    steps: defaultSteps.map((step) => ({
      ...step,
      status: "pending" as const,
    })),
  },
};

export const SingleActiveStep: Story = {
  args: {
    steps: [
      {
        id: "step-1",
        title: "Getting Started",
        description: "Complete your initial setup to get started.",
        status: "active" as const,
        onClick: () => alert("Step clicked"),
      },
    ],
  },
};

const FocusedStepChangePreview: React.FC<{ args: SetupChecklistStoryArgs }> = ({
  args,
}) => {
  const [focusedStep, setFocusedStep] = React.useState<SetupStep | null>(null);

  return (
    <div className="flex max-w-[600px] flex-col gap-4">
      <SetupChecklist
        {...args}
        onFocusedStepChange={(step) => {
          setFocusedStep(step);
          args.onFocusedStepChange?.(step);
        }}
      />

      <div className="body3 text-secondary-text border-secondary-accent bg-secondary-background rounded-md border px-4 py-3">
        Focused step:{" "}
        {focusedStep ? `${focusedStep.id} - ${focusedStep.title}` : "None"}
      </div>
    </div>
  );
};

export const FocusedStepChange: Story = {
  args: {
    steps: defaultSteps,
  },
  render: (args) => <FocusedStepChangePreview args={args} />,
};
