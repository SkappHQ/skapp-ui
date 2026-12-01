import React from "react";
import { Meta, StoryFn } from "@storybook/react";
import StatusComponent, { StatusComponentProps } from "./StatusComponent";

export default {
  title: "Components/Atoms/StatusComponent",
  component: StatusComponent,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A simple reusable StatusComponent with customizable colors and icon for displaying status indicators.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    text: {
      control: "text",
      description: "The status text to display",
      defaultValue: "In Progress",
    },
    iconColor: {
      control: "text",
      description: "Icon color class for the status indicator",
      defaultValue: "bg-gray-400",
    },
    backgroundColor: {
      control: "text",
      description: "Background color class",
      defaultValue: "bg-gray-100",
    },
    textColor: {
      control: "text",
      description: "Text color class",
      defaultValue: "text-gray-700",
    },
    className: {
      control: "text",
      description: "Additional CSS classes for custom styling",
    },
  },
} as Meta<StatusComponentProps>;

const Template: StoryFn<StatusComponentProps> = (args) => (
  <StatusComponent {...args} />
);

export const Default = Template.bind({});
Default.args = {
  id: "default-status",
  tabIndex: 0,
  text: "In Progress",
  iconColor: "#9ca3af",
  backgroundColor: "bg-gray-100",
  textColor: "text-gray-700",
};

export const InProgress = Template.bind({});
InProgress.args = {
  text: "In Progress",
  iconColor: "#3b82f6",
  backgroundColor: "bg-blue-50",
  textColor: "text-blue-700",
};

export const Completed = Template.bind({});
Completed.args = {
  text: "Completed",
  iconColor: "#10b981",
  backgroundColor: "bg-green-50",
  textColor: "text-green-700",
};

export const Pending = Template.bind({});
Pending.args = {
  text: "Pending",
  iconColor: "#f59e0b",
  backgroundColor: "bg-yellow-50",
  textColor: "text-yellow-700",
};

export const Blocked = Template.bind({});
Blocked.args = {
  text: "Blocked",
  iconColor: "#ef4444",
  backgroundColor: "bg-red-50",
  textColor: "text-red-700",
};

export const OnHold = Template.bind({});
OnHold.args = {
  text: "On Hold",
  iconColor: "#f97316",
  backgroundColor: "bg-orange-50",
  textColor: "text-orange-700",
};

export const Review = Template.bind({});
Review.args = {
  text: "Under Review",
  iconColor: "#a855f7",
  backgroundColor: "bg-purple-50",
  textColor: "text-purple-700",
};

export const Draft = Template.bind({});
Draft.args = {
  text: "Draft",
  iconColor: "#64748b",
  backgroundColor: "bg-slate-50",
  textColor: "text-slate-700",
};

export const Approved = Template.bind({});
Approved.args = {
  text: "Approved",
  iconColor: "#10b981",
  backgroundColor: "bg-emerald-50",
  textColor: "text-emerald-700",
};

export const Rejected = Template.bind({});
Rejected.args = {
  text: "Rejected",
  iconColor: "#f43f5e",
  backgroundColor: "bg-rose-50",
  textColor: "text-rose-700",
};

export const UsingStatusComponent: StoryFn<StatusComponentProps> = () => (
  <div className="relative h-80 w-60 overflow-hidden rounded-[5px] border border-gray-300 p-4">
    <StatusComponent
      className="absolute top-[20px] left-[20px]"
      text="In Progress"
      iconColor="#3b82f6"
      backgroundColor="bg-blue-50"
      textColor="text-blue-700"
    />
    <StatusComponent
      className="absolute top-[20px] left-[140px]"
      text="Completed"
      iconColor="#10b981"
      backgroundColor="bg-green-50"
      textColor="text-green-700"
    />
    <StatusComponent
      className="absolute top-[66px] left-[140px]"
      text="Pending"
      iconColor="#f59e0b"
      backgroundColor="bg-yellow-50"
      textColor="text-yellow-700"
    />
    <StatusComponent
      className="absolute top-[112px] left-[140px]"
      text="Blocked"
      iconColor="#ef4444"
      backgroundColor="bg-red-50"
      textColor="text-red-700"
    />
    <StatusComponent
      className="absolute top-[158px] left-[140px]"
      text="On Hold"
      iconColor="#f97316"
      backgroundColor="bg-orange-50"
      textColor="text-orange-700"
    />
    <StatusComponent
      className="absolute top-[66px] left-[20px]"
      text="Review"
      iconColor="#a855f7"
      backgroundColor="bg-purple-50"
      textColor="text-purple-700"
    />
    <StatusComponent
      className="absolute top-[112px] left-[20px]"
      text="Draft"
      iconColor="#64748b"
      backgroundColor="bg-slate-50"
      textColor="text-slate-700"
    />
    <StatusComponent
      className="absolute top-[158px] left-[20px]"
      text="Approved"
      iconColor="#10b981"
      backgroundColor="bg-emerald-50"
      textColor="text-emerald-700"
    />
    <StatusComponent
      className="absolute top-[204px] left-[20px]"
      text="Rejected"
      iconColor="#f43f5e"
      backgroundColor="bg-rose-50"
      textColor="text-rose-700"
    />
  </div>
);

UsingStatusComponent.parameters = {
  docs: {
    description: {
      story:
        "Shows various StatusComponent instances arranged in a layout, demonstrating different status types with consistent styling patterns.",
    },
  },
};

export const AccessibilityExample: StoryFn<StatusComponentProps> = () => (
  <div className="flex flex-col gap-4 p-6">
    <h2 className="mb-4 text-lg font-semibold text-gray-800">
      StatusComponent Accessibility Features
    </h2>

    {/* Screen Reader Optimized */}
    <div className="space-y-3">
      <h3 className="text-md font-medium text-gray-700">
        Screen Reader Optimized
      </h3>
      <StatusComponent
        text="Task Complete"
        iconColor="#10b981"
        backgroundColor="bg-green-50"
        textColor="text-green-700"
        aria-label="Project status: Task Complete, marked as finished"
        role="status"
        aria-live="polite"
      />
      <StatusComponent
        text="Critical Error"
        iconColor="#ef4444"
        backgroundColor="bg-red-50"
        textColor="text-red-700"
        aria-label="System status: Critical Error, requires immediate attention"
        role="alert"
        aria-live="assertive"
      />
    </div>

    {/* Keyboard Navigation */}
    <div className="space-y-3">
      <h3 className="text-md font-medium text-gray-700">Keyboard Navigation</h3>
      <StatusComponent
        text="Interactive Status"
        iconColor="#3b82f6"
        backgroundColor="bg-blue-50"
        textColor="text-blue-700"
        tabIndex={0}
        role="button"
        aria-label="Status filter: Interactive Status, press enter to toggle"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            alert("Status clicked via keyboard!");
          }
        }}
        onClick={() => alert("Status clicked!")}
      />
    </div>

    {/* Long Text Truncation */}
    <div className="space-y-3">
      <h3 className="text-md font-medium text-gray-700">Text Truncation</h3>
      <div className="max-w-[200px]">
        <StatusComponent
          text="This is a very long status text that should truncate properly when it exceeds the available space"
          iconColor="#a855f7"
          backgroundColor="bg-purple-50"
          textColor="text-purple-700"
          title="This is a very long status text that should truncate properly when it exceeds the available space"
          aria-label="Status with long text that truncates: This is a very long status text that should truncate properly when it exceeds the available space"
        />
      </div>
    </div>
  </div>
);

AccessibilityExample.parameters = {
  docs: {
    description: {
      story:
        "Demonstrates essential accessibility features including screen reader support with proper ARIA attributes, keyboard navigation for interactive elements, and text truncation handling for long content.",
    },
  },
};
