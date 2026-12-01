import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import Dropdown from "./Dropdown";
import { fn } from "storybook/test";
import {
  PlusIcon,
  DownloadIcon,
  TrashIcon,
  CloseIcon,
  SearchIcon,
  InfoIcon,
} from "../../../icons";
import Label from "../../atoms/Label/Label";

// Sample options for stories
const basicOptions = [
  { id: "1", label: "Option 1", value: "option1" },
  { id: "2", label: "Option 2", value: "option2" },
  { id: "3", label: "Option 3", value: "option3" },
  { id: "4", label: "Disabled Option", value: "disabled", disabled: true },
];

const iconOptions = [
  { id: "1", label: "Download", value: "download", icon: <DownloadIcon /> },
  { id: "2", label: "Search", value: "search", icon: <SearchIcon /> },
  { id: "3", label: "Add New", value: "add", icon: <PlusIcon /> },
  { id: "4", label: "Delete", value: "delete", icon: <TrashIcon /> },
  { id: "5", label: "Close", value: "close", icon: <CloseIcon /> },
];

const roleOptions = [
  { id: "1", label: "Administrator", value: "admin" },
  { id: "2", label: "Editor", value: "editor" },
  { id: "3", label: "Viewer", value: "viewer" },
  { id: "4", label: "Guest", value: "guest" },
];

// JSX Content Options with custom label components
const jsxContentOptions = [
  {
    id: "1",
    label: (
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
            <span className="text-sm font-medium text-blue-600">UP</span>
          </div>
          <div>
            <div className="font-medium text-gray-900">User Profile</div>
            <div className="text-xs text-gray-500">Manage your account</div>
          </div>
        </div>
        <span className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
          Active
        </span>
      </div>
    ),
    value: "profile",
  },
  {
    id: "2",
    label: (
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100">
            <span className="text-sm font-medium text-gray-600">ST</span>
          </div>
          <div>
            <div className="font-medium text-gray-900">Settings</div>
            <div className="text-xs text-gray-500">Preferences & config</div>
          </div>
        </div>
        <span className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-800">
          Updated
        </span>
      </div>
    ),
    value: "settings",
  },
  {
    id: "3",
    label: (
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
            <span className="text-sm font-medium text-purple-600">HC</span>
          </div>
          <div>
            <div className="font-medium text-gray-900">Help Center</div>
            <div className="text-xs text-gray-500">Support & documentation</div>
          </div>
        </div>
        <span className="rounded-full bg-yellow-100 px-2 py-1 text-xs text-yellow-800">
          New
        </span>
      </div>
    ),
    value: "help",
  },
  {
    id: "4",
    label: (
      <div className="flex w-full items-center justify-between opacity-50">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-100">
            <span className="text-sm font-medium text-red-600">LO</span>
          </div>
          <div>
            <div className="font-medium text-gray-900">Logout</div>
            <div className="text-xs text-gray-500">Sign out of account</div>
          </div>
        </div>
        <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">
          Disabled
        </span>
      </div>
    ),
    value: "logout",
    disabled: true,
  },
];

// Options using Label components
const labelComponentOptions = [
  {
    id: "1",
    label: (
      <div className="flex w-full items-center justify-between">
        <span className="font-medium">High Priority</span>
        <Label backgroundColor="bg-red-100" textColor="text-red-800">
          Urgent
        </Label>
      </div>
    ),
    value: "high",
  },
  {
    id: "2",
    label: (
      <div className="flex w-full items-center justify-between">
        <span className="font-medium">Medium Priority</span>
        <Label backgroundColor="bg-yellow-100" textColor="text-yellow-800">
          Normal
        </Label>
      </div>
    ),
    value: "medium",
  },
  {
    id: "3",
    label: (
      <div className="flex w-full items-center justify-between">
        <span className="font-medium">Low Priority</span>
        <Label backgroundColor="bg-green-100" textColor="text-green-800">
          Minor
        </Label>
      </div>
    ),
    value: "low",
  },
  {
    id: "4",
    label: (
      <div className="flex w-full items-center justify-between">
        <span className="font-medium">Feature Request</span>
        <Label backgroundColor="bg-blue-100" textColor="text-blue-800">
          Enhancement
        </Label>
      </div>
    ),
    value: "feature",
  },
  {
    id: "5",
    label: (
      <div className="flex w-full items-center justify-between">
        <span className="font-medium">Bug Report</span>
        <Label backgroundColor="bg-purple-100" textColor="text-purple-800">
          Issue
        </Label>
      </div>
    ),
    value: "bug",
  },
];

// Status options with multiple labels
const statusOptionsWithLabels = [
  {
    id: "1",
    label: (
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-medium">Active Project</span>
        </div>
        <div className="flex gap-1">
          <Label
            backgroundColor="bg-green-100"
            textColor="text-green-800"
            className="text-xs"
          >
            Live
          </Label>
          <Label
            backgroundColor="bg-blue-100"
            textColor="text-blue-800"
            className="text-xs"
          >
            v2.1
          </Label>
        </div>
      </div>
    ),
    value: "active",
  },
  {
    id: "2",
    label: (
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-medium">Development</span>
        </div>
        <div className="flex gap-1">
          <Label
            backgroundColor="bg-yellow-100"
            textColor="text-yellow-800"
            className="text-xs"
          >
            Beta
          </Label>
          <Label
            backgroundColor="bg-purple-100"
            textColor="text-purple-800"
            className="text-xs"
          >
            v3.0
          </Label>
        </div>
      </div>
    ),
    value: "development",
  },
  {
    id: "3",
    label: (
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-medium">Maintenance</span>
        </div>
        <div className="flex gap-1">
          <Label
            backgroundColor="bg-orange-100"
            textColor="text-orange-800"
            className="text-xs"
          >
            Limited
          </Label>
          <Label
            backgroundColor="bg-gray-100"
            textColor="text-gray-800"
            className="text-xs"
          >
            v1.5
          </Label>
        </div>
      </div>
    ),
    value: "maintenance",
  },
  {
    id: "4",
    label: (
      <div className="flex w-full items-center justify-between opacity-50">
        <div className="flex items-center gap-2">
          <span className="font-medium">Archived</span>
        </div>
        <div className="flex gap-1">
          <Label
            backgroundColor="bg-gray-100"
            textColor="text-gray-600"
            className="text-xs"
          >
            Deprecated
          </Label>
        </div>
      </div>
    ),
    value: "archived",
    disabled: true,
  },
];

// Grouped options for demonstrating group functionality
const groupedOptions = [
  {
    id: "group-fruits",
    groupHeader: (
      <div className="text-secondary-text font-family-sans body3 px-4 pt-2">
        Fruits
      </div>
    ),
    options: [
      {
        id: "1",
        label: <span className="text-black">Apple</span>,
        value: "apple",
        icon: <SearchIcon />,
      },
      {
        id: "2",
        label: <span className="text-black">Banana</span>,
        value: "banana",
        icon: <SearchIcon />,
      },
      {
        id: "3",
        label: <span className="text-black">Orange</span>,
        value: "orange",
        icon: <SearchIcon />,
      },
      {
        id: "4",
        label: <span className="text-black">Grapes</span>,
        value: "grapes",
        icon: <SearchIcon />,
      },
    ],
  },
  {
    id: "group-vegetables",
    groupHeader: (
      <div className="text-secondary-text font-family-sans body3 px-4 pt-2">
        Vegetables
      </div>
    ),
    options: [
      {
        id: "5",
        label: <span className="text-black">Carrot</span>,
        value: "carrot",
        icon: <DownloadIcon />,
      },
      {
        id: "6",
        label: <span className="text-black">Lettuce</span>,
        value: "lettuce",
        icon: <DownloadIcon />,
      },
      {
        id: "7",
        label: <span className="text-black">Tomato</span>,
        value: "tomato",
        icon: <DownloadIcon />,
      },
      {
        id: "8",
        label: <span className="text-black">Cucumber</span>,
        value: "cucumber",
        icon: <DownloadIcon />,
      },
    ],
  },
  {
    id: "group-dairy",
    groupHeader: (
      <div className="text-secondary-text font-family-sans body3 px-4 pt-2">
        Dairy Products
      </div>
    ),
    options: [
      {
        id: "9",
        label: <span className="text-black">Milk</span>,
        value: "milk",
        icon: <PlusIcon />,
      },
      {
        id: "10",
        label: <span className="text-black">Cheese</span>,
        value: "cheese",
        icon: <PlusIcon />,
      },
      {
        id: "11",
        label: <span className="text-black">Yogurt</span>,
        value: "yogurt",
        icon: <PlusIcon />,
      },
      {
        id: "12",
        label: <span className="text-black">Butter</span>,
        value: "butter",
        icon: <PlusIcon />,
        disabled: true,
      },
    ],
  },
];

const meta: Meta<typeof Dropdown> = {
  title: "Components/Molecules/Dropdown",
  component: Dropdown,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A versatile dropdown component with primary (label, caption, tooltip) and secondary (chip style) variants.",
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
        "primary-error",
        "primary-disabled",
        "secondary-error",
        "secondary-disabled",
        "jsx-content",
      ],
      description: "Visual style variant of the dropdown",
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md"],
      description:
        "Size of the trigger, options and no-options text: 'md' (default, 16px/400) or 'sm' (14px/400, defaults trigger height to 41px)",
    },
    position: {
      control: { type: "select" },
      options: ["bottom", "top", "left", "right"],
      description: "Position of the dropdown menu relative to the trigger",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text when no option is selected",
    },
    width: {
      control: { type: "text" },
      description: "Width of the dropdown",
    },
    className: {
      control: { type: "text" },
      description:
        "Additional CSS classes for styling (use for border radius: rounded-lg, rounded-full)",
    },
    label: {
      control: { type: "text" },
      description: "Label text (only for primary variant)",
    },
    required: {
      control: { type: "boolean" },
      description: "Whether the field is required",
    },
    errorMessage: {
      control: { type: "text" },
      description: "Error message to display (for error variants)",
    },
    helperText: {
      control: { type: "text" },
      description: "Helper text to display (caption, only for primary variant)",
    },
    tooltipContent: {
      control: { type: "text" },
      description:
        "Tooltip content to display next to the label or trigger. If provided, tooltip will be shown.",
    },
    tooltipPosition: {
      control: { type: "select" },
      options: ["top", "bottom", "left", "right"],
      description:
        "Position of the tooltip relative to the info icon (default: 'top')",
    },
    noOptionsText: {
      control: { type: "text" },
      description: "Text to display when there are no options available",
    },
    loading: {
      control: { type: "boolean" },
      description:
        "Show spinner loader in the dropdown menu while options are being loaded",
    },
    hideArrowIcon: {
      control: { type: "boolean" },
      description: "Hide the dropdown arrow icon from the trigger button",
    },
    height: {
      control: { type: "text" },
      description:
        "Custom height for the dropdown trigger (overrides default min-h-12/max-h-12)",
    },
    padding: {
      control: { type: "text" },
      description: "Custom padding for the dropdown trigger",
    },
    menuWidth: {
      control: { type: "text" },
      description:
        "Width of the dropdown menu: 'match' (match trigger width), 'content' (fit widest option), or any CSS width string (e.g. '300px', '20rem') for a custom width",
    },
    hideMenu: {
      control: { type: "boolean" },
      description:
        "Hide the dropdown menu entirely for static display of selected value only",
    },
    scrollToSelected: {
      control: { type: "boolean" },
      description:
        "Scroll the selected option into the centre of the menu when it opens (default: false)",
    },
    ariaLabel: {
      control: { type: "text" },
      description:
        "ARIA label for the dropdown trigger button for screen readers",
    },
    ariaLabelTooltipButton: {
      control: { type: "text" },
      description:
        "ARIA label for the tooltip button for screen reader accessibility",
    },
    icon: {
      control: { type: "object" },
      description:
        "Icon to display before the selected value text in the trigger",
    },
    onChange: {
      action: "changed",
      description: "Callback when an option is selected",
    },
  },
  args: {
    onChange: fn(),
    options: basicOptions,
    placeholder: "Select an option",
    variant: "primary",
    size: "md",
    width: "auto",
    className: "",
    label: "",
    errorMessage: "",
    helperText: "",
    tooltipContent: "",
    tooltipPosition: "top",
    noOptionsText: "",
    loading: false,
    hideArrowIcon: false,
    height: "",
    padding: "px-4 py-3",
    menuWidth: "match",
    hideMenu: false,
    scrollToSelected: false,
    ariaLabel: "",
    ariaLabelTooltipButton: "More information",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// PRIMARY VARIANT STORIES (label, caption, tooltip)
export const PrimaryDefault: Story = {
  args: {
    variant: "primary",
    label: "Default Dropdown",
    options: basicOptions,
    padding: "px-4 py-3",
    width: "auto",
    position: "bottom",
    placeholder: "Select an option",
    required: false,
    errorMessage: "",
    helperText: "",
    tooltipContent: "",
    tooltipPosition: "top",
    noOptionsText: "No options available",
    hideArrowIcon: false,
    ariaLabelTooltipButton: "More information about this dropdown",
    ariaLabel: "Select an option from the dropdown list",
    icon: <InfoIcon />,
    onChange: fn(),
    menuWidth: "match",
  },
  parameters: {
    docs: {
      description: {
        story: "Primary dropdown with all props included for reference.",
      },
    },
  },
};

export const PrimaryDisabled: Story = {
  args: {
    ...PrimaryDefault.args,
    variant: "primary-disabled",
    placeholder: "Select an option",
    ariaLabel: "Disabled dropdown selection",
  },
  parameters: {
    docs: {
      description: {
        story: "Primary variant: disabled state.",
      },
    },
  },
};

export const PrimaryError: Story = {
  args: {
    ...PrimaryDefault.args,
    variant: "primary-error",
    errorMessage: "Please select an action.",
    placeholder: "Select an option",
    ariaLabel:
      "Select an option from the dropdown list - required field with error",
  },
  parameters: {
    docs: {
      description: {
        story: "Primary variant: error state.",
      },
    },
  },
};

export const DefaultDisabled: Story = {
  args: {
    variant: "primary-disabled",
    options: basicOptions,
    value: "option1",
    placeholder: "Select an option",
    ariaLabel: "Disabled dropdown with selected option",
  },
  parameters: {
    docs: {
      description: {
        story: "Disabled dropdown showing the selected state.",
      },
    },
  },
};

// WITH-ICON VARIANT STORIES
export const WithIcon: Story = {
  args: {
    variant: "primary",
    options: iconOptions,
    icon: <SearchIcon />,
    placeholder: "Select an action",
    ariaLabel: "Select an action from the list of available options",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dropdown with icon support, showing icons in both trigger and options.",
      },
    },
  },
};

// WITH-LABEL VARIANT STORIES
export const WithLabel: Story = {
  args: {
    variant: "primary",
    options: roleOptions,
    label: "User Role",
    placeholder: "Select a role",
    ariaLabel: "Select user role from available options",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dropdown with label, designed for form usage with standard input styling.",
      },
    },
  },
};

export const WithLabelRequired: Story = {
  args: {
    variant: "primary",
    options: roleOptions,
    label: "User Role",
    required: true,
    placeholder: "Select a role",
    ariaLabel: "Required: Select user role from available options",
  },
  parameters: {
    docs: {
      description: {
        story: "Required dropdown with label showing asterisk indicator.",
      },
    },
  },
};

export const WithLabelError: Story = {
  args: {
    variant: "primary-error",
    options: roleOptions,
    label: "User Role",
    required: true,
    errorMessage: "Please select a role",
    placeholder: "Select a role",
    ariaLabel:
      "Required user role selection - please fix error and select a role",
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown with label in error state.",
      },
    },
  },
};

export const WithLabelHelperText: Story = {
  args: {
    variant: "primary",
    options: roleOptions,
    label: "User Role",
    helperText: "Choose the appropriate role for this user",
    placeholder: "Select a role",
    ariaLabel: "Select user role - choose the appropriate role for this user",
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown with label and helper text.",
      },
    },
  },
};

export const WithLabelAndIcon: Story = {
  args: {
    variant: "primary",
    options: iconOptions,
    label: "Action",
    icon: <InfoIcon />,
    placeholder: "Select an action",
    ariaLabel: "Select an action from the available options",
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown with label that also supports icons.",
      },
    },
  },
};

export const WithLabelAndTooltip: Story = {
  args: {
    variant: "primary",
    options: roleOptions,
    label: "User Role",
    placeholder: "Select a role",
    tooltipContent:
      "This determines the user's permissions and access level in the system",
    tooltipPosition: "top",
    ariaLabelTooltipButton: "More information about user roles and permissions",
    ariaLabel: "Select user role - determines permissions and access level",
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown with label and tooltip for additional information.",
      },
    },
  },
};

export const WithLabelRequiredAndTooltip: Story = {
  args: {
    variant: "primary",
    options: roleOptions,
    label: "User Role",
    required: true,
    placeholder: "Select a role",
    tooltipContent: "Required field: Choose the appropriate role for this user",
    tooltipPosition: "top",
    helperText: "This field is required for user registration",
    width: "100%",
    ariaLabelTooltipButton: "More information about required user role field",
    ariaLabel: "Required: Select user role for user registration",
  },
  parameters: {
    docs: {
      description: {
        story: "Required dropdown with label, tooltip, and helper text.",
      },
    },
  },
};

export const WithLabelErrorAndTooltip: Story = {
  args: {
    variant: "primary-error",
    options: roleOptions,
    label: "User Role",
    required: true,
    errorMessage: "Please select a valid role",
    placeholder: "Select a role",
    tooltipContent: "Select from the available user roles",
    tooltipPosition: "top",
    width: "100%",
    ariaLabelTooltipButton: "More information about available user roles",
    ariaLabel:
      "Required user role selection - please fix error and select a valid role",
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown with label in error state, including tooltip.",
      },
    },
  },
};

export const WithLabelTooltipAndIconOptions: Story = {
  args: {
    variant: "primary",
    label: "Action",
    options: [
      { id: "1", label: "Download", value: "download", icon: <DownloadIcon /> },
      { id: "2", label: "Search", value: "search", icon: <SearchIcon /> },
      { id: "3", label: "Add New", value: "add", icon: <PlusIcon /> },
      { id: "4", label: "Delete", value: "delete", icon: <TrashIcon /> },
      { id: "5", label: "Close", value: "close", icon: <CloseIcon /> },
    ],
    icon: <InfoIcon />,
    tooltipContent: "Select an action to perform. Each option has an icon.",
    tooltipPosition: "top",
    placeholder: "Select an action",
    width: "100%",
    ariaLabelTooltipButton:
      "More information about available actions with icons",
    ariaLabel: "Select an action to perform from the list of available options",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Primary dropdown with label, tooltip, and icon in the trigger, and each option also has its own icon.",
      },
    },
  },
};

// ADDITIONAL STORIES FOR TOOLTIP POSITION
export const TooltipPositionTop: Story = {
  args: {
    variant: "primary",
    label: "Tooltip Top",
    options: roleOptions,
    tooltipContent: "Tooltip shown above the info icon.",
    ariaLabelTooltipButton: "More information about tooltip positioning above",
    tooltipPosition: "top",
    placeholder: "Select a role",
    ariaLabel: "Select a role - tooltip positioned above",
  },
  parameters: {
    docs: {
      description: {
        story: "Tooltip appears above the info icon (top).",
      },
    },
  },
};

export const TooltipPositionBottom: Story = {
  args: {
    variant: "primary",
    label: "Tooltip Bottom",
    options: roleOptions,
    ariaLabelTooltipButton: "More information about tooltip positioning below",
    tooltipContent: "Tooltip shown below the info icon.",
    tooltipPosition: "bottom",
    placeholder: "Select a role",
    ariaLabel: "Select a role - tooltip positioned below",
  },
  parameters: {
    docs: {
      description: {
        story: "Tooltip appears below the info icon (bottom).",
      },
    },
  },
};

export const TooltipPositionLeft: Story = {
  args: {
    variant: "primary",
    label: "Tooltip Left",
    options: roleOptions,
    tooltipContent: "Tooltip shown to the left of the info icon.",
    tooltipPosition: "left",
    ariaLabelTooltipButton:
      "More information about tooltip positioning to the left",
    placeholder: "Select a role",
    ariaLabel: "Select a role - tooltip positioned to the left",
  },
  parameters: {
    docs: {
      description: {
        story: "Tooltip appears to the left of the info icon (left).",
      },
    },
  },
};

export const TooltipPositionRight: Story = {
  args: {
    variant: "primary",
    label: "Tooltip Right",
    options: roleOptions,
    tooltipContent: "Tooltip shown to the right of the info icon.",
    tooltipPosition: "right",
    ariaLabelTooltipButton:
      "More information about tooltip positioning to the right",
    placeholder: "Select a role",
    ariaLabel: "Select a role - tooltip positioned to the right",
  },
  parameters: {
    docs: {
      description: {
        story: "Tooltip appears to the right of the info icon (right).",
      },
    },
  },
};

// POSITION STORIES
export const PositionBottom: Story = {
  args: {
    variant: "primary",
    label: "Dropdown (Bottom)",
    options: basicOptions,
    position: "bottom",
    placeholder: "Bottom placement (default)",
    ariaLabelTooltipButton: "More information about bottom positioning",
    width: "220px",
    ariaLabel: "Select an option - dropdown menu appears below",
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown menu appears below the trigger (default).",
      },
    },
  },
};

export const PositionTop: Story = {
  args: {
    variant: "primary",
    label: "Dropdown (Top)",
    options: basicOptions,
    position: "top",
    placeholder: "Top placement",
    ariaLabelTooltipButton: "More information about top positioning",
    width: "220px",
    ariaLabel: "Select an option - dropdown menu appears above",
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown menu appears above the trigger.",
      },
    },
  },
};

export const PositionLeft: Story = {
  args: {
    variant: "primary",
    label: "Dropdown (Left)",
    options: basicOptions,
    position: "left",
    placeholder: "Left placement",
    ariaLabelTooltipButton: "More information about left positioning",
    width: "220px",
    ariaLabel: "Select an option - dropdown menu appears to the left",
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown menu appears to the left of the trigger.",
      },
    },
  },
};

export const PositionRight: Story = {
  args: {
    variant: "primary",
    label: "Dropdown (Right)",
    options: basicOptions,
    position: "right",
    placeholder: "Right placement",
    ariaLabelTooltipButton: "More information about right positioning",
    width: "220px",
    ariaLabel: "Select an option - dropdown menu appears to the right",
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown menu appears to the right of the trigger.",
      },
    },
  },
};

export const NoPlaceholderExample: Story = {
  args: {
    variant: "primary",
    label: "",
    options: basicOptions,
    placeholder: "",
    width: "220px",
    noOptionsText: "No options",
    ariaLabel: "Select an option from the list",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows a no placeholder and noOptionsText in a non-English language.",
      },
    },
  },
};

export const NoOptionsTextExample: Story = {
  args: {
    variant: "primary",
    label: "",
    options: [],
    placeholder: "Select an option",
    width: "220px",
    noOptionsText: "No options",
    ariaLabel: "No options available to select",
  },
  parameters: {
    docs: {
      description: {
        story: "Shows when there are no options available.",
      },
    },
  },
};

export const PrimaryLoading: Story = {
  args: {
    variant: "primary",
    label: "Loading Dropdown",
    options: [],
    loading: true,
    placeholder: "Loading...",
    noOptionsText: "No options",
    width: "220px",
    ariaLabel: "Loading options, please wait",
  },
  parameters: {
    docs: {
      description: {
        story: "Primary variant with spinner loader when options are loading.",
      },
    },
  },
};

// SECONDARY VARIANT STORIES (chip style, no label/caption/tooltip)
export const SecondaryDefault: Story = {
  args: {
    variant: "secondary",
    options: [
      { id: "1", label: "Download", value: "download", icon: <DownloadIcon /> },
      { id: "2", label: "Search", value: "search", icon: <SearchIcon /> },
      { id: "3", label: "Add New", value: "add", icon: <PlusIcon /> },
      { id: "4", label: "Delete", value: "delete", icon: <TrashIcon /> },
      { id: "5", label: "Close", value: "close", icon: <CloseIcon /> },
    ],
    placeholder: "Select an option",
    width: "auto",
    className: "rounded-full",
    ariaLabel: "Select an action from the available options",
  },
  parameters: {
    docs: {
      description: {
        story: "Secondary variant: chip style, default state.",
      },
    },
  },
};

export const SecondarySmall: Story = {
  args: {
    ...SecondaryDefault.args,
    size: "sm",
    placeholder: "Select an option",
    className: "rounded-full",
    ariaLabel: "Select an action from the available options - compact size",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Secondary variant with size='sm': trigger, option and no-options text render at 14px/400 instead of the default 16px/400, and the trigger defaults to a 41px height.",
      },
    },
  },
};

export const SecondaryPressed: Story = {
  args: {
    ...SecondaryDefault.args,
    value: "download",
    placeholder: "Select an option",
    className: "rounded-full",
    ariaLabel: "Download option selected from action list",
  },
  parameters: {
    docs: {
      description: {
        story: "Secondary variant: pressed state (option selected).",
      },
    },
  },
};

export const SecondaryDisabled: Story = {
  args: {
    ...SecondaryDefault.args,
    variant: "secondary-disabled",
    placeholder: "Select an option",
    className: "rounded-full",
    ariaLabel: "Disabled action selection dropdown",
  },
  parameters: {
    docs: {
      description: {
        story: "Secondary variant: disabled state.",
      },
    },
  },
};

export const SecondaryLoading: Story = {
  args: {
    variant: "secondary",
    options: [],
    loading: true,
    placeholder: "Loading...",
    noOptionsText: "No options",
    width: "220px",
    className: "rounded-full",
    ariaLabel: "Loading action options, please wait",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Secondary variant with spinner loader when options are loading.",
      },
    },
  },
};

// JSX CONTENT VARIANT STORIES (custom JSX elements in options)
export const JsxContentDefault: Story = {
  args: {
    variant: "jsx-content",
    options: jsxContentOptions,
    placeholder: "Select an option",
    width: "320px",
    ariaLabel: "Select from available account actions and settings",
  },
  parameters: {
    docs: {
      description: {
        story:
          "JSX Content variant: allows custom JSX elements in dropdown options with rich content.",
      },
    },
  },
};

export const JsxContentWithLabel: Story = {
  args: {
    variant: "jsx-content",
    options: jsxContentOptions,
    label: "Account Actions",
    placeholder: "Choose an action",
    width: "320px",
    ariaLabel: "Select an account action from the available options",
  },
  parameters: {
    docs: {
      description: {
        story:
          "JSX Content variant with label support, showing rich content options.",
      },
    },
  },
};

export const JsxContentWithHelperText: Story = {
  args: {
    variant: "jsx-content",
    options: jsxContentOptions,
    label: "User Menu",
    placeholder: "Select an option",
    helperText:
      "Choose from the available actions. Some options may be disabled.",
    width: "320px",
    ariaLabel: "Select from user menu options - some may be disabled",
  },
  parameters: {
    docs: {
      description: {
        story: "JSX Content variant with helper text and rich option content.",
      },
    },
  },
};

export const JsxContentSimpleLabels: Story = {
  args: {
    variant: "jsx-content",
    options: [
      {
        id: "1",
        label: (
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-green-400"></div>
            <span className="font-medium">Team Alpha</span>
            <span className="text-xs text-gray-500">(5 members)</span>
          </div>
        ),
        value: "team-alpha",
      },
      {
        id: "2",
        label: (
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-blue-400"></div>
            <span className="font-medium">Team Beta</span>
            <span className="text-xs text-gray-500">(3 members)</span>
          </div>
        ),
        value: "team-beta",
      },
      {
        id: "3",
        label: (
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-purple-400"></div>
            <span className="font-medium">Team Gamma</span>
            <span className="text-xs text-gray-500">(8 members)</span>
          </div>
        ),
        value: "team-gamma",
      },
    ],
    label: "Select Team",
    placeholder: "Choose a team",
    width: "250px",
    ariaLabel: "Select a team from available teams with member counts",
  },
  parameters: {
    docs: {
      description: {
        story:
          "JSX Content variant with simpler custom label components showing team information.",
      },
    },
  },
};

// JSX CONTENT WITH LABEL COMPONENT STORIES
export const JsxContentWithLabelComponent: Story = {
  args: {
    variant: "jsx-content",
    options: labelComponentOptions,
    label: "Task Priority",
    placeholder: "Select priority level",
    width: "300px",
    ariaLabel: "Select task priority level from available priority options",
  },
  parameters: {
    docs: {
      description: {
        story:
          "JSX Content variant using the Label component to show priority levels with color-coded labels.",
      },
    },
  },
};

export const JsxContentWithMultipleLabels: Story = {
  args: {
    variant: "jsx-content",
    options: statusOptionsWithLabels,
    label: "Project Status",
    placeholder: "Choose project status",
    width: "320px",
    ariaLabel: "Select project status and version from available options",
  },
  parameters: {
    docs: {
      description: {
        story:
          "JSX Content variant with multiple Label components per option, showing project status and version info.",
      },
    },
  },
};

export const JsxContentLabelShowcase: Story = {
  render: () => (
    <div className="space-y-6 p-4">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">
          Label Component in Dropdown Options
        </h3>
        <p className="text-sm text-gray-600">
          Examples showing how to use the Label component within dropdown
          options for enhanced visual categorization.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="min-w-[260px] rounded border p-4">
            <h4 className="mb-3 font-medium">Priority Selection</h4>
            <Dropdown
              variant="jsx-content"
              label="Issue Priority"
              options={labelComponentOptions}
              placeholder="Select priority"
              helperText="Choose the appropriate priority level for this issue"
              width="260px"
              ariaLabel="Select issue priority level from available priority options"
            />
          </div>

          <div className="min-w-[260px] rounded border p-4">
            <h4 className="mb-3 font-medium">Project Status</h4>
            <Dropdown
              variant="jsx-content"
              label="Current Status"
              options={statusOptionsWithLabels}
              placeholder="Select status"
              helperText="Current project phase and version"
              width="260px"
              ariaLabel="Select current project status and version information"
            />
          </div>

          <div className="min-w-[260px] rounded border p-4">
            <h4 className="mb-3 font-medium">Custom Trigger with Labels</h4>
            <Dropdown
              variant="jsx-content"
              label="Task Categories"
              options={labelComponentOptions.slice(0, 3)}
              placeholder="Select Category"
              width="260px"
              ariaLabel="Select task category from available categories"
            />
          </div>

          <div className="min-w-[260px] rounded border p-4">
            <h4 className="mb-3 font-medium">Team Assignment</h4>
            <Dropdown
              variant="jsx-content"
              label="Assign to Team"
              options={[
                {
                  id: "1",
                  label: (
                    <div className="flex w-full items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                          <span className="text-sm font-medium text-blue-600">
                            FE
                          </span>
                        </div>
                        <span className="font-medium">Frontend</span>
                      </div>
                      <div className="flex gap-1">
                        <Label
                          backgroundColor="bg-green-100"
                          textColor="text-green-800"
                          className="text-xs"
                        >
                          Available
                        </Label>
                        <Label
                          backgroundColor="bg-blue-100"
                          textColor="text-blue-800"
                          className="text-xs"
                        >
                          5
                        </Label>
                      </div>
                    </div>
                  ),
                  value: "frontend",
                },
                {
                  id: "2",
                  label: (
                    <div className="flex w-full items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                          <span className="text-sm font-medium text-green-600">
                            BE
                          </span>
                        </div>
                        <span className="font-medium">Backend</span>
                      </div>
                      <div className="flex gap-1">
                        <Label
                          backgroundColor="bg-yellow-100"
                          textColor="text-yellow-800"
                          className="text-xs"
                        >
                          Busy
                        </Label>
                        <Label
                          backgroundColor="bg-purple-100"
                          textColor="text-purple-800"
                          className="text-xs"
                        >
                          3
                        </Label>
                      </div>
                    </div>
                  ),
                  value: "backend",
                },
                {
                  id: "3",
                  label: (
                    <div className="flex w-full items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-100">
                          <span className="text-sm font-medium text-purple-600">
                            DO
                          </span>
                        </div>
                        <span className="font-medium">DevOps</span>
                      </div>
                      <div className="flex gap-1">
                        <Label
                          backgroundColor="bg-green-100"
                          textColor="text-green-800"
                          className="text-xs"
                        >
                          Available
                        </Label>
                        <Label
                          backgroundColor="bg-orange-100"
                          textColor="text-orange-800"
                          className="text-xs"
                        >
                          2
                        </Label>
                      </div>
                    </div>
                  ),
                  value: "devops",
                },
              ]}
              placeholder="Select team"
              width="260px"
              ariaLabel="Assign to team - select from available teams with capacity information"
            />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `
**Using Label Components in Dropdown Options**

This example demonstrates various ways to integrate the Label component within dropdown options:

**Features:**
- **Priority Indicators**: Color-coded labels for different priority levels
- **Multiple Labels**: Show multiple pieces of information (status + version)
- **Custom Triggers**: Labels in trigger content for summary information
- **Team Status**: Combine avatars with status and capacity labels
- **Flexible Styling**: Custom colors and text for different contexts

**Label Component Benefits:**
- Consistent styling across the application
- Customizable colors and text
- Small, focused information display
- Perfect for status, priority, and category indicators

**Use Cases:**
- Task/Issue management systems
- Project status tracking
- Team assignment interfaces
- Category and tag selection
- Status and priority workflows
        `,
      },
    },
  },
};

// JSX CONTENT VARIANT EXAMPLES
export const JsxContentExamples: Story = {
  render: () => (
    <div className="space-y-6 p-4">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">JSX Content Variant Examples</h3>
        <p className="text-sm text-gray-600">
          The jsx-content variant allows you to pass custom JSX elements as both
          trigger content and option content, enabling rich, interactive
          dropdown experiences.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded border p-4">
            <h4 className="mb-3 font-medium">Rich User Menu</h4>
            <Dropdown
              variant="jsx-content"
              label="Account"
              options={jsxContentOptions}
              placeholder="Select action"
              width="100%"
              ariaLabel="Select account action from rich user menu options"
            />
          </div>

          <div className="rounded border p-4">
            <h4 className="mb-3 font-medium">Status Indicators</h4>
            <Dropdown
              variant="jsx-content"
              label="Project Status"
              options={[
                {
                  id: "1",
                  label: (
                    <div className="flex w-full items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 animate-pulse rounded-full bg-blue-500"></div>
                        <span>In Progress</span>
                      </div>
                      <span className="text-xs text-blue-600">15 tasks</span>
                    </div>
                  ),
                  value: "in-progress",
                },
                {
                  id: "2",
                  label: (
                    <div className="flex w-full items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-green-500"></div>
                        <span>Completed</span>
                      </div>
                      <span className="text-xs text-green-600">42 tasks</span>
                    </div>
                  ),
                  value: "completed",
                },
                {
                  id: "3",
                  label: (
                    <div className="flex w-full items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
                        <span>On Hold</span>
                      </div>
                      <span className="text-xs text-yellow-600">3 tasks</span>
                    </div>
                  ),
                  value: "on-hold",
                },
              ]}
              placeholder="Select status"
              width="100%"
              ariaLabel="Select project status from available statuses with task counts"
            />
          </div>

          <div className="rounded border p-4">
            <h4 className="mb-3 font-medium">File Browser</h4>
            <Dropdown
              variant="jsx-content"
              label="Recent Files"
              options={[
                {
                  id: "1",
                  label: (
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded bg-red-100">
                        <span className="text-xs font-bold text-red-600">
                          PDF
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">document.pdf</div>
                        <div className="text-xs text-gray-500">
                          2.3 MB • Modified 2 hours ago
                        </div>
                      </div>
                    </div>
                  ),
                  value: "doc-pdf",
                },
                {
                  id: "2",
                  label: (
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-100">
                        <span className="text-xs font-bold text-blue-600">
                          JPG
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">image.jpg</div>
                        <div className="text-xs text-gray-500">
                          1.8 MB • Modified 1 day ago
                        </div>
                      </div>
                    </div>
                  ),
                  value: "img-jpg",
                },
              ]}
              placeholder="Select a file"
              width="100%"
              ariaLabel="Select from recent files with file type and modification details"
            />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: `
**JSX Content Variant Use Cases**

The jsx-content variant is perfect for:

- **Rich User Menus**: Account dropdowns with avatars, status indicators, and additional metadata
- **Custom Triggers**: Completely custom trigger content with complex layouts
- **Status Dropdowns**: Visual status indicators with colors, animations, and counts
- **File/Item Browsers**: File listings with icons, sizes, and timestamps
- **Multi-line Options**: Options with primary and secondary text, descriptions
- **Interactive Elements**: Dropdowns with badges, buttons, or other interactive content

**Key Features:**
- Custom JSX content in both trigger and options
- Maintains full accessibility support
- Supports labels, helper text, and error states
- No dropdown arrow by default (full custom control)
- Flexible width and positioning
        `,
      },
    },
  },
};

// DISABLED STATES
export const DisabledStates: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4">
      <h3 className="text-lg font-semibold">Disabled States</h3>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded border p-4">
          <h4 className="mb-2 font-medium">Secondary Disabled</h4>
          <Dropdown
            variant="secondary-disabled"
            options={iconOptions}
            icon={<SearchIcon />}
            placeholder="Disabled with icon"
            width="100%"
            className="rounded-full"
            ariaLabel="Disabled secondary dropdown with search icon"
          />
        </div>

        <div className="rounded border p-4">
          <h4 className="mb-2 font-medium">Primary Disabled</h4>
          <Dropdown
            variant="primary-disabled"
            label="Disabled Field"
            options={roleOptions}
            placeholder="Select option"
            tooltipContent="This field is currently disabled"
            tooltipPosition="top"
            width="100%"
            ariaLabelTooltipButton="More information about disabled field"
            ariaLabel="Disabled dropdown field - cannot be modified"
          />
        </div>
      </div>

      <div className="rounded border p-4">
        <h4 className="mb-2 font-medium">Primary Selected Value Disabled</h4>
        <Dropdown
          variant="primary-disabled"
          label="Read-only Selection"
          options={roleOptions}
          value="admin"
          tooltipContent="This selection cannot be changed"
          tooltipPosition="top"
          width="100%"
          placeholder="Select an option"
          ariaLabelTooltipButton="More information about read-only selection"
          ariaLabel="Read-only selection dropdown - cannot be changed"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: "Examples of dropdown in disabled state across all variants.",
      },
    },
  },
};

// BORDER RADIUS EXAMPLES
export const BorderRadiusExamples: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4">
      <h3 className="text-lg font-semibold">Border Radius Options</h3>
      <p className="mb-4 text-sm text-gray-600">
        Use the className prop to control border radius: "" (default/sharp),
        "rounded-lg" (rounded), "rounded-full" (pill shape)
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded border p-4">
          <h4 className="mb-2 font-medium">Default (No Border Radius)</h4>
          <Dropdown
            variant="primary"
            label="Default Style"
            options={basicOptions}
            className=""
            placeholder="Select option"
            width="100%"
            ariaLabel="Select option with default border style"
          />
        </div>

        <div className="rounded border p-4">
          <h4 className="mb-2 font-medium">Rounded Corners</h4>
          <Dropdown
            variant="primary"
            label="Rounded Style"
            options={basicOptions}
            className="rounded-lg"
            placeholder="Select option"
            width="100%"
            ariaLabel="Select option with rounded border corners"
          />
        </div>

        <div className="rounded border p-4">
          <h4 className="mb-2 font-medium">Pill Shape</h4>
          <Dropdown
            variant="primary"
            label="Pill Style"
            options={basicOptions}
            className="rounded-full"
            placeholder="Select option"
            width="100%"
            ariaLabel="Select option with pill-shaped border"
          />
        </div>
      </div>

      <div className="mt-6">
        <h4 className="mb-4 font-medium">Secondary Variant Examples</h4>
        <div className="flex flex-wrap gap-4">
          <Dropdown
            variant="secondary"
            options={roleOptions.slice(0, 3)}
            className=""
            placeholder="No radius"
            width="150px"
            ariaLabel="Secondary dropdown with no border radius"
          />
          <Dropdown
            variant="secondary"
            options={roleOptions.slice(0, 3)}
            className="rounded-lg"
            placeholder="Rounded"
            width="150px"
            ariaLabel="Secondary dropdown with rounded corners"
          />
          <Dropdown
            variant="secondary"
            options={roleOptions.slice(0, 3)}
            className="rounded-full"
            placeholder="Pill shape"
            width="150px"
            ariaLabel="Secondary dropdown with pill-shaped border"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing different border radius options using the className prop. Secondary variants typically use rounded-full for a chip-like appearance.",
      },
    },
  },
};

export const HideArrowIconPrimary: Story = {
  args: {
    variant: "primary",
    label: "Custom Dropdown",
    options: iconOptions,
    placeholder: "No arrow icon",
    hideArrowIcon: true,
    width: "250px",
    ariaLabel: "Select an option from custom dropdown without arrow indicator",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Primary dropdown with the arrow icon hidden for a cleaner look.",
      },
    },
  },
};

export const HideArrowIconSecondary: Story = {
  args: {
    variant: "secondary",
    options: [
      { id: "1", label: "Option A", value: "a" },
      { id: "2", label: "Option B", value: "b" },
      { id: "3", label: "Option C", value: "c" },
    ],
    placeholder: "Clean button style",
    hideArrowIcon: true,
    width: "200px",
    className: "rounded-full",
    ariaLabel: "Select an option from clean button-style dropdown",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Secondary dropdown without arrow icon, creating a clean button-like appearance.",
      },
    },
  },
};

export const DynamicMenuPosition: Story = {
  args: {
    variant: "primary",
    options: [
      { id: "1", label: "Option A", value: "a" },
      { id: "2", label: "Option B", value: "b" },
      { id: "3", label: "Option C", value: "c" },
    ],
    placeholder: "Clean button style",
    width: "200px",
    className: "rounded-lg",
    ariaLabel: "Select an option from clean button-style dropdown",
  },
  render: (args) => (
    <div className="flex h-[1500px] flex-col items-center justify-between gap-5 rounded-2xl bg-gray-200 p-4">
      <div className="flex flex-col items-center gap-2">
        <Dropdown {...args} />
        <p>Since there is enough space below, the menu will open downwards.</p>
      </div>
      <div className="flex flex-col items-center gap-2">
        <p className="text-center">
          Scroll the way that there is not enough space below to open the menu.{" "}
          <br />
          Then, the menu will be positioned above the trigger.
        </p>
        <Dropdown {...args} />
        <p>If there is enough space below, the menu will open downwards.</p>
      </div>
      <div className="flex flex-col items-center gap-2">
        <p>
          Since there is not enough space below, the menu will open upwards.
        </p>
        <Dropdown {...args} />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Dropdown with dynamic menu positioning to automatically adjust based on viewport space.",
      },
    },
  },
};

export const GroupedOptions: Story = {
  args: {
    variant: "primary",
    label: "Select Food Item",
    groups: groupedOptions,
    placeholder: "Choose an item",
    width: "300px",
    ariaLabel: "Select a food item from grouped options",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dropdown with grouped options. Items are organized into categories (Fruits, Vegetables, Dairy Products) with group headers. Each group can have its own set of options with icons and disabled states.",
      },
    },
  },
};

// HIDE MENU STORIES
export const HideMenuStaticDisplay: Story = {
  args: {
    variant: "primary",
    label: "Read-Only Selection",
    options: roleOptions,
    value: "admin",
    hideMenu: true,
    width: "300px",
    helperText: "This is a read-only display of the selected value",
    ariaLabel: "Administrator role - read only display",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dropdown with hideMenu enabled. The menu is completely hidden, making it useful for displaying a selected value in a read-only format while maintaining the dropdown styling.",
      },
    },
  },
};

export const HideMenuWithIcon: Story = {
  args: {
    variant: "secondary",
    options: iconOptions,
    value: "download",
    hideMenu: true,
    className: "rounded-full",
    width: "auto",
    ariaLabel: "Download action - display only",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Secondary variant with hideMenu enabled, showing selected value with icon in a chip-like display.",
      },
    },
  },
};

// CUSTOM HEIGHT STORIES
export const CustomHeightTall: Story = {
  args: {
    variant: "primary",
    label: "Tall Dropdown",
    options: basicOptions,
    height: "h-16",
    placeholder: "Select an option",
    helperText: "Custom height of 64px (h-16)",
    width: "300px",
    ariaLabel: "Select an option from tall dropdown",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dropdown with custom height set to h-16 (64px). The height prop allows you to override the default min-h-12/max-h-12 constraint.",
      },
    },
  },
};

export const CustomHeightCompact: Story = {
  args: {
    variant: "primary",
    label: "Compact Dropdown",
    options: basicOptions,
    height: "h-10",
    placeholder: "Select an option",
    helperText: "Custom height of 40px (h-10)",
    width: "300px",
    ariaLabel: "Select an option from compact dropdown",
  },
  parameters: {
    docs: {
      description: {
        story: "Dropdown with custom compact height set to h-10 (40px).",
      },
    },
  },
};

export const CustomHeightWithPadding: Story = {
  args: {
    variant: "secondary",
    options: iconOptions,
    height: "h-14",
    padding: "px-6 py-4",
    placeholder: "Select an action",
    className: "rounded-full",
    width: "auto",
    ariaLabel: "Select an action with custom height and padding",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dropdown with both custom height (h-14) and custom padding (px-6 py-4) for larger touch targets.",
      },
    },
  },
};

export const MenuWidthOptions: Story = {
  render: () => {
    // Long labels highlight how options behave inside each width mode.
    const longLabelOptions = [
      { id: "1", label: "Short", value: "short" },
      {
        id: "2",
        label: "A considerably longer option label that overflows",
        value: "long",
      },
      { id: "3", label: "Medium length option", value: "medium" },
    ];

    return (
      <div className="flex flex-col gap-6 p-4">
        <h3 className="text-lg font-semibold">Menu Width Options</h3>
        <p className="text-sm text-gray-600">
          The <code>menuWidth</code> prop controls the popup width. Options
          always stretch to fill the menu and truncate when they overflow. Open
          each dropdown to compare.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded border p-4">
            <h4 className="mb-2 font-medium">"match" (default)</h4>
            <p className="mb-3 text-xs text-gray-500">
              Popup matches the trigger width — long labels truncate.
            </p>
            <Dropdown
              variant="primary"
              options={longLabelOptions}
              menuWidth="match"
              width="200px"
              placeholder="Match trigger"
              onChange={fn()}
              ariaLabel="Dropdown whose menu matches the trigger width"
            />
          </div>

          <div className="rounded border p-4">
            <h4 className="mb-2 font-medium">"content"</h4>
            <p className="mb-3 text-xs text-gray-500">
              Popup grows to fit the widest option.
            </p>
            <Dropdown
              variant="primary"
              options={longLabelOptions}
              menuWidth="content"
              width="200px"
              placeholder="Fit content"
              onChange={fn()}
              ariaLabel="Dropdown whose menu fits its widest option"
            />
          </div>

          <div className="rounded border p-4">
            <h4 className="mb-2 font-medium">Custom width ("320px")</h4>
            <p className="mb-3 text-xs text-gray-500">
              Popup uses an explicit width, independent of the trigger.
            </p>
            <Dropdown
              variant="primary"
              options={longLabelOptions}
              menuWidth="320px"
              width="200px"
              placeholder="Custom 320px"
              onChange={fn()}
              ariaLabel="Dropdown whose menu uses a custom 320px width"
            />
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates the three menuWidth modes: 'match' (matches the trigger), 'content' (fits the widest option), and a custom CSS width string such as '320px' for an explicit popup width. Options stretch to fill the menu and truncate on overflow.",
      },
    },
  },
};
