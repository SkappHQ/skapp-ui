import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Button";
import React from "react";
import { fn, expect, userEvent, within, waitFor } from "storybook/test";
import {
  ArrowRightIcon,
  PlusIcon,
  DownloadIcon,
  TrashIcon,
  CloseIcon,
} from "../../../icons";

// Icon mapping for Storybook controls
const iconMap = {
  None: null,
  ArrowRight: <ArrowRightIcon />,
  Plus: <PlusIcon />,
  Download: <DownloadIcon />,
  Trash: <TrashIcon />,
  Close: <CloseIcon />,
};

const meta: Meta<typeof Button> = {
  title: "Components/Atoms/Button",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A versatile button component with multiple variants, sizes, and icon support. The component extends native HTML button attributes, so you can use any standard button attributes like `type`, `form`, `formAction`, `aria-*`, `data-*`, `onFocus`, `onBlur`, etc.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: [
        "primary",
        "secondary",
        "tertiary",
        "tertiary-outlined",
        "error",
        "transparent",
      ],
      description: "The visual style variant of the button",
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      description: "The size of the button",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the button is disabled",
    },
    fullWidth: {
      control: { type: "boolean" },
      description: "Whether the button takes full width",
    },
    isBoxShaped: {
      control: { type: "boolean" },
      description:
        "Whether to use box shape (rounded corners) instead of pill shape",
    },
    iconPosition: {
      control: { type: "select" },
      options: ["start", "end"],
      description: "Position of the icon relative to text",
    },
    icon: {
      control: { type: "select" },
      options: Object.keys(iconMap),
      description: "Select an icon to display in the button",
      mapping: iconMap,
    },
    children: {
      control: { type: "text" },
      description: "The button content/text",
    },
    onClick: {
      action: "clicked",
      description: "Click event handler",
    },
    type: {
      control: { type: "select" },
      options: ["button", "submit", "reset"],
      description: "Native HTML button type attribute",
    },
    autoFocus: {
      control: { type: "boolean" },
      description:
        "Native HTML autoFocus attribute - automatically focus the button when page loads",
    },
    title: {
      control: { type: "text" },
      description: "Native HTML title attribute - tooltip text",
    },
    "aria-label": {
      control: { type: "text" },
      description: "ARIA label for accessibility",
    },
    "aria-describedby": {
      control: { type: "text" },
      description: "ARIA describedby for accessibility",
    },
  },
  render: ({ icon, ...args }) => {
    // Convert string selection back to React element
    const iconElement =
      typeof icon === "string" ? iconMap[icon as keyof typeof iconMap] : icon;
    return <Button {...args} icon={iconElement || undefined} />;
  },
  args: {
    onClick: fn(),
    disabled: false,
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// PRIMARY VARIANTS
export const PrimaryMedium: Story = {
  args: {
    variant: "primary",
    size: "md",
    children: "Primary Medium",
    type: "button",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test initial state
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();
    await expect(button).toHaveAttribute("type", "button");
    await expect(button).toHaveTextContent("Primary Medium");

    // Test click interaction
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    // Test multiple clicks
    await userEvent.click(button);
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(3);
  },
};

export const PrimarySmall: Story = {
  args: {
    variant: "primary",
    size: "sm",
    children: "Primary Small",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test size-related attributes
    await expect(button).toBeInTheDocument();
    await expect(button).toHaveTextContent("Primary Small");

    // Test keyboard interaction
    await userEvent.tab();
    await expect(button).toHaveFocus();

    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
  },
};

export const PrimaryAllSizes: Story = {
  render: () => (
    <div className="grid grid-cols-1 gap-4 p-4">
      <div className="flex items-center gap-8">
        <span className="mb-2 block text-sm text-gray-600">Large</span>
        <Button
          variant="primary"
          size="lg"
          icon={<ArrowRightIcon />}
          data-testid="primary-large"
        >
          View all events
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <span className="mb-2 block text-sm text-gray-600">Medium</span>
        <Button
          variant="primary"
          size="md"
          icon={<ArrowRightIcon />}
          data-testid="primary-medium"
        >
          View all events
        </Button>
      </div>
      <div className="flex items-center gap-8">
        <span className="text-sm text-gray-600">Small</span>
        <Button
          variant="primary"
          size="sm"
          icon={<ArrowRightIcon />}
          data-testid="primary-small"
        >
          View all events
        </Button>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Test all sizes are rendered
    const sizes = ["primary-large", "primary-medium", "primary-small"];
    for (const size of sizes) {
      const button = canvas.getByTestId(size);
      await expect(button).toBeInTheDocument();
      await expect(button).toBeEnabled();
      await expect(button).toHaveTextContent("View all events");
    }

    // Test tab navigation through all sizes
    await userEvent.tab();
    await expect(canvas.getByTestId("primary-large")).toHaveFocus();

    await userEvent.tab();
    await expect(canvas.getByTestId("primary-medium")).toHaveFocus();

    await userEvent.tab();
    await expect(canvas.getByTestId("primary-small")).toHaveFocus();
  },
  parameters: {
    docs: {
      description: {
        story: "Primary button in all available sizes.",
      },
    },
  },
};

export const PrimaryWithStartIcon: Story = {
  args: {
    variant: "primary",
    children: "Add Item",
    icon: <PlusIcon />,
    iconPosition: "start",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test button with start icon
    await expect(button).toBeInTheDocument();
    await expect(button).toHaveTextContent("Add Item");

    // Test icon is present (assuming it renders as svg)
    const icon = button.querySelector("svg");
    await expect(icon).toBeInTheDocument();

    // Test click functionality
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const PrimaryWithEndIcon: Story = {
  args: {
    variant: "primary",
    children: "Continue",
    icon: <ArrowRightIcon />,
    iconPosition: "end",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test button with end icon
    await expect(button).toBeInTheDocument();
    await expect(button).toHaveTextContent("Continue");

    // Test icon is present
    const icon = button.querySelector("svg");
    await expect(icon).toBeInTheDocument();

    // Test hover state
    await userEvent.hover(button);
    await userEvent.unhover(button);

    // Test click functionality
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const PrimaryFullWidth: Story = {
  args: {
    variant: "primary",
    children: "Full Width Button",
    fullWidth: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test full width button
    await expect(button).toBeInTheDocument();
    await expect(button).toHaveTextContent("Full Width Button");

    // Test keyboard accessibility
    await userEvent.tab();
    await expect(button).toHaveFocus();

    await userEvent.keyboard("{Enter}");
  },
  parameters: {
    layout: "padded",
  },
};

export const PrimaryDisabled: Story = {
  args: {
    variant: "primary",
    children: "Disabled Primary",
    disabled: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test disabled state
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("disabled");
    await expect(button).toHaveTextContent("Disabled Primary");

    // Test that click doesn't work when disabled
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();

    // Test keyboard interactions don't work when disabled
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

// SECONDARY VARIANTS
export const SecondaryMedium: Story = {
  args: {
    variant: "secondary",
    size: "md",
    children: "Secondary Medium",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test secondary variant
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();
    await expect(button).toHaveTextContent("Secondary Medium");

    // Test click interaction
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const SecondaryDisabled: Story = {
  args: {
    variant: "secondary",
    children: "Disabled Secondary",
    disabled: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test disabled secondary
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

// TERTIARY VARIANTS
export const TertiaryMedium: Story = {
  args: {
    variant: "tertiary",
    size: "md",
    children: "Tertiary Medium",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test tertiary variant
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();
    await expect(button).toHaveTextContent("Tertiary Medium");

    // Test focus and blur
    await userEvent.tab();
    await expect(button).toHaveFocus();

    await userEvent.tab();
    await expect(button).not.toHaveFocus();
  },
};

export const TertiaryDisabled: Story = {
  args: {
    variant: "tertiary",
    children: "Disabled Tertiary",
    disabled: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test disabled tertiary
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

// TERTIARY OUTLINED VARIANTS
export const TertiaryOutlinedMedium: Story = {
  args: {
    variant: "tertiary-outlined",
    size: "md",
    children: "Tertiary Outlined Medium",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test tertiary outlined variant
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();
    await expect(button).toHaveTextContent("Tertiary Outlined Medium");

    // Test click interaction
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const TertiaryOutlinedDisabled: Story = {
  args: {
    variant: "tertiary-outlined",
    children: "Disabled Tertiary Outlined",
    disabled: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test disabled tertiary outlined
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

// ERROR VARIANTS
export const ErrorMedium: Story = {
  args: {
    variant: "error",
    size: "md",
    children: "Error Medium",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test error variant
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();
    await expect(button).toHaveTextContent("Error Medium");

    // Test click interaction
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const ErrorDisabled: Story = {
  args: {
    variant: "error",
    children: "Disabled Error",
    disabled: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test disabled error
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

// TRANSPARENT VARIANTS
export const TransparentBoxShaped: Story = {
  args: {
    variant: "transparent",
    size: "md",
    children: "Box Shaped",
    isBoxShaped: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test transparent box shaped variant
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();
    await expect(button).toHaveTextContent("Box Shaped");

    // Test click interaction
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

// COMPREHENSIVE INTERACTION TESTS
export const AllVariantsInteraction: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 p-4">
      <Button variant="primary" data-testid="primary-btn" onClick={fn()}>
        Primary
      </Button>
      <Button variant="secondary" data-testid="secondary-btn" onClick={fn()}>
        Secondary
      </Button>
      <Button variant="tertiary" data-testid="tertiary-btn" onClick={fn()}>
        Tertiary
      </Button>
      <Button
        variant="tertiary-outlined"
        data-testid="tertiary-outlined-btn"
        onClick={fn()}
      >
        Tertiary Outlined
      </Button>
      <Button variant="error" data-testid="error-btn" onClick={fn()}>
        Error
      </Button>
      <Button
        variant="primary"
        disabled
        data-testid="disabled-btn"
        onClick={fn()}
      >
        Disabled
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Test all variant buttons are present and enabled (except disabled one)
    const variants = [
      "primary-btn",
      "secondary-btn",
      "tertiary-btn",
      "tertiary-outlined-btn",
      "error-btn",
    ];

    for (const variant of variants) {
      const button = canvas.getByTestId(variant);
      await expect(button).toBeInTheDocument();
      await expect(button).toBeEnabled();
    }

    // Test disabled button
    const disabledButton = canvas.getByTestId("disabled-btn");
    await expect(disabledButton).toBeDisabled();

    // Test keyboard navigation through enabled buttons
    await userEvent.tab();
    await expect(canvas.getByTestId("primary-btn")).toHaveFocus();

    await userEvent.tab();
    await expect(canvas.getByTestId("secondary-btn")).toHaveFocus();

    await userEvent.tab();
    await expect(canvas.getByTestId("tertiary-btn")).toHaveFocus();

    await userEvent.tab();
    await expect(canvas.getByTestId("tertiary-outlined-btn")).toHaveFocus();

    await userEvent.tab();
    await expect(canvas.getByTestId("error-btn")).toHaveFocus();
  },
};

export const IconPositionTest: Story = {
  render: () => (
    <div className="flex gap-4 p-4">
      <Button
        variant="primary"
        icon={<PlusIcon />}
        iconPosition="start"
        data-testid="start-icon-btn"
      >
        Start Icon
      </Button>
      <Button
        variant="primary"
        icon={<ArrowRightIcon />}
        iconPosition="end"
        data-testid="end-icon-btn"
      >
        End Icon
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Test both icon positions
    const startIconBtn = canvas.getByTestId("start-icon-btn");
    const endIconBtn = canvas.getByTestId("end-icon-btn");

    await expect(startIconBtn).toBeInTheDocument();
    await expect(endIconBtn).toBeInTheDocument();

    // Test icons are present
    const startIcon = startIconBtn.querySelector("svg");
    const endIcon = endIconBtn.querySelector("svg");

    await expect(startIcon).toBeInTheDocument();
    await expect(endIcon).toBeInTheDocument();

    // Test text content
    await expect(startIconBtn).toHaveTextContent("Start Icon");
    await expect(endIconBtn).toHaveTextContent("End Icon");
  },
};

// NATIVE HTML ATTRIBUTES EXAMPLES
export const NativeAttributesExample: Story = {
  render: () => (
    <div className="space-y-6 p-4">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Event Handlers</h3>
        <div className="flex gap-4">
          <Button variant="primary" onClick={fn()} data-testid="click-btn">
            Click Me
          </Button>
          <Button
            variant="secondary"
            onMouseEnter={fn()}
            onMouseLeave={fn()}
            data-testid="hover-btn"
          >
            Hover Me
          </Button>
        </div>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const clickBtn = canvas.getByTestId("click-btn");
    const hoverBtn = canvas.getByTestId("hover-btn");

    // Test click handler
    await userEvent.click(clickBtn);

    // Test hover handlers
    await userEvent.hover(hoverBtn);
    await userEvent.unhover(hoverBtn);
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        story: `
**Native HTML Button Attributes**

The Button component supports all native HTML button attributes:

- \`type\`: "button" | "submit" | "reset"
- \`aria-label\`: Accessible name for screen readers
- \`data-testid\`: Test identifier for automated testing
- \`title\`: Tooltip text on hover
- \`autoFocus\`: Auto-focus when page loads
- \`onFocus\`, \`onBlur\`: Focus event handlers
- All other standard button attributes work seamlessly
        `,
      },
    },
  },
};

export const FormIntegrationExample: Story = {
  render: () => {
    const [submitted, setSubmitted] = React.useState(false);
    const [formData, setFormData] = React.useState("");

    return (
      <div className="mx-auto max-w-md p-4">
        <h3 className="mb-4 text-lg font-semibold">Form Integration</h3>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-4"
        >
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full rounded border p-2"
            value={formData}
            onChange={(e) => setFormData(e.target.value)}
            data-testid="form-input"
            required
          />

          <div className="flex gap-2">
            <Button type="submit" variant="primary" data-testid="submit-btn">
              Submit Form
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setSubmitted(false);
                setFormData("");
              }}
              data-testid="reset-btn"
            >
              Reset
            </Button>
          </div>

          {submitted && (
            <p className="text-green-600" data-testid="success-message">
              Form submitted!
            </p>
          )}
        </form>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const input = canvas.getByTestId("form-input");
    const submitBtn = canvas.getByTestId("submit-btn");
    const resetBtn = canvas.getByTestId("reset-btn");

    // Test form interaction
    await expect(input).toBeInTheDocument();
    await expect(submitBtn).toBeInTheDocument();
    await expect(resetBtn).toBeInTheDocument();

    // Test form submission
    await userEvent.type(input, "John Doe");
    await expect(input).toHaveValue("John Doe");

    await userEvent.click(submitBtn);

    // Check if success message appears
    await waitFor(async () => {
      const successMessage = canvas.getByTestId("success-message");
      await expect(successMessage).toBeInTheDocument();
    });

    // Test reset functionality
    await userEvent.click(resetBtn);
    await expect(input).toHaveValue("");

    // Success message should be gone
    const successMessage = canvas.queryByTestId("success-message");
    await expect(successMessage).not.toBeInTheDocument();
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        story:
          'Simple form example showing `type="submit"` and `type="button"` usage.',
      },
    },
  },
};

export const KeyboardNavigationTest: Story = {
  render: () => (
    <div className="space-y-4 p-4">
      <div className="flex gap-2">
        <Button variant="primary" data-testid="btn-1">
          Button 1
        </Button>
        <Button variant="secondary" data-testid="btn-2">
          Button 2
        </Button>
        <Button variant="tertiary" data-testid="btn-3">
          Button 3
        </Button>
      </div>
      <div className="flex gap-2">
        <Button variant="primary" disabled data-testid="btn-4">
          Disabled
        </Button>
        <Button variant="error" data-testid="btn-5">
          Button 5
        </Button>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Test keyboard navigation skips disabled buttons
    await userEvent.tab();
    await expect(canvas.getByTestId("btn-1")).toHaveFocus();

    await userEvent.tab();
    await expect(canvas.getByTestId("btn-2")).toHaveFocus();

    await userEvent.tab();
    await expect(canvas.getByTestId("btn-3")).toHaveFocus();

    await userEvent.tab();
    // Should skip disabled button and go to btn-5
    await expect(canvas.getByTestId("btn-5")).toHaveFocus();

    // Test Enter key activation
    await userEvent.keyboard("{Enter}");

    // Test spacebar activation
    await userEvent.keyboard(" ");
  },
};

export const AccessibilityTest: Story = {
  render: () => (
    <div className="space-y-4 p-4">
      <Button
        variant="primary"
        aria-label="Save document"
        title="Save the current document"
        data-testid="accessible-btn"
      >
        Save
      </Button>
      <Button
        variant="secondary"
        aria-describedby="help-text"
        data-testid="described-btn"
      >
        Help
      </Button>
      <div id="help-text" className="text-sm text-gray-600">
        Click this button to get help
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const accessibleBtn = canvas.getByTestId("accessible-btn");
    const describedBtn = canvas.getByTestId("described-btn");

    // Test aria attributes
    await expect(accessibleBtn).toHaveAttribute("aria-label", "Save document");
    await expect(accessibleBtn).toHaveAttribute(
      "title",
      "Save the current document",
    );
    await expect(describedBtn).toHaveAttribute("aria-describedby", "help-text");

    // Test keyboard accessibility
    await userEvent.tab();
    await expect(accessibleBtn).toHaveFocus();

    await userEvent.tab();
    await expect(describedBtn).toHaveFocus();
  },
};
