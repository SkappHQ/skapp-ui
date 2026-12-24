import React, { ChangeEvent, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import InputField from "./InputField";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import {
  InfoIcon,
  PlusIcon,
  TrashIcon,
  ArrowRightIcon,
  DownloadIcon,
  CloseIcon,
  SearchIcon,
} from "../../../icons";

// Icon mapping for Storybook controls
const iconMap = {
  None: null,
  Plus: <PlusIcon />,
  Trash: <TrashIcon />,
  ArrowRight: <ArrowRightIcon />,
  Download: <DownloadIcon />,
  Close: <CloseIcon />,
  Info: <InfoIcon />,
  Search: <SearchIcon />,
};

const meta: Meta<typeof InputField> = {
  title: "Components/Molecules/InputField",
  component: InputField,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A fully accessible and reusable input field component with support for various states, icons, tooltips, and validation. The component extends native HTML input attributes and provides extensive customization options through `styleOverrides` for advanced customization and `customStyles` for common style modifications. You can use any standard input attributes like `type`, `placeholder`, `value`, `onChange`, `onFocus`, `onBlur`, `aria-*`, `data-*`, etc.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      description: "The size variant of the input field",
    },
    state: {
      control: { type: "select" },
      options: ["default", "pressed", "filled", "error"],
      description: "The current state of the input field",
    },
    label: {
      control: { type: "text" },
      description: "Label text for the input field",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text for the input field",
    },
    helperText: {
      control: { type: "text" },
      description: "Helper text displayed below the input",
    },
    errorMessage: {
      control: { type: "text" },
      description: "Error message displayed when state is 'error'",
    },
    tooltipContent: {
      control: { type: "text" },
      description: "Content for the info tooltip",
    },
    tooltipPosition: {
      control: { type: "select" },
      options: ["top", "bottom", "left", "right"],
      description: "Position of the tooltip relative to the info icon",
    },
    leftIcon: {
      control: { type: "select" },
      options: Object.keys(iconMap),
      description: "Select an icon to display on the left side",
      mapping: iconMap,
    },
    rightIcon: {
      control: { type: "select" },
      options: Object.keys(iconMap),
      description: "Select an icon to display on the right side",
      mapping: iconMap,
    },
    suffix: {
      control: "text",
      description: 'Fixed text shown after the value, such as ".skapp.com"',
    },
    type: {
      control: { type: "select" },
      options: ["text", "email", "password", "number", "tel", "url", "search"],
      description: "Native HTML input type attribute",
    },
    required: {
      control: { type: "boolean" },
      description: "Whether the input field is required",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the input field is disabled",
    },
    readOnly: {
      control: { type: "boolean" },
      description: "Whether the input field is read-only",
    },
    value: {
      control: { type: "text" },
      description: "Current value of the input field",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes to apply to the root container",
    },
    fullWidth: {
      control: { type: "boolean" },
      description: "Whether the input should take full width of its container",
    },
    // Custom styles for common use cases
    customStyles: {
      control: { type: "object" },
      description:
        "Common style customizations (borderRadius, background, border, width, gap, padding)",
    },
    // Advanced style overrides
    styleOverrides: {
      control: { type: "object" },
      description:
        "Advanced style customization for different parts of the component (container, inputContainer, labelContainer, captionContainer, inputWrapper, input)",
    },
    // ARIA props
    ariaLabelTooltipButton: {
      control: { type: "text" },
      description: "ARIA label for the tooltip button",
    },
    ariaLabelClearButton: {
      control: { type: "text" },
      description: "ARIA label for the clear button (search inputs)",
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
  render: ({ leftIcon, rightIcon, ...args }) => {
    // Convert string selection back to React element
    const leftIconElement =
      typeof leftIcon === "string"
        ? iconMap[leftIcon as keyof typeof iconMap]
        : leftIcon;
    const rightIconElement =
      typeof rightIcon === "string"
        ? iconMap[rightIcon as keyof typeof iconMap]
        : rightIcon;
    return (
      <InputField
        {...args}
        leftIcon={leftIconElement || undefined}
        rightIcon={rightIconElement || undefined}
      />
    );
  },
  args: {
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
    disabled: false,
    required: false,
    readOnly: false,
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// DEFAULT VARIANTS - Default story
export const DefaultMedium: Story = {
  args: {
    label: "Field Label",
    placeholder: "Enter text here...",
    variant: "md",
    state: "default",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Field Label");
    await expect(input).toBeInTheDocument();
    await expect(input).toHaveAttribute("placeholder", args.placeholder);

    await userEvent.type(input, "Hello world!");
    await expect(args.onChange).toHaveBeenCalled();
    await expect(input).toHaveValue("Hello world!");
  },
};

export const DefaultLarge: Story = {
  args: {
    label: "Field Label",
    placeholder: "Enter text here...",
    variant: "lg",
    state: "default",
  },
};

export const DefaultSmall: Story = {
  args: {
    label: "Field Label",
    placeholder: "Enter text here...",
    variant: "sm",
    state: "default",
  },
};

export const DefaultAllSizes: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Large</span>
        <InputField
          label="Field Label"
          placeholder="Enter text here..."
          variant="lg"
          state="default"
          helperText="Large input field"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Medium</span>
        <InputField
          label="Field Label"
          placeholder="Enter text here..."
          variant="md"
          state="default"
          helperText="Medium input field"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Small</span>
        <InputField
          label="Field Label"
          placeholder="Enter text here..."
          variant="sm"
          state="default"
          helperText="Small input field"
        />
      </div>
    </div>
  ),
};

export const DefaultWithTooltip: Story = {
  args: {
    label: "Key",
    placeholder: "Enter a unique key",
    required: true,
    tooltipContent:
      "This key must be unique across the entire system and cannot be changed later.",
    tooltipPosition: "top",
    ariaLabelTooltipButton: "More information about key field requirements",
    variant: "md",
    state: "default",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const tooltipButton = canvas.getByRole("button", {
      name: args.ariaLabelTooltipButton,
    });
    await expect(tooltipButton).toBeInTheDocument();

    // Hover to show tooltip
    await userEvent.hover(tooltipButton);
    const tooltip = await canvas.findByText(args.tooltipContent ?? "");
    await waitFor(() => expect(tooltip).toBeVisible());
  },
};

export const DefaultWithHelperText: Story = {
  args: {
    label: "Email Address",
    placeholder: "user@example.com",
    type: "email",
    helperText: "We'll never share your email address with anyone else.",
    variant: "md",
    state: "default",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(args.helperText ?? "")).toBeInTheDocument();
  },
};

export const DefaultRequired: Story = {
  args: {
    label: "Required Field",
    placeholder: "This field is required",
    required: true,
    variant: "md",
    state: "default",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText(/Required Field/);
    await expect(input).toBeRequired();
  },
};

export const DefaultWithLeftIcon: Story = {
  args: {
    label: "Search",
    placeholder: "Search items...",
    leftIcon: <PlusIcon />,
    variant: "md",
    state: "default",
    helperText: "Enter your search query",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const inputContainer =
      canvas.getByText("Search").parentElement?.parentElement?.parentElement;
    if (inputContainer) {
      const svg = inputContainer.querySelector("svg");
      console.log(inputContainer);
      await expect(svg).toBeInTheDocument();
    }
  },
};

export const DefaultWithRightIcon: Story = {
  args: {
    label: "Actions",
    placeholder: "Select an action",
    rightIcon: <TrashIcon />,
    variant: "md",
    state: "default",
    helperText: "Choose from available actions",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const inputContainer =
      canvas.getByText("Actions").parentElement?.parentElement?.parentElement;
    if (inputContainer) {
      const svg = inputContainer.querySelector("svg");
      await expect(svg).toBeInTheDocument();
    }
  },
};

export const DefaultWithBothIcons: Story = {
  args: {
    label: "Input with Icons",
    placeholder: "Enter value",
    leftIcon: <PlusIcon />,
    rightIcon: <TrashIcon />,
    tooltipContent: "This field has both left and right icons",
    helperText: "Input field with icons on both sides",
    variant: "md",
    state: "default",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const inputContainer =
      canvas.getByText("Input with Icons").parentElement?.parentElement
        ?.parentElement;
    if (inputContainer) {
      // Left icon, right icon and the label's tooltip icon
      const svgs = inputContainer.querySelectorAll("svg:not(.decorative)");
      await expect(svgs.length).toBe(3);
    }
  },
};

export const DefaultWithSuffix: Story = {
  args: {
    label: "Workspace",
    placeholder: "your-workspace",
    suffix: ".skapp.com",
    variant: "md",
    state: "default",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    const suffix = canvas.getByText(".skapp.com");
    await expect(input).toHaveAttribute(
      "aria-describedby",
      expect.stringContaining(suffix.id),
    );
    await userEvent.click(suffix);
    await expect(input).toHaveFocus();
  },
};

export const DefaultWithSuffixAndDescribedBy: Story = {
  args: {
    label: "Workspace",
    suffix: ".skapp.com",
    "aria-describedby": "external-hint",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole("textbox");
    const suffix = canvas.getByText(".skapp.com");
    await expect(input.getAttribute("aria-describedby")).toBe(
      `external-hint ${suffix.id}`,
    );
  },
};

// FILLED STATE VARIANTS
export const FilledMedium: Story = {
  args: {
    label: "Filled Field",
    placeholder: "Enter text",
    value: "Sample input value",
    variant: "md",
    state: "filled",
    helperText: "This field has content",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Filled Field");
    await expect(input).toHaveValue(args.value as string | number | null);
  },
};

export const FilledLarge: Story = {
  args: {
    label: "Filled Field",
    placeholder: "Enter text",
    value: "Sample input value",
    variant: "lg",
    state: "filled",
    helperText: "This field has content",
  },
};

export const FilledSmall: Story = {
  args: {
    label: "Filled Field",
    placeholder: "Enter text",
    value: "Sample input value",
    variant: "sm",
    state: "filled",
    helperText: "This field has content",
  },
};

export const FilledAllSizes: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Large</span>
        <InputField
          label="Filled Field"
          value="Sample input value"
          variant="lg"
          state="filled"
          helperText="Large filled input"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Medium</span>
        <InputField
          label="Filled Field"
          value="Sample input value"
          variant="md"
          state="filled"
          helperText="Medium filled input"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Small</span>
        <InputField
          label="Filled Field"
          value="Sample input value"
          variant="sm"
          state="filled"
          helperText="Small filled input"
        />
      </div>
    </div>
  ),
};

export const FilledWithLeftIcon: Story = {
  args: {
    label: "Search Results",
    value: "Current search term",
    leftIcon: <PlusIcon />,
    variant: "md",
    state: "filled",
    helperText: "Active search query",
  },
};

export const FilledWithRightIcon: Story = {
  args: {
    label: "Selected Action",
    value: "Delete selected items",
    rightIcon: <TrashIcon />,
    variant: "md",
    state: "filled",
    helperText: "Action ready to execute",
  },
};

// PRESSED STATE VARIANTS
export const PressedMedium: Story = {
  args: {
    label: "Focused Field",
    placeholder: "Currently focused",
    variant: "md",
    state: "pressed",
    helperText: "This field is currently focused",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Focused Field");
    // In a real app, this state would be triggered by focus.
    // Here we just test it renders correctly with the prop.
    await expect(input).toBeInTheDocument();
    await input.focus();
    await expect(args.onFocus).toHaveBeenCalled();
  },
};

export const PressedWithTooltip: Story = {
  args: {
    label: "Active Input",
    placeholder: "Type here...",
    tooltipContent: "Field is currently active and ready for input",
    variant: "md",
    state: "pressed",
    helperText: "Focus state with tooltip",
  },
};

// ERROR STATE VARIANTS
export const ErrorMedium: Story = {
  args: {
    label: "Username",
    placeholder: "Enter username",
    value: "invalid-user",
    variant: "md",
    state: "error",
    errorMessage:
      "Username must be at least 3 characters long and contain only letters and numbers.",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Username");
    await expect(input).toHaveAttribute("aria-invalid", "true");
    await expect(canvas.getByText(args.errorMessage ?? "")).toBeInTheDocument();
  },
};

export const ErrorLarge: Story = {
  args: {
    label: "Email Validation",
    placeholder: "Enter email address",
    value: "invalid-email",
    variant: "lg",
    state: "error",
    errorMessage: "Please enter a valid email address",
  },
};

export const ErrorSmall: Story = {
  args: {
    label: "Code",
    placeholder: "Enter code",
    value: "123",
    variant: "sm",
    state: "error",
    errorMessage: "Code must be exactly 6 digits",
  },
};

export const ErrorAllSizes: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Large</span>
        <InputField
          label="Error Field"
          value="Invalid input"
          variant="lg"
          state="error"
          errorMessage="This is an error message for large input"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Medium</span>
        <InputField
          label="Error Field"
          value="Invalid input"
          variant="md"
          state="error"
          errorMessage="This is an error message for medium input"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Small</span>
        <InputField
          label="Error Field"
          value="Invalid input"
          variant="sm"
          state="error"
          errorMessage="This is an error message for small input"
        />
      </div>
    </div>
  ),
};

// DISABLED STATE VARIANTS
export const DisabledMedium: Story = {
  args: {
    label: "Disabled Field",
    placeholder: "This field is disabled",
    value: "Cannot edit this",
    variant: "md",
    disabled: true,
    helperText: "This field cannot be edited",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Disabled Field");
    await expect(input).toBeDisabled();
  },
};

export const DisabledLarge: Story = {
  args: {
    label: "Disabled Field",
    placeholder: "This field is disabled",
    variant: "lg",
    disabled: true,
    helperText: "Field is currently disabled",
  },
};

export const DisabledSmall: Story = {
  args: {
    label: "Disabled Field",
    placeholder: "This field is disabled",
    variant: "sm",
    disabled: true,
    helperText: "Small disabled field",
  },
};

export const DisabledAllSizes: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Large</span>
        <InputField
          label="Disabled Field"
          placeholder="This field is disabled"
          variant="lg"
          disabled={true}
          helperText="Large disabled input"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Medium</span>
        <InputField
          label="Disabled Field"
          placeholder="This field is disabled"
          variant="md"
          disabled={true}
          helperText="Medium disabled input"
        />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm text-gray-600">Small</span>
        <InputField
          label="Disabled Field"
          placeholder="This field is disabled"
          variant="sm"
          disabled={true}
          helperText="Small disabled input"
        />
      </div>
    </div>
  ),
};

export const DisabledWithValue: Story = {
  args: {
    label: "Read-only Data",
    value: "This value cannot be changed",
    variant: "md",
    disabled: true,
    helperText: "Field contains read-only data",
  },
};

// INPUT TYPE VARIANTS
export const EmailType: Story = {
  args: {
    label: "Email Address",
    placeholder: "user@example.com",
    type: "email",
    variant: "md",
    state: "default",
    helperText: "Enter a valid email address",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Email Address");
    await expect(input).toHaveAttribute("type", "email");
  },
};

export const PasswordType: Story = {
  args: {
    label: "Password",
    placeholder: "Enter your password",
    type: "password",
    variant: "md",
    state: "default",
    helperText: "Password must be at least 8 characters",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Password");
    await expect(input).toHaveAttribute("type", "password");
  },
};

export const SearchType: Story = {
  render: (args) => {
    const [value, setValue] = React.useState("Initial search");
    return (
      <InputField
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        ariaLabelClearButton="Clear search input"
      />
    );
  },
  args: {
    label: "Search",
    placeholder: "Search for items...",
    type: "search",
    variant: "md",
    state: "default",
    leftIcon: <SearchIcon />,
    helperText: "Use keywords to find items",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Search");
    await expect(input).toHaveValue("Initial search");

    // The clear button is a pseudo-element, but for type="search" a native one is often available.
    // We can test the behavior by clearing the input.
    await userEvent.clear(input);
    await expect(input).toHaveValue("");
  },
};

// COMPREHENSIVE EXAMPLES
export const AllStates: Story = {
  render: () => (
    <div className="max-w-7xl space-y-8 p-8">
      <h2 className="mb-8 text-2xl font-bold text-gray-900">
        InputField - All States & Variants
      </h2>

      {/* State Overview - Horizontal Layout */}
      <div className="flex gap-6 overflow-x-auto">
        {/* Default State */}
        <div className="w-64 flex-shrink-0 space-y-4">
          <div className="text-center">
            <h3 className="mb-2 text-lg font-semibold text-gray-800">
              Default
            </h3>
            <p className="mb-4 text-sm text-gray-600">Clean, ready for input</p>
          </div>

          <div className="space-y-3">
            <InputField
              label="Large"
              placeholder="Placeholder text"
              variant="lg"
              tooltipContent="Large default input field"
              helperText="Helper text"
            />
            <InputField
              label="Medium"
              placeholder="Placeholder text"
              variant="md"
              tooltipContent="Medium default input field"
              helperText="Helper text"
            />
            <InputField
              label="Small"
              placeholder="Placeholder text"
              variant="sm"
              tooltipContent="Small default input field"
              helperText="Helper text"
            />
          </div>
        </div>

        {/* Pressed/Focused State */}
        <div className="w-64 flex-shrink-0 space-y-4">
          <div className="text-center">
            <h3 className="mb-2 text-lg font-semibold text-blue-600">
              Focused
            </h3>
            <p className="mb-4 text-sm text-gray-600">Active & ready to type</p>
          </div>

          <div className="space-y-3">
            <InputField
              label="Large"
              placeholder="Currently focused"
              state="pressed"
              variant="lg"
              tooltipContent="Large focused input field"
              helperText="Focus state active"
            />
            <InputField
              label="Medium"
              placeholder="Currently focused"
              state="pressed"
              variant="md"
              tooltipContent="Medium focused input field"
              helperText="Focus state active"
            />
            <InputField
              label="Small"
              placeholder="Currently focused"
              state="pressed"
              variant="sm"
              tooltipContent="Small focused input field"
              helperText="Focus state active"
            />
          </div>
        </div>

        {/* Filled State */}
        <div className="w-64 flex-shrink-0 space-y-4">
          <div className="text-center">
            <h3 className="mb-2 text-lg font-semibold text-green-600">
              Filled
            </h3>
            <p className="mb-4 text-sm text-gray-600">Contains user input</p>
          </div>

          <div className="space-y-3">
            <InputField
              label="Large"
              value="User entered content"
              state="filled"
              variant="lg"
              tooltipContent="Large filled input field"
              helperText="Content present"
            />
            <InputField
              label="Medium"
              value="User entered content"
              state="filled"
              variant="md"
              tooltipContent="Medium filled input field"
              helperText="Content present"
            />
            <InputField
              label="Small"
              value="User entered content"
              state="filled"
              variant="sm"
              tooltipContent="Small filled input field"
              helperText="Content present"
            />
          </div>
        </div>

        {/* Error State */}
        <div className="w-64 flex-shrink-0 space-y-4">
          <div className="text-center">
            <h3 className="mb-2 text-lg font-semibold text-red-600">Error</h3>
            <p className="mb-4 text-sm text-gray-600">Validation failed</p>
          </div>

          <div className="space-y-3">
            <InputField
              label="Large"
              value="invalid@"
              state="error"
              variant="lg"
              tooltipContent="Large error input field"
              errorMessage="Please enter a valid email address"
            />
            <InputField
              label="Medium"
              value="invalid@"
              state="error"
              variant="md"
              tooltipContent="Medium error input field"
              errorMessage="Please enter a valid email address"
            />
            <InputField
              label="Small"
              value="invalid@"
              state="error"
              variant="sm"
              tooltipContent="Small error input field"
              errorMessage="Please enter a valid email address"
            />
          </div>
        </div>

        {/* Disabled State */}
        <div className="w-64 flex-shrink-0 space-y-4">
          <div className="text-center">
            <h3 className="mb-2 text-lg font-semibold text-gray-500">
              Disabled
            </h3>
            <p className="mb-4 text-sm text-gray-600">
              Not available for input
            </p>
          </div>

          <div className="space-y-3">
            <InputField
              label="Large"
              placeholder="Not editable"
              disabled={true}
              variant="lg"
              tooltipContent="Large disabled input field"
              helperText="Field is disabled"
            />
            <InputField
              label="Medium"
              placeholder="Not editable"
              disabled={true}
              variant="md"
              tooltipContent="Medium disabled input field"
              helperText="Field is disabled"
            />
            <InputField
              label="Small"
              placeholder="Not editable"
              disabled={true}
              variant="sm"
              tooltipContent="Small disabled input field"
              helperText="Field is disabled"
            />
          </div>
        </div>
      </div>

      {/* Additional Examples */}
      <div className="mt-8 border-t pt-8">
        <h3 className="mb-6 text-xl font-semibold text-gray-800">
          Special Variations
        </h3>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Required Fields */}
          <div className="space-y-3">
            <h4 className="text-md font-medium text-gray-700">
              Required Fields
            </h4>
            <InputField
              label="Required Input"
              placeholder="Must be filled"
              required
              variant="md"
              tooltipContent="This field is required"
              helperText="* Required field"
            />
          </div>

          {/* With Icons */}
          <div className="space-y-3">
            <h4 className="text-md font-medium text-gray-700">With Icons</h4>
            <InputField
              label="Search"
              placeholder="Search items..."
              leftIcon={<PlusIcon />}
              rightIcon={<TrashIcon />}
              variant="md"
              tooltipContent="Input with both icons"
              helperText="Left and right icons"
            />
          </div>

          {/* Different Input Types */}
          <div className="space-y-3">
            <h4 className="text-md font-medium text-gray-700">Email Type</h4>
            <InputField
              label="Email Address"
              placeholder="user@example.com"
              type="email"
              variant="md"
              tooltipContent="Email input type"
              helperText="Enter valid email"
            />
          </div>
        </div>
      </div>
    </div>
  ),
};

export const FormExample: Story = {
  render: () => (
    <form className="w-96 space-y-6 rounded-lg bg-gray-50 p-6">
      <h2 className="mb-4 text-xl font-semibold text-gray-900">
        User Registration
      </h2>

      <InputField
        label="First Name"
        placeholder="Enter your first name"
        required
        variant="md"
      />

      <InputField
        label="Last Name"
        placeholder="Enter your last name"
        required
        variant="md"
      />

      <InputField
        label="Email Address"
        placeholder="user@example.com"
        type="email"
        required
        helperText="We'll use this email for account verification"
        variant="md"
      />

      <InputField
        label="Password"
        placeholder="Create a strong password"
        type="password"
        required
        tooltipContent="Password must be at least 8 characters long and include uppercase, lowercase, numbers, and special characters"
        tooltipPosition="right"
        variant="md"
      />

      <InputField
        label="Phone Number"
        placeholder="+1 (555) 123-4567"
        type="tel"
        helperText="Optional: We'll only use this for account recovery"
        variant="md"
      />
    </form>
  ),
};

export const InteractiveExample: Story = {
  render: (args) => {
    const [value, setValue] = useState("");
    const [state, setState] = useState<
      "default" | "pressed" | "filled" | "error"
    >("default");

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setState("pressed");
      args.onFocus?.(e); // Call the mocked function if defined
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setState(value ? "filled" : "default");
      args.onBlur?.(e); // Call the mocked function if defined
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      setValue(e.target.value);
      setState(e.target.value ? "filled" : "pressed");
      args.onChange?.(e); // Call the mocked function if defined
    };

    return (
      <div className="w-96 p-6">
        <h3 className="mb-4 text-lg font-semibold">Interactive Input Field</h3>
        <InputField
          {...args}
          label="Interactive Field"
          placeholder="Click to focus, type to fill"
          value={value}
          state={state}
          tooltipContent="This input demonstrates automatic state changes based on user interaction"
          helperText="Caption updates based on state"
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          variant="md"
        />
        <div className="mt-4 text-sm text-gray-600">
          <p>
            Current state: <strong>{state}</strong>
          </p>
          <p>
            Current value: <strong>"{value}"</strong>
          </p>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText("Interactive Field");

    // 1. Focus the input
    await userEvent.click(input);
    await expect(args.onFocus).toHaveBeenCalledTimes(1);
    await expect(canvas.getByText("pressed")).toBeInTheDocument();

    // 2. Type into the input
    await userEvent.type(input, "test");
    await expect(args.onChange).toHaveBeenCalledTimes(4);
    await expect(input).toHaveValue("test");
    await expect(canvas.getByText("filled")).toBeInTheDocument(); // State becomes 'filled' while typing

    // 3. Blur the input
    await userEvent.tab(); // Tabbing away from the input will trigger blur
    await expect(args.onBlur).toHaveBeenCalledTimes(1);
    await expect(canvas.getByText("filled")).toBeInTheDocument(); // State remains 'filled' because it has value
  },
};

export const ValidationStates: Story = {
  render: () => (
    <div className="w-96 space-y-4">
      <InputField
        label="Valid Input"
        placeholder="This input is valid"
        value="john.doe@example.com"
        state="filled"
        helperText="Email format is correct"
        variant="md"
      />

      <InputField
        label="Invalid Input"
        placeholder="This input has an error"
        value="invalid-email"
        state="error"
        errorMessage="Please enter a valid email address"
        variant="md"
      />

      <InputField
        label="Disabled Input"
        placeholder="This input is disabled"
        value="Cannot edit"
        disabled={true}
        variant="md"
      />
    </div>
  ),
};

export const ReadOnlyExample: Story = {
  args: {
    label: "Read Only Field",
    value: "This value cannot be changed",
    readOnly: true,
    helperText: "This field is read-only for security reasons",
    variant: "md",
  },
};

// SMALL VARIANT DESIGN SHOWCASE
export const SmallVariantDesign: Story = {
  render: () => (
    <div className="space-y-8 p-8">
      <h3 className="text-lg font-semibold">Small Variant Design</h3>
      <div className="space-y-6">
        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Default State with Tooltip
          </h4>
          <InputField
            label="Label"
            placeholder="Placeholder"
            variant="sm"
            tooltipContent="This is the info tooltip for the small variant"
            helperText="Caption"
            leftIcon={<PlusIcon />}
            rightIcon={<TrashIcon />}
          />
        </div>

        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Filled State
          </h4>
          <InputField
            label="Label"
            value="Input value"
            variant="sm"
            state="filled"
            tooltipContent="Small variant with filled content"
            helperText="Caption"
            leftIcon={<PlusIcon />}
            rightIcon={<TrashIcon />}
          />
        </div>

        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Error State
          </h4>
          <InputField
            label="Label"
            placeholder="Placeholder"
            variant="sm"
            state="error"
            tooltipContent="Error state for small variant"
            errorMessage="Error message caption"
            leftIcon={<PlusIcon />}
            rightIcon={<TrashIcon />}
          />
        </div>

        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Without Icons
          </h4>
          <InputField
            label="Label"
            placeholder="Placeholder"
            variant="sm"
            tooltipContent="Small variant without icons"
            helperText="Caption"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Showcase of the small variant design with specific styling requirements including w-64 width, inline-flex layout, and proper icon sizing.",
      },
    },
  },
};

// MEDIUM VARIANT DESIGN SHOWCASE
export const MediumVariantDesign: Story = {
  render: () => (
    <div className="space-y-8 p-8">
      <h3 className="text-lg font-semibold">Medium Variant Design</h3>
      <div className="space-y-6">
        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Default State with Tooltip
          </h4>
          <InputField
            label="Label"
            placeholder="Placeholder"
            variant="md"
            tooltipContent="This is the info tooltip for the medium variant"
            helperText="Caption"
            leftIcon={<PlusIcon />}
            rightIcon={<TrashIcon />}
          />
        </div>

        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Filled State
          </h4>
          <InputField
            label="Label"
            value="Input value"
            variant="md"
            state="filled"
            tooltipContent="Medium variant with filled content"
            helperText="Caption"
            leftIcon={<PlusIcon />}
            rightIcon={<TrashIcon />}
          />
        </div>

        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Error State
          </h4>
          <InputField
            label="Label"
            placeholder="Placeholder"
            variant="md"
            state="error"
            tooltipContent="Error state for medium variant"
            errorMessage="Error message caption"
            leftIcon={<PlusIcon />}
            rightIcon={<TrashIcon />}
          />
        </div>

        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Without Icons
          </h4>
          <InputField
            label="Label"
            placeholder="Placeholder"
            variant="md"
            tooltipContent="Medium variant without icons"
            helperText="Caption"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Showcase of the medium variant design with specific styling requirements including w-64 width, inline-flex layout, gap-1 spacing, and proper icon sizing.",
      },
    },
  },
};

// LARGE VARIANT DESIGN SHOWCASE
export const LargeVariantDesign: Story = {
  render: () => (
    <div className="space-y-8 p-8">
      <h3 className="text-lg font-semibold">Large Variant Design</h3>
      <div className="space-y-6">
        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Default State with Tooltip
          </h4>
          <InputField
            label="Label"
            placeholder="Placeholder"
            variant="lg"
            tooltipContent="This is the info tooltip for the large variant"
            helperText="Caption"
            leftIcon={<PlusIcon />}
            rightIcon={<TrashIcon />}
          />
        </div>

        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Filled State
          </h4>
          <InputField
            label="Label"
            value="Input value"
            variant="lg"
            state="filled"
            tooltipContent="Large variant with filled content"
            helperText="Caption"
            leftIcon={<PlusIcon />}
            rightIcon={<TrashIcon />}
          />
        </div>

        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Error State
          </h4>
          <InputField
            label="Label"
            placeholder="Placeholder"
            variant="lg"
            state="error"
            tooltipContent="Error state for large variant"
            errorMessage="Error message caption"
            leftIcon={<PlusIcon />}
            rightIcon={<TrashIcon />}
          />
        </div>

        <div>
          <h4 className="mb-4 text-sm font-medium text-gray-700">
            Without Icons
          </h4>
          <InputField
            label="Label"
            placeholder="Placeholder"
            variant="lg"
            tooltipContent="Large variant without icons"
            helperText="Caption"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Showcase of the large variant design with specific styling requirements including w-64 width, inline-flex layout, gap-1 spacing, px-4 padding, py-4 input padding, and centered label alignment.",
      },
    },
  },
};

// INTERACTIVE STATE DEMO
export const InteractiveStateDemo: Story = {
  render: () => (
    <div className="w-96 space-y-8">
      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold text-gray-800">
          Interactive State Management Demo
        </h3>
        <p className="text-secondary-text text-sm">
          Try clicking on the input fields and typing text to see automatic
          state changes:
          <br />
          • Click input → "pressed" state (border + shadow)
          <br />
          • Type text and click away → "filled" state (no border, same as
          default)
          <br />• Click away → returns to appropriate state
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-gray-700">Basic Input</span>
          <InputField
            label="Auto-State Field"
            placeholder="Click me and type something..."
            variant="md"
            helperText="This field automatically manages pressed/filled states"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-gray-700">With Icons</span>
          <InputField
            label="Search Field"
            placeholder="Search with auto-states..."
            variant="md"
            leftIcon={<PlusIcon />}
            rightIcon={<TrashIcon />}
            helperText="Icons also respond to state changes"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-gray-700">Pre-filled</span>
          <InputField
            label="Pre-filled Field"
            placeholder="This won't show..."
            defaultValue="I have initial content"
            variant="md"
            helperText="Starts in 'filled' state due to initial value"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-gray-700">
            Error State (Manual)
          </span>
          <InputField
            label="Error Field"
            placeholder="Error state overrides auto-states"
            variant="md"
            state="error"
            errorMessage="Manual error state is always respected"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-gray-700">
            Disabled (Manual)
          </span>
          <InputField
            label="Disabled Field"
            placeholder="Can't interact with this"
            variant="md"
            disabled={true}
            helperText="Manual disabled state prevents interaction"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the automatic state management feature where input fields automatically switch to 'pressed' state when focused and 'filled' state when they contain text. Manual states like 'error' and 'disabled' are always respected.",
      },
    },
  },
};

// SEARCH BAR EXAMPLE
export const SearchBar: Story = {
  render: (args) => {
    const [value, setValue] = useState("");
    return (
      <InputField
        {...args}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        ariaLabelClearButton="Clear search input"
      />
    );
  },
  args: {
    placeholder: "Search by project name",
    rightIcon: <SearchIcon />,
    variant: "md",
    state: "default",
    type: "search",
    className: "w-full",
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        story:
          "A full-width search bar with SearchIcon and no label - perfect for search functionality.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-full p-4">
        <Story />
      </div>
    ),
  ],
};

// STYLE CUSTOMIZATION EXAMPLES
export const StyleCustomization: Story = {
  render: () => (
    <div className="space-y-8 p-8">
      <h3 className="text-xl font-semibold">Style Customization Examples</h3>
      <p className="text-sm text-gray-600">
        Use <code className="rounded bg-gray-100 px-1">customStyles</code> for
        common modifications or{" "}
        <code className="rounded bg-gray-100 px-1">styleOverrides</code> for
        advanced control.
      </p>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Custom Width */}
        <div className="space-y-3">
          <h4 className="text-md font-medium text-gray-700">Custom Width</h4>
          <InputField
            label="Full Width Input"
            placeholder="This input spans full width"
            fullWidth={true}
            variant="md"
            helperText="Using fullWidth={true} prop"
          />
          <InputField
            label="Narrow Input"
            placeholder="Narrow width"
            customStyles={{ width: "w-32" }}
            variant="md"
            helperText="Using customStyles={{ width: 'w-32' }}"
          />
        </div>

        {/* Custom Padding */}
        <div className="space-y-3">
          <h4 className="text-md font-medium text-gray-700">Custom Padding</h4>
          <InputField
            label="Extra Padding"
            placeholder="More spacious input"
            customStyles={{ padding: "px-6" }}
            variant="md"
            helperText="Using customStyles={{ padding: 'px-6' }}"
          />
          <InputField
            label="Minimal Padding"
            placeholder="Compact input"
            customStyles={{ padding: "px-2" }}
            variant="md"
            helperText="Using customStyles={{ padding: 'px-2' }}"
          />
        </div>

        {/* Custom Border Radius */}
        <div className="space-y-3">
          <h4 className="text-md font-medium text-gray-700">
            Custom Border Radius
          </h4>
          <InputField
            label="Sharp Corners"
            placeholder="No border radius"
            customStyles={{ borderRadius: "rounded-none" }}
            variant="md"
            helperText="Using customStyles={{ borderRadius: 'rounded-none' }}"
          />
          <InputField
            label="Very Rounded"
            placeholder="Extra rounded"
            customStyles={{ borderRadius: "rounded-full" }}
            variant="md"
            helperText="Using customStyles={{ borderRadius: 'rounded-full' }}"
          />
        </div>

        {/* Custom Background & Border */}
        <div className="space-y-3">
          <h4 className="text-md font-medium text-gray-700">Custom Colors</h4>
          <InputField
            label="Custom Background"
            placeholder="Light blue background"
            customStyles={{
              background: "bg-blue-50",
              border: "border border-blue-200",
            }}
            variant="md"
            helperText="Custom background and border colors"
          />
          <InputField
            label="Dark Theme"
            placeholder="Dark background"
            customStyles={{
              background: "bg-gray-800",
              border: "border border-gray-600",
            }}
            styleOverrides={{
              input: "text-white placeholder:text-gray-400",
            }}
            variant="md"
            helperText="Dark theme styling"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showcasing the style override props including width, padding, borderRadius, background, and border customization.",
      },
    },
  },
};

export const AccessibilityFeatures: Story = {
  render: () => (
    <div className="space-y-8 p-8">
      <h3 className="text-xl font-semibold">Accessibility Features</h3>

      <div className="space-y-6">
        {/* ARIA Labels */}
        <div>
          <h4 className="text-md mb-3 font-medium text-gray-700">
            Custom ARIA Labels
          </h4>
          <InputField
            label="Search Products"
            placeholder="Type to search..."
            type="search"
            tooltipContent="Advanced search with filters available"
            ariaLabelTooltipButton="Show advanced search options and filters"
            ariaLabelClearButton="Clear current search query"
            variant="md"
            helperText="Search with custom ARIA labels for accessibility"
          />
        </div>

        {/* Search with Clear Functionality */}
        <div>
          <h4 className="text-md mb-3 font-medium text-gray-700">
            Search with Clear Button
          </h4>
          <SearchFieldWithClear />
        </div>

        {/* Required Field with Tooltip */}
        <div>
          <h4 className="text-md mb-3 font-medium text-gray-700">
            Required Field with Detailed Tooltip
          </h4>
          <InputField
            label="API Key"
            placeholder="Enter your API key"
            required
            tooltipContent="Your API key must be exactly 32 characters long and contain only alphanumeric characters. You can find this in your account settings under API Access."
            ariaLabelTooltipButton="Show detailed information about API key requirements and location"
            variant="md"
            helperText="Required for API authentication"
          />
        </div>

        {/* Error State with ARIA */}
        <div>
          <h4 className="text-md mb-3 font-medium text-gray-700">
            Error State with Accessibility
          </h4>
          <InputField
            label="Email Verification"
            placeholder="user@example.com"
            value="invalid-email"
            state="error"
            errorMessage="Please enter a valid email address. The format should be user@domain.com"
            tooltipContent="Email address is used for account verification and important notifications"
            ariaLabelTooltipButton="Learn more about why we need your email address"
            type="email"
            variant="md"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showcasing accessibility features including custom ARIA labels, search functionality with clear button, and proper error state handling.",
      },
    },
  },
};

// Helper component for search with clear functionality
const SearchFieldWithClear: React.FC = () => {
  const [searchValue, setSearchValue] = useState("Example search query");

  return (
    <InputField
      label="Product Search"
      placeholder="Search products..."
      type="search"
      value={searchValue}
      onChange={(e) => setSearchValue(e.target.value)}
      leftIcon={<SearchIcon />}
      ariaLabelClearButton="Clear search query"
      ariaLabelTooltipButton="Search help and tips"
      tooltipContent="Use keywords to find products. You can search by name, category, or SKU."
      variant="md"
      helperText="Clear button appears automatically when typing"
    />
  );
};

// New stories showcasing the refactored prop structure

export const CustomStylesShowcase: Story = {
  render: () => (
    <div className="w-full max-w-md space-y-6">
      <h3 className="text-lg font-semibold text-gray-800">
        Custom Styles Examples
      </h3>

      {/* Using customStyles for common modifications */}
      <div className="space-y-4">
        <h4 className="text-md font-medium text-gray-700">
          Using customStyles
        </h4>

        <InputField
          label="Custom Border Radius"
          placeholder="Rounded input"
          customStyles={{
            borderRadius: "rounded-2xl",
            background: "bg-blue-50",
            border: "border-2 border-blue-300",
          }}
          helperText="Custom borderRadius, background, and border"
        />

        <InputField
          label="Custom Padding & Width"
          placeholder="Spacious input"
          customStyles={{
            padding: "px-6 py-4",
            width: "w-80",
          }}
          helperText="Custom padding and width"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing how to use the new `customStyles` prop for common style modifications.",
      },
    },
  },
};

export const StyleOverridesShowcase: Story = {
  render: () => (
    <div className="w-full max-w-md space-y-6">
      <h3 className="text-lg font-semibold text-gray-800">
        Style Overrides Examples
      </h3>

      {/* Using styleOverrides for advanced customization */}
      <div className="space-y-4">
        <h4 className="text-md font-medium text-gray-700">
          Using styleOverrides
        </h4>

        <InputField
          label="Complete Custom Styling"
          placeholder="Fully customized"
          styleOverrides={{
            container: "w-full gap-3",
            inputContainer:
              "border-2 border-blue-300 rounded-xl bg-blue-50 px-6",
            labelContainer: "justify-center",
            input: "text-purple-800 placeholder:text-purple-500 font-semibold",
          }}
          helperText="Complete custom styling with gradients"
        />

        <InputField
          label="Dark Theme Advanced"
          placeholder="Advanced dark styling"
          styleOverrides={{
            inputContainer: "bg-gray-900 border border-gray-600 rounded-lg",
            input: "text-white placeholder:text-gray-400",
            captionContainer: "text-gray-300",
          }}
          customStyles={{
            borderRadius: "rounded-lg",
          }}
          helperText="Combining styleOverrides with customStyles"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing how to use the new `styleOverrides` prop for advanced customization of specific component parts.",
      },
    },
  },
};

export const FullWidthExamples: Story = {
  render: () => (
    <div className="w-full space-y-6">
      <h3 className="text-lg font-semibold text-gray-800">
        Full Width Examples
      </h3>

      <div className="space-y-4">
        <InputField
          label="Default Width"
          placeholder="Default container width"
          helperText="Uses default w-64 width"
        />

        <InputField
          label="Full Width"
          placeholder="Takes full container width"
          fullWidth={true}
          helperText="Using fullWidth={true} prop"
        />

        <InputField
          label="Custom Width with customStyles"
          placeholder="Custom width via customStyles"
          customStyles={{ width: "w-96" }}
          helperText="Using customStyles={{ width: 'w-96' }}"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing different width options: default, fullWidth prop, and custom width via customStyles.",
      },
    },
  },
};

export const MigrationGuide: Story = {
  render: () => (
    <div className="w-full max-w-4xl space-y-8">
      <h3 className="text-xl font-bold text-gray-800">
        Migration Guide: Old vs New Props
      </h3>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Before */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-red-600">
            ❌ Before (Old Props)
          </h4>
          <div className="rounded-lg bg-red-50 p-4">
            <pre className="text-xs whitespace-pre-wrap text-red-800">
              {`// Old way (no longer works)
<InputField
  label="Email"
  containerClassName="w-full"
  inputContainerClassName="border-2"
  width="w-full"
  borderRadius="rounded-xl"
  background="bg-blue-50"
  border="border-blue-300"
  padding="px-6"
/>`}
            </pre>
          </div>
        </div>

        {/* After */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-green-600">
            ✅ After (New Props)
          </h4>
          <div className="rounded-lg bg-green-50 p-4">
            <pre className="text-xs whitespace-pre-wrap text-green-800">
              {`// New way
<InputField
  label="Email"
  fullWidth={true}
  customStyles={{
    borderRadius: "rounded-xl",
    background: "bg-blue-50",
    border: "border-2 border-blue-300",
    padding: "px-6"
  }}
/>

<InputField
  label="Email"
  styleOverrides={{
    container: "w-full",
    inputContainer: "border-2 border-blue-300 rounded-xl bg-blue-50 px-6"
  }}
/>`}
            </pre>
          </div>
        </div>
      </div>

      {/* Live Examples */}
      <div className="space-y-6">
        <h4 className="text-lg font-semibold text-gray-700">Live Examples</h4>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <h5 className="font-medium text-gray-600">
              Using customStyles (Recommended)
            </h5>
            <InputField
              label="Email Address"
              placeholder="Enter your email"
              fullWidth={true}
              customStyles={{
                borderRadius: "rounded-xl",
                background: "bg-blue-50",
                border: "border-2 border-blue-300",
                padding: "px-6",
              }}
              helperText="Clean and readable approach"
            />
          </div>

          <div className="space-y-3">
            <h5 className="font-medium text-gray-600">
              Using styleOverrides (Advanced)
            </h5>
            <InputField
              label="Email Address"
              placeholder="Enter your email"
              styleOverrides={{
                container: "w-full",
                inputContainer:
                  "border-2 border-blue-300 rounded-xl bg-blue-50",
                inputWrapper: "px-6",
                input: "font-medium",
              }}
              helperText="Maximum control over styling"
            />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Migration guide showing how to convert from old prop structure to the new customStyles and styleOverrides approach.",
      },
    },
  },
};

// CUSTOM STYLES EXAMPLES SECTION
export const WithWhiteBackground: Story = {
  args: {
    label: "White Background",
    placeholder: "This input has a white background",
    customStyles: {
      background: "bg-white",
    },
    helperText: "Input with custom background color",
  },
};

export const WithCustomHoverEffect: Story = {
  args: {
    label: "Hover Effect",
    placeholder: "Hover over me to see custom effect",
    customStyles: {
      background: "bg-white",
      hoverStyles: {
        backgroundColor: "#F3F4F6", // Light gray on hover
        borderColor: "#D1D5DB",
      },
    },
    helperText: "Input with custom hover effect",
  },
};

export const WithCustomFocusEffect: Story = {
  args: {
    label: "Focus Effect",
    placeholder: "Click to see custom focus effect",
    customStyles: {
      background: "bg-white",
      focusStyles: {
        borderColor: "#10B981", // Green border instead of blue
        shadowColor: "rgba(16, 185, 129, 0.4)", // Green shadow
      },
    },
    helperText: "Input with custom focus effect",
  },
};

export const FullyCustomizedInput: Story = {
  args: {
    label: "Fully Customized",
    placeholder: "Custom background, hover, and focus",
    customStyles: {
      background: "bg-white",
      borderRadius: "rounded-xl", // More rounded corners
      hoverStyles: {
        backgroundColor: "#F3F4F6",
        borderColor: "#D1D5DB",
      },
      focusStyles: {
        borderColor: "#10B981",
        shadowColor: "rgba(16, 185, 129, 0.4)",
      },
    },
    helperText: "Input with fully customized styling",
  },
};

// Compare default to custom
export const CompareCustomStyles: Story = {
  render: () => (
    <div className="w-96 space-y-8">
      <div className="space-y-4">
        <h3 className="text-sm font-medium">Default Styles</h3>
        <InputField
          label="Default Input"
          placeholder="Default styling"
          helperText="Standard input appearance"
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-medium">White Background</h3>
        <InputField
          label="Custom Background"
          placeholder="White background"
          customStyles={{
            background: "bg-white",
          }}
          helperText="Input with white background"
        />
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-medium">Custom Hover and Focus</h3>
        <InputField
          label="Interactive States"
          placeholder="Hover and focus for effects"
          customStyles={{
            background: "bg-white",
            hoverStyles: {
              backgroundColor: "#F3F4F6",
              borderColor: "#D1D5DB",
            },
            focusStyles: {
              borderColor: "#10B981",
              shadowColor: "rgba(16, 185, 129, 0.4)",
            },
          }}
          helperText="Hover for gray, focus for green"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing how to use the new customStyles props for hover and focus effects with CSS variables and React state (no dangerouslySetInnerHTML).",
      },
    },
  },
};
