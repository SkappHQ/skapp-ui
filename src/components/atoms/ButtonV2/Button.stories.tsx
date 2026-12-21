import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Button";
import React from "react";
import { fn, expect, userEvent, within } from "storybook/test";
import {
  ArrowRightIcon,
  PlusIcon,
  DownloadIcon,
  TrashIcon,
  CloseIcon,
} from "../../../icons";

const iconMap = {
  None: null,
  ArrowRight: <ArrowRightIcon />,
  Plus: <PlusIcon />,
  Download: <DownloadIcon />,
  Trash: <TrashIcon />,
  Close: <CloseIcon />,
};

const meta: Meta<typeof Button> = {
  title: "Components/Atoms/ButtonV2",
  component: Button,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "New Button component with updated specifications. All sizes use 8px border-radius. Large: Inter 16px Medium, 16px 32px padding. Medium: Inter 14px Medium, 12px 20px padding. Small: Inter 12px Medium, 8px 20px padding. Field: Inter 14px Regular, 41px height like a small Dropdown, 16px horizontal padding.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "secondary", "tertiary", "error", "line", "boolean"],
      description: "The visual style variant of the button",
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg", "field"],
      description:
        "Size of the button — lg (16px/32px), md (12px/20px), sm (8px/20px) padding, field (41px height, same as a small Dropdown)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the button is disabled",
    },
    isFullWidth: {
      control: { type: "boolean" },
      description: "Whether the button takes full width",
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
    isLoading: {
      control: { type: "boolean" },
      description: "Shows a spinner and disables the button while loading",
    },
    isSelected: {
      control: { type: "boolean" },
      description: "On/off state of the boolean variant",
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
    "aria-label": {
      control: { type: "text" },
      description: "ARIA label for accessibility",
    },
  },
  render: ({ icon, ...args }) => {
    const iconElement =
      typeof icon === "string" ? iconMap[icon as keyof typeof iconMap] : icon;
    return <Button {...args} icon={iconElement || undefined} />;
  },
  args: {
    onClick: fn(),
    disabled: false,
    isLoading: false,
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// ─── Primary ────────────────────────────────────────────────────────────────

export const PrimaryLarge: Story = {
  args: {
    variant: "primary",
    size: "lg",
    children: "Button",
    type: "button",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    await expect(button).toBeInTheDocument();
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const PrimaryMedium: Story = {
  args: {
    variant: "primary",
    size: "md",
    children: "Button",
    type: "button",
  },
};

export const PrimarySmall: Story = {
  args: {
    variant: "primary",
    size: "sm",
    children: "Button",
    type: "button",
  },
};

// ─── Secondary ──────────────────────────────────────────────────────────────

export const SecondaryLarge: Story = {
  args: { variant: "secondary", size: "lg", children: "Button" },
};

export const SecondaryMedium: Story = {
  args: { variant: "secondary", size: "md", children: "Button" },
};

export const SecondarySmall: Story = {
  args: { variant: "secondary", size: "sm", children: "Button" },
};

// ─── Tertiary ───────────────────────────────────────────────────────────────

export const TertiaryLarge: Story = {
  args: { variant: "tertiary", size: "lg", children: "Button" },
};

export const TertiaryMedium: Story = {
  args: { variant: "tertiary", size: "md", children: "Button" },
};

export const TertiarySmall: Story = {
  args: { variant: "tertiary", size: "sm", children: "Button" },
};

export const TertiaryField: Story = {
  args: { variant: "tertiary", size: "field", children: "Button" },
};

// ─── Error ──────────────────────────────────────────────────────────────────

export const ErrorLarge: Story = {
  args: { variant: "error", size: "lg", children: "Button" },
};

export const ErrorMedium: Story = {
  args: { variant: "error", size: "md", children: "Button" },
};

export const ErrorSmall: Story = {
  args: { variant: "error", size: "sm", children: "Button" },
};

// ─── Boolean ────────────────────────────────────────────────────────────────

export const BooleanOff: Story = {
  args: { variant: "boolean", size: "md", children: "Button" },
};

export const BooleanOn: Story = {
  args: {
    variant: "boolean",
    size: "md",
    children: "Button",
    isSelected: true,
  },
};

export const BooleanToggle: Story = {
  args: { variant: "boolean", size: "md", children: "Button" },
  render: ({ icon: _icon, isSelected: _isSelected, ...args }) => {
    const [isSelected, setIsSelected] = React.useState(false);
    return (
      <Button
        {...args}
        isSelected={isSelected}
        icon={<ArrowRightIcon />}
        onClick={() => setIsSelected((prev) => !prev)}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.unhover(button);
    button.blur();
  },
};

export const BooleanDisabled: Story = {
  render: () => (
    <div className="flex items-center gap-4 p-4">
      <Button variant="boolean" size="md" disabled>
        Off
      </Button>
      <Button variant="boolean" size="md" isSelected disabled>
        On
      </Button>
    </div>
  ),
};

export const BooleanAllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-4">
      {(["lg", "md", "sm"] as const).map((size) => (
        <div key={size} className="flex items-center gap-4">
          <Button variant="boolean" size={size}>
            Off
          </Button>
          <Button variant="boolean" size={size} isSelected>
            On
          </Button>
        </div>
      ))}
    </div>
  ),
};

export const BooleanRatingScale: Story = {
  render: () => {
    const [rating, setRating] = React.useState<number | null>(null);
    return (
      <div
        role="group"
        aria-label="Rating"
        className="flex w-[40rem] gap-2 p-4"
      >
        {[1, 2, 3, 4].map((value) => (
          <Button
            key={value}
            variant="boolean"
            size="md"
            isSelected={rating === value}
            isFullWidth
            hasMinWidth={false}
            onClick={() => setRating(value)}
          >
            {value}
          </Button>
        ))}
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const options = within(canvas.getByRole("group")).getAllByRole("button");
    await expect(options).toHaveLength(4);
    for (const option of options) {
      await expect(option).toHaveAttribute("aria-pressed", "false");
    }
  },
};

// ─── Disabled ───────────────────────────────────────────────────────────────

export const DisabledLarge: Story = {
  args: { variant: "primary", size: "lg", children: "Button", disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    await expect(button).toBeDisabled();
  },
};

export const DisabledMedium: Story = {
  args: { variant: "primary", size: "md", children: "Button", disabled: true },
};

export const DisabledSmall: Story = {
  args: { variant: "primary", size: "sm", children: "Button", disabled: true },
};

// ─── Loading ────────────────────────────────────────────────────────────────

export const LoadingPrimary: Story = {
  args: {
    variant: "primary",
    size: "md",
    children: "Loading...",
    isLoading: true,
  },
};

export const LoadingAllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center gap-4">
        <span className="w-16 text-sm text-gray-500">Large</span>
        <Button variant="primary" size="lg" isLoading>
          Saving
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 text-sm text-gray-500">Medium</span>
        <Button variant="primary" size="md" isLoading>
          Saving
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 text-sm text-gray-500">Small</span>
        <Button variant="primary" size="sm" isLoading>
          Saving
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 text-sm text-gray-500">Field</span>
        <Button variant="primary" size="field" isLoading>
          Saving
        </Button>
      </div>
    </div>
  ),
};

// ─── With Icon ──────────────────────────────────────────────────────────────

export const WithIconEnd: Story = {
  args: {
    variant: "primary",
    size: "md",
    children: "Button",
    icon: <ArrowRightIcon />,
    iconPosition: "end",
  },
};

export const WithIconStart: Story = {
  args: {
    variant: "primary",
    size: "md",
    children: "Button",
    icon: <PlusIcon />,
    iconPosition: "start",
  },
};

// ─── All Sizes ──────────────────────────────────────────────────────────────

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex items-center gap-4">
        <span className="w-16 text-sm text-gray-500">Large</span>
        <Button variant="primary" size="lg">
          Button
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 text-sm text-gray-500">Medium</span>
        <Button variant="primary" size="md">
          Button
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 text-sm text-gray-500">Small</span>
        <Button variant="primary" size="sm">
          Button
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <span className="w-16 text-sm text-gray-500">Field</span>
        <Button variant="primary" size="field">
          Button
        </Button>
      </div>
    </div>
  ),
};

// ─── All Variants ────────────────────────────────────────────────────────────

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4 p-4">
      <Button variant="primary" size="md">
        Primary
      </Button>
      <Button variant="secondary" size="md">
        Secondary
      </Button>
      <Button variant="tertiary" size="md">
        Tertiary
      </Button>
      <Button variant="error" size="md">
        Error
      </Button>
      <Button variant="line" size="md">
        Line
      </Button>
      <Button variant="boolean" size="md" isSelected>
        Boolean
      </Button>
      <Button variant="primary" size="md" disabled>
        Disabled
      </Button>
    </div>
  ),
};
