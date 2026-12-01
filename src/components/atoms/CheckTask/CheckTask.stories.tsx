import React, { useState, useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import CheckTask from "./CheckTask";

const meta: Meta<typeof CheckTask> = {
  title: "Components/Atoms/CheckTask",
  component: CheckTask,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: [
          'Circular task-completion indicator built on a native `<input type="checkbox">`.',
          "",
          "**This is a controlled component** - the parent always manages `checked` state.",
        ].join("\n"),
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    checked: {
      control: "boolean",
      description: "Whether the task is marked as complete",
      table: { defaultValue: { summary: "false" } },
    },
    disabled: {
      control: "boolean",
      description:
        "Whether the component is locked - greyed out and unclickable",
      table: { defaultValue: { summary: "false" } },
    },
    "aria-label": {
      control: "text",
      description:
        "Optional. Screen-reader label for the checkbox. Provide a meaningful task description when the surrounding context is not sufficient.",
    },
    className: {
      control: "text",
      description:
        "Extra Tailwind classes on the root label element. Use for margins/positioning only.",
    },
    onChange: {
      description:
        "Fired on click or Space. Receives the NEW boolean value after toggle.",
      action: "changed",
    },
    onFocus: {
      description: "Fired when the component receives keyboard focus.",
      action: "focused",
    },
    onBlur: {
      description: "Fired when the component loses keyboard focus.",
      action: "blurred",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const allStatesOnChange = fn();

const INITIAL_TASKS = [
  {
    id: "1",
    title: "Design the new dashboard layout",
    done: true,
    locked: false,
  },
  { id: "2", title: "Review pull request #42", done: false, locked: false },
  { id: "3", title: "Update API documentation", done: false, locked: false },
  { id: "4", title: "Deploy to staging", done: false, locked: true },
  {
    id: "5",
    title: "Write unit tests for CheckTask",
    done: true,
    locked: false,
  },
];

export const Default: Story = {
  args: {
    checked: false,
    disabled: false,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Static snapshot of the unchecked state. Clicking fires onChange in the Actions panel but the visual won't toggle - this is a controlled component. See the **Interactive** story for a live toggle.",
      },
    },
  },
};

export const Checked: Story = {
  args: {
    checked: true,
    disabled: false,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Static snapshot of the checked state. Clicking fires onChange in the Actions panel but the visual won't toggle - this is a controlled component. See the **Interactive** story for a live toggle.",
      },
    },
  },
};

export const DisabledUnchecked: Story = {
  args: {
    checked: false,
    disabled: true,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Static snapshot of the disabled unchecked state. Clicking does nothing - the native `<input>` is disabled so onChange never fires.",
      },
    },
  },
};

export const DisabledChecked: Story = {
  args: {
    checked: true,
    disabled: true,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Static snapshot of the disabled checked state. Clicking does nothing - the native `<input>` is disabled so onChange never fires.",
      },
    },
  },
};

export const AllStates: Story = {
  render: () => (
    <div className="space-y-6 p-6">
      <div className="grid grid-cols-3 gap-12 text-center">
        <span className="body2 text-secondary-text font-medium">Default</span>
        <span className="body2 text-secondary-text font-medium">
          Hover <span className="body3 text-disabled-text">(hover me)</span>
        </span>
        <span className="body2 text-secondary-text font-medium">Disabled</span>
      </div>

      <div className="grid grid-cols-3 items-center gap-12">
        <div className="flex flex-col items-center gap-2">
          <span className="body3 text-secondary-text">UnChecked</span>
          <CheckTask
            checked={false}
            onChange={allStatesOnChange}
            aria-label="UnChecked default"
          />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="body3 text-secondary-text">UnChecked</span>
          <CheckTask
            checked={false}
            onChange={allStatesOnChange}
            aria-label="UnChecked hover - hover me"
          />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="body3 text-secondary-text">UnChecked</span>
          <CheckTask
            checked={false}
            disabled
            onChange={allStatesOnChange}
            aria-label="UnChecked disabled"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 items-center gap-12">
        <div className="flex flex-col items-center gap-2">
          <span className="body3 text-secondary-text">Checked</span>
          <CheckTask
            checked={true}
            onChange={allStatesOnChange}
            aria-label="Checked default"
          />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="body3 text-secondary-text">Checked</span>
          <CheckTask
            checked={true}
            onChange={allStatesOnChange}
            aria-label="Checked hover - hover me"
          />
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="body3 text-secondary-text">Checked</span>
          <CheckTask
            checked={true}
            disabled
            onChange={allStatesOnChange}
            aria-label="Checked disabled"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "Complete visual state matrix matching the Figma spec. Hover any item in the middle column to see the hover effect.",
      },
    },
  },
};

export const Interactive: Story = {
  args: {
    checked: false,
    disabled: false,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  render: (args) => {
    const [checked, setChecked] = useState(args.checked ?? false);

    useEffect(() => {
      setChecked(args.checked ?? false);
    }, [args.checked]);

    return (
      <div className="flex flex-col items-center gap-4">
        <CheckTask
          {...args}
          checked={checked}
          onChange={(newValue) => {
            setChecked(newValue);
            args.onChange?.(newValue);
          }}
        />
        <p className="body2 text-secondary-text">
          State:{" "}
          <span
            className={`font-medium ${
              checked ? "text-semantic-green-accent" : "text-secondary-text"
            }`}
          >
            {checked ? "Completed ✓" : "Incomplete"}
          </span>
        </p>
        <p className="body3 text-disabled-text max-w-[200px] text-center">
          Click the circle or press Space to toggle. Tab to focus - a focus ring
          appears. Check the Actions panel below to see onChange firing.
        </p>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Click the circle to toggle. The parent holds state and passes it down - this is the exact pattern used in the app. Tab into the component and press Space to verify native keyboard support.",
      },
    },
  },
};

// Sizes story removed: component is always 24x24px

export const InTaskList: Story = {
  render: () => {
    const [tasks, setTasks] = useState(INITIAL_TASKS);

    const handleToggle = (id: string, newValue: boolean) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, done: newValue } : t)),
      );
    };

    const completedCount = tasks.filter((t) => t.done).length;

    return (
      <div className="border-secondary-accent w-80 rounded-xl border bg-white shadow-sm">
        <div className="border-secondary-accent border-b px-4 py-3">
          <p className="subtitle3 text-black">My Tasks</p>
          <p className="body3 text-secondary-text mt-0.5">
            {completedCount} of {tasks.length} completed
          </p>
        </div>

        <div className="py-1">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-3 px-4 py-2.5 transition-colors duration-100 ${
                task.locked ? "" : "hover:bg-tertiary-background"
              }`}
            >
              <CheckTask
                checked={task.done}
                disabled={task.locked}
                aria-label={`Mark "${task.title}" as complete`}
                onChange={(newValue) => handleToggle(task.id, newValue)}
                className="flex-shrink-0"
              />
              <div className="min-w-0 flex-1">
                <span
                  className={`body2 block truncate transition-colors duration-150 ${
                    task.done
                      ? "text-disabled-text line-through"
                      : task.locked
                        ? "text-disabled-text"
                        : "text-black"
                  }`}
                >
                  {task.title}
                </span>
                {task.locked && (
                  <span className="body3 text-disabled-text">Locked</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  },
  parameters: {
    layout: "padded",
    docs: {
      description: {
        story:
          "Realistic task list. CheckTask only fires onChange - state management, API calls, and toasts are all the parent's responsibility.",
      },
    },
  },
};
