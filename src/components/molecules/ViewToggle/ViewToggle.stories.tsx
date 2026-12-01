import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import ViewToggle from "./ViewToggle";
import type { ViewToggleOption, ViewToggleProps } from "./ViewToggle";
import { BoardIcon, ListViewIcon, CalendarIcon } from "../../../icons";

const meta: Meta<ViewToggleProps> = {
  title: "Components/Molecules/ViewToggle",
  component: ViewToggle,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          "Icon-based view switcher used in the CRM Deals toolbar.",
          "",
          "**Controlled component** - parent manages `value` state. ViewToggle only fires `onChange`.",
          "",
          "**Extensible** - accepts any number of options via the `options` prop.",
          "Default usage is 2 options (Kanban + List). Add a 3rd by pushing to the array.",
          "",
          "**Keyboard navigation** - Arrow keys move focus between options. Press Space or Enter to activate the focused option.",
          "",
          "**Clicking active option** - does nothing (industry standard, prevents unnecessary re-renders).",
        ].join("\n"),
      },
    },
  },
  tags: ["autodocs"],
  args: {
    onChange: fn(),
  },
  argTypes: {
    activeView: {
      control: { type: "select" },
      options: ["kanban", "list"],
      description:
        "The currently active view value - must match one of the option values",
    },
    ariaLabel: {
      control: "text",
      description: "Screen-reader label for the toggle group as a whole",
      table: { defaultValue: { summary: '"View options"' } },
    },
    className: {
      control: "text",
      description:
        "Extra Tailwind classes on the root container. Margins/positioning only.",
    },
    onChange: {
      description:
        "Fired when user selects a different view. NOT fired when clicking the active option.",
      action: "changed",
    },
    options: {
      description:
        "Array of view options. Each needs value, icon, and ariaLabel.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const TWO_OPTIONS: [ViewToggleOption, ViewToggleOption] = [
  {
    value: "kanban",
    icon: <BoardIcon />,
    ariaLabel: "Switch to Kanban view",
  },
  {
    value: "list",
    icon: <ListViewIcon />,
    ariaLabel: "Switch to List view",
  },
];

const THREE_OPTIONS: [ViewToggleOption, ViewToggleOption, ViewToggleOption] = [
  {
    value: "kanban",
    icon: <BoardIcon />,
    ariaLabel: "Switch to Kanban view",
  },
  {
    value: "list",
    icon: <ListViewIcon />,
    ariaLabel: "Switch to List view",
  },
  {
    value: "calendar",
    icon: <CalendarIcon width={20} height={20} />,
    ariaLabel: "Switch to Calendar view",
  },
];

export const Interactive: Story = {
  args: {
    activeView: "kanban",
    ariaLabel: "Switch deal view",
  },
  render: (args) => {
    const [activeView, setActiveView] = useState(args.activeView);

    return (
      <div className="flex flex-col items-center gap-4">
        <ViewToggle
          options={TWO_OPTIONS}
          activeView={activeView}
          ariaLabel={args.ariaLabel}
          className={args.className}
          onChange={(newView) => {
            setActiveView(newView);
            args.onChange(newView);
          }}
        />
        <p className="body2 text-secondary-text">
          Active view:{" "}
          <span className="text-primary-text font-medium capitalize">
            {TWO_OPTIONS.some((o) => o.value === activeView)
              ? activeView
              : "No active view"}
          </span>
        </p>
        <p className="body3 text-secondary-text max-w-[220px] text-center">
          Use arrow keys to move focus, then press Space or Enter to switch
          views. Tab into the toggle to start keyboard navigation.
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Live toggle. Click to switch views, or use arrow keys to move focus and Space/Enter to activate. Screen readers announce each option's label and selected state via aria-checked.",
      },
    },
  },
};

export const NoActiveView: Story = {
  render: () => {
    const [activeView, setActiveView] = useState("kanban2");

    return (
      <div className="flex flex-col items-center gap-4">
        <ViewToggle
          options={[
            {
              value: "kanban",
              icon: <BoardIcon />,
              ariaLabel: "Switch to Kanban view",
            },
            {
              value: "list",
              icon: <ListViewIcon />,
              ariaLabel: "Switch to List view",
            },
          ]}
          activeView={activeView}
          ariaLabel="Switch deal view"
          onChange={(newView) => {
            setActiveView(newView);
          }}
        />
        <p className="body2 text-secondary-text">
          Active view:{" "}
          <span className="text-primary-text font-medium capitalize">
            {activeView || "No active view"}
          </span>
        </p>
        <p className="body3 text-secondary-text max-w-[240px] text-center">
          Kanban option has a typo value ("kanban2") - never matches. List is
          correct - click it to activate.
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "One option has a typo value (kanban2) so it never matches activeView. The correct option (list) works normally - click to activate.",
      },
    },
  },
};

export const ThreeOptions: Story = {
  args: {
    activeView: "kanban",
    ariaLabel: "Switch deal view",
  },
  render: (args) => {
    const [activeView, setActiveView] = useState(args.activeView);

    return (
      <div className="flex flex-col items-center gap-4">
        <ViewToggle
          options={THREE_OPTIONS}
          activeView={activeView}
          ariaLabel={args.ariaLabel}
          className={args.className}
          onChange={(newView) => {
            setActiveView(newView);
            args.onChange(newView);
          }}
        />
        <p className="body3 text-disabled-text max-w-[240px] text-center">
          Adding a 3rd view = one more object in the options array. Zero changes
          to the ViewToggle component itself.
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Extensibility demo - a third Calendar option added by passing one more object to options[]. Arrow keys wrap around all three options. Space/Enter activates the focused option.",
      },
    },
  },
};
