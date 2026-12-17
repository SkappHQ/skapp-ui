import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import TextArea from "./TextArea";
import { expect, fn, userEvent, within } from "storybook/test";

const meta: Meta<typeof TextArea> = {
  title: "Components/Molecules/TextArea",
  component: TextArea,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A flexible TextArea component with multiple variants, states, and tooltip support. The component extends native HTML textarea attributes, so you can use any standard textarea attributes like `rows`, `cols`, `maxLength`, `aria-*`, `data-*`, `onFocus`, `onBlur`, etc.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Label text displayed above the textarea",
    },
    state: {
      control: { type: "select" },
      options: ["default", "pressed", "filled", "error"],
      description: "Visual state of the textarea",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text displayed when textarea is empty",
    },
    errorMessage: {
      control: { type: "text" },
      description: "Error message displayed below the textarea",
    },
    helperText: {
      control: { type: "text" },
      description: "Helper text displayed below the textarea",
    },
    tooltipContent: {
      control: { type: "text" },
      description: "Content to display in tooltip",
    },
    tooltipPosition: {
      control: { type: "select" },
      options: ["top", "bottom", "left", "right"],
      description: "Position of the tooltip",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the textarea is disabled",
    },
    value: {
      control: { type: "text" },
      description: "Controlled value of the textarea",
    },
    backgroundColor: {
      control: { type: "color" },
      description: "Custom background color for the textarea (e.g., white)",
    },
    hoverStyles: {
      control: { type: "object" },
      description:
        "Custom hover styles for the textarea (backgroundColor, borderColor)",
    },
    focusStyles: {
      control: { type: "object" },
      description:
        "Custom focus/pressed styles for the textarea (borderColor, shadowColor)",
    },
  },
  args: {
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story
export const Default: Story = {
  args: {
    placeholder: "Add message",
    className: "w-96",
  },
};

const AutoGrowTextArea = () => {
  const [value, setValue] = useState("");
  return (
    <TextArea
      isAutoGrow
      rows={1}
      placeholder="Add message"
      className="w-96"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      aria-label="Message"
    />
  );
};

export const AutoGrow: Story = {
  render: () => <AutoGrowTextArea />,
  parameters: {
    docs: {
      description: {
        story:
          "With `isAutoGrow` the textarea starts at `rows` and grows line by line as the text wraps.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const textArea = within(canvasElement).getByRole("textbox", {
      name: "Message",
    });
    const initialHeight = textArea.clientHeight;
    await userEvent.type(textArea, "word ".repeat(60));
    await expect(textArea.clientHeight).toBeGreaterThan(initialHeight);
  },
};

// With label
export const WithLabel: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    className: "w-96",
  },
};

// With helper text
export const WithHelperText: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    helperText: "This is helper text to guide the user",
    className: "w-96",
  },
};

// Pressed state
export const PressedState: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    state: "pressed",
    className: "w-96",
  },
};

// Error state
export const ErrorState: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    errorMessage: "This field is required",
    state: "error",
    className: "w-96",
  },
};

// Filled state
export const FilledState: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    value: "This is some sample content in the textarea",
    state: "filled",
    className: "w-96",
  },
};

// Disabled state
export const DisabledState: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    disabled: true,
    className: "w-96",
  },
};

export const WithLabelWithTooltip: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    tooltipContent: "This is a helpful tooltip message",
    tooltipPosition: "top",
    className: "w-96",
  },
};

export const PressedStateWithTooltip: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    state: "pressed",
    tooltipContent: "This is a helpful tooltip message",
    tooltipPosition: "top",
    className: "w-96",
  },
};

export const WithHelperTextWithTooltip: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    helperText: "This is helper text to guide the user",
    tooltipContent: "This is a helpful tooltip message",
    tooltipPosition: "top",
    className: "w-96",
  },
};

export const ErrorStateWithTooltip: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    errorMessage: "This field is required",
    state: "error",
    tooltipContent: "This is a helpful tooltip message",
    tooltipPosition: "top",
    className: "w-96",
  },
};

export const FilledStateWithTooltip: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    value: "This is some sample content in the textarea",
    state: "filled",
    tooltipContent: "This is a helpful tooltip message",
    tooltipPosition: "top",
    className: "w-96",
  },
};

export const DisabledStateWithTooltip: Story = {
  args: {
    label: "Description",
    placeholder: "Add message",
    disabled: true,
    tooltipContent: "This is a helpful tooltip message",
    tooltipPosition: "top",
    className: "w-96",
  },
};

export const MultipleRowsWithTooltip: Story = {
  args: {
    label: "Long Description",
    placeholder: "Enter a detailed description...",
    rows: 6,
    className: "w-96 h-32",
    tooltipContent: "This is a helpful tooltip message",
    tooltipPosition: "top",
  },
};

// Multiple rows example
export const MultipleRows: Story = {
  args: {
    label: "Long Description",
    placeholder: "Enter a detailed description...",
    rows: 6,
    className: "w-96 h-32",
  },
};

export const WithCustomBackground: Story = {
  args: {
    label: "White Background",
    placeholder: "This textarea has a white background...",
    backgroundColor: "#FFFFFF", // White background
    className: "w-96",
  },
};

export const WithCustomHover: Story = {
  args: {
    label: "Custom Hover Effect",
    placeholder: "Hover over this textarea to see the effect...",
    backgroundColor: "#FFFFFF",
    hoverStyles: {
      backgroundColor: "#F3F4F6", // Light gray on hover
      borderColor: "#D1D5DB",
    },
    className: "w-96",
  },
};

export const WithCustomFocus: Story = {
  args: {
    label: "Custom Focus Effect",
    placeholder: "Click here to see custom focus styles...",
    backgroundColor: "#FFFFFF",
    focusStyles: {
      borderColor: "#10B981", // Green border instead of blue
      shadowColor: "rgba(16, 185, 129, 0.4)", // Green shadow
    },
    className: "w-96",
  },
};

export const FullyCustomized: Story = {
  args: {
    label: "Fully Customized TextArea",
    placeholder: "White background, gray hover, green focus...",
    backgroundColor: "#FFFFFF",
    hoverStyles: {
      backgroundColor: "#F3F4F6",
      borderColor: "#D1D5DB",
    },
    focusStyles: {
      borderColor: "#10B981",
      shadowColor: "rgba(16, 185, 129, 0.4)",
    },
    className: "w-96",
  },
};

// Compare default to custom
export const CompareCustomStyles: Story = {
  render: () => (
    <div className="w-96 space-y-8">
      <div className="space-y-4">
        <h3 className="text-sm font-medium">Default Styles</h3>
        <TextArea
          label="Default TextArea"
          placeholder="Default styling"
          className="w-full"
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-medium">White Background</h3>
        <TextArea
          label="Custom Background"
          placeholder="White background"
          backgroundColor="#FFFFFF"
          className="w-full"
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-medium">Custom Hover and Focus</h3>
        <TextArea
          label="Interactive States"
          placeholder="Hover and focus for effects"
          backgroundColor="#FFFFFF"
          hoverStyles={{
            backgroundColor: "#F3F4F6",
            borderColor: "#D1D5DB",
          }}
          focusStyles={{
            borderColor: "#10B981",
            shadowColor: "rgba(16, 185, 129, 0.4)",
          }}
          className="w-full"
        />
      </div>

      <div className="mt-8 space-y-2">
        <p className="text-xs text-gray-500">
          Note: The default background color is a light gray. The custom styles
          allow changing to white or any other color.
        </p>
        <p className="text-xs text-gray-500">
          Hover over the textareas to see hover effects, and click to see focus
          effects.
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing how to use the custom styling props for hover and focus effects with CSS variables and React state instead of direct DOM manipulation.",
      },
    },
  },
};
