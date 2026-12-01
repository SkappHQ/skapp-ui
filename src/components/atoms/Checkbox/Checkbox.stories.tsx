import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import Checkbox from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Atoms/Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A versatile checkbox component with multiple states (default, focus, selected, disabled) and full accessibility support. Supports both controlled and uncontrolled usage.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    id: {
      control: "text",
      description: "Unique identifier for the checkbox",
    },
    label: {
      control: "text",
      description: "Label text displayed next to the checkbox",
    },
    state: {
      control: { type: "select" },
      options: ["default", "focus", "selected", "disabled"],
      description: "Override the visual state of the checkbox",
    },
    checked: {
      control: "boolean",
      description: "Whether the checkbox is checked",
    },
    disabled: {
      control: "boolean",
      description: "Whether the checkbox is disabled",
    },
    focused: {
      control: "boolean",
      description: "Whether the checkbox is focused",
    },
    className: {
      control: "text",
      description: "Additional CSS classes for the container",
    },
    labelClassName: {
      control: "text",
      description: "Additional CSS classes for the label",
    },
    onChange: {
      action: "changed",
      description: "Callback fired when the checkbox state changes",
    },
    onFocus: {
      action: "focused",
      description: "Callback fired when the checkbox receives focus",
    },
    onBlur: {
      action: "blurred",
      description: "Callback fired when the checkbox loses focus",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    label: "Checkbox",
    checked: false,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
};

// Checked state
export const Checked: Story = {
  args: {
    label: "Checked Checkbox",
    checked: true,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
};

// Without label
export const WithoutLabel: Story = {
  args: {
    checked: false,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
};

// Disabled states
export const Disabled: Story = {
  args: {
    label: "Disabled Checkbox",
    checked: false,
    disabled: true,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
};

export const DisabledChecked: Story = {
  args: {
    label: "Disabled Checked",
    checked: true,
    disabled: true,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
};

// Focus state
export const Focused: Story = {
  args: {
    label: "Focused Checkbox",
    checked: false,
    focused: true,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
};

// All states showcase
export const AllStates: Story = {
  render: () => (
    <div className="space-y-4">
      <div>
        <h3 className="mb-2 text-lg font-medium">Default States</h3>
        <div className="space-y-2">
          <Checkbox label="Default" checked={false} onChange={fn()} />
          <Checkbox label="Checked" checked={true} onChange={fn()} />
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-lg font-medium">Focused States</h3>
        <div className="space-y-2">
          <Checkbox
            label="Focused"
            checked={false}
            focused={true}
            onChange={fn()}
          />
          <Checkbox
            label="Focused Checked"
            checked={true}
            focused={true}
            onChange={fn()}
          />
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-lg font-medium">Disabled States</h3>
        <div className="space-y-2">
          <Checkbox
            label="Disabled"
            checked={false}
            disabled={true}
            onChange={fn()}
          />
          <Checkbox
            label="Disabled Checked"
            checked={true}
            disabled={true}
            onChange={fn()}
          />
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-lg font-medium">Without Labels</h3>
        <div className="flex items-center gap-4 space-y-2">
          <Checkbox checked={false} onChange={fn()} />
          <Checkbox checked={true} onChange={fn()} />
          <Checkbox checked={false} disabled={true} onChange={fn()} />
          <Checkbox checked={true} disabled={true} onChange={fn()} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    layout: "padded",
  },
};

// Interactive playground
export const Interactive: Story = {
  args: {
    label: "Interactive Checkbox",
    checked: false,
    disabled: false,
    focused: false,
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  render: (args) => {
    const [checked, setChecked] = React.useState(args.checked);

    React.useEffect(() => {
      setChecked(args.checked);
    }, [args.checked]);

    return (
      <Checkbox
        {...args}
        checked={checked}
        onChange={(newChecked) => {
          setChecked(newChecked);
          args.onChange?.(newChecked);
        }}
      />
    );
  },
};

// Custom styling example
export const CustomStyling: Story = {
  args: {
    label: "Custom Styled Checkbox",
    checked: false,
    className: "p-4 bg-gray-50 rounded-lg",
    labelClassName: "text-blue-600 font-semibold",
    onChange: fn(),
  },
};
