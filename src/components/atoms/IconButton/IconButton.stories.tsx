import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "storybook/test";
import IconButton from "./IconButton";
import {
  PlusIcon,
  TrashIcon,
  DownloadIcon,
  ArrowRightIcon,
} from "../../../icons";

const meta: Meta<typeof IconButton> = {
  title: "Components/Atoms/IconButton",
  component: IconButton,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    icon: {
      control: false,
      description: "Icon element to display in the button",
    },
    disabled: {
      control: "boolean",
      description: "Whether the button is disabled",
    },
    onClick: {
      action: "clicked",
      description: "Function called when button is clicked",
    },
    variant: {
      control: "select",
      options: [
        "default",
        "outlined",
        "tertiary",
        "floating",
        "transparent",
        "no-background",
      ],
      description: "Visual variant of the button",
    },
    size: {
      control: "select",
      options: ["md", "base", "lg"],
      description: "Size of the rounded button: 36px, 40px or 48px",
    },
    shape: {
      control: "select",
      options: ["default", "rounded", "square"],
      description: "Shape of the button (controls border radius)",
    },
    badge: {
      control: "object",
      description: "Badge configuration with count and visibility",
    },
    isRounded: {
      control: "boolean",
      description: "Whether the button should be rounded",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: <PlusIcon />,
    "aria-label": "Add item",
    onClick: fn(), // Replace action with jest.fn()
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test initial state
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();
    await expect(button).toHaveAttribute("type", "button");

    // Test click interaction
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    // Test multiple clicks
    await userEvent.click(button);
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(3);
  },
};

export const Disabled: Story = {
  args: {
    icon: <PlusIcon />,
    disabled: true,
    "aria-label": "Add item (disabled)",
    onClick: fn(), // Replace action with jest.fn()
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test disabled state
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("disabled");

    // Test that click doesn't work when disabled
    await expect(args.onClick).not.toHaveBeenCalled();
    await userEvent.click(button);

    // Test that keyboard interaction doesn't work when disabled
    await userEvent.keyboard("{Enter}");
    await userEvent.keyboard(" ");
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Outlined: Story = {
  args: {
    icon: <PlusIcon />,
    variant: "outlined",
    "aria-label": "Add item (outlined)",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test initial state
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();
    await expect(button).toHaveAttribute("type", "button");

    // Test click interaction
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    // Test that button has the outlined styling
    await expect(button).toHaveClass("bg-primary-background");
    await expect(button).toHaveClass("border-primary-accent");
  },
};

export const OutlinedDisabled: Story = {
  args: {
    icon: <PlusIcon />,
    variant: "outlined",
    disabled: true,
    "aria-label": "Add item (outlined, disabled)",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test disabled state
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("disabled");

    // Test that click doesn't work when disabled
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Tertiary: Story = {
  args: {
    icon: <PlusIcon />,
    variant: "tertiary",
    "aria-label": "Add item (tertiary)",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test initial state
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();
    await expect(button).toHaveAttribute("type", "button");

    // Test click interaction
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();

    // Test that button has the tertiary styling
    await expect(button).toHaveClass("bg-tertiary-background");
  },
};

export const TertiaryDisabled: Story = {
  args: {
    icon: <PlusIcon />,
    variant: "tertiary",
    disabled: true,
    "aria-label": "Add item (tertiary, disabled)",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test disabled state
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("disabled");

    // Test that click doesn't work when disabled
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Floating: Story = {
  args: {
    icon: <PlusIcon />,
    variant: "floating",
    shape: "rounded",
    size: "base",
    "aria-label": "Add item (floating)",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    await expect(button).toBeEnabled();
    await expect(button).toHaveClass("bg-white");
    await expect(button).toHaveClass("shadow-md");
    await expect(button).toHaveClass("h-10");
    await expect(button).toHaveClass("w-10");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const FloatingDisabled: Story = {
  args: {
    icon: <PlusIcon />,
    variant: "floating",
    shape: "rounded",
    size: "base",
    disabled: true,
    "aria-label": "Add item (floating, disabled)",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Transparent: Story = {
  args: {
    icon: <PlusIcon />,
    variant: "transparent",
    shape: "square",
    "aria-label": "Add item (transparent)",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test initial state
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();
    await expect(button).toHaveAttribute("type", "button");

    // Test click interaction
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();

    // Test that button has the transparent styling (transparent until hover)
    await expect(button).toHaveClass("bg-transparent");
    await expect(button).toHaveClass("border-secondary-accent");
    await expect(button).toHaveClass("hover:bg-tertiary-background");
  },
};

export const TransparentDisabled: Story = {
  args: {
    icon: <PlusIcon />,
    variant: "transparent",
    disabled: true,
    "aria-label": "Add item (transparent, disabled)",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test disabled state
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("disabled");

    // Test that click doesn't work when disabled
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const Rounded: Story = {
  args: {
    icon: <PlusIcon />,
    shape: "rounded",
    "aria-label": "Add item (rounded)",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test initial state
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();
    await expect(button).toHaveAttribute("type", "button");

    // Test click interaction
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();

    // Test that button has the rounded shape styling
    await expect(button).toHaveClass("rounded-full");
    await expect(button).toHaveClass("h-9");
    await expect(button).toHaveClass("w-9");
  },
};

export const RoundedBase: Story = {
  args: {
    icon: <PlusIcon />,
    shape: "rounded",
    size: "base",
    "aria-label": "Add item (rounded, base size)",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    await expect(button).toHaveClass("rounded-full");
    await expect(button).toHaveClass("h-10");
    await expect(button).toHaveClass("w-10");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const WithTrashIcon: Story = {
  args: {
    icon: <TrashIcon />,
    "aria-label": "Delete item",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test accessibility attributes
    await expect(button).toHaveAttribute("aria-label", "Delete item");
    await expect(button).toBeVisible();

    // Test that button is keyboard accessible
    await userEvent.tab();
    await expect(button).toHaveFocus();

    // Test that button has proper role
    await expect(button).toHaveAttribute("role", "button");
  },
};

export const WithDownloadIcon: Story = {
  args: {
    icon: <DownloadIcon />,
    "aria-label": "Download item",
    onClick: fn(), // Replace action with jest.fn()
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test hover state
    await userEvent.hover(button);
    await expect(button).toHaveClass(/hover/); // Assuming your component has hover classes

    // Test unhover
    await userEvent.unhover(button);
  },
};

export const WithArrowIcon: Story = {
  args: {
    icon: <ArrowRightIcon />,
    "aria-label": "Navigate right",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test focus and blur
    await userEvent.click(button);
    await expect(button).toHaveFocus();

    await userEvent.tab();
    await expect(button).not.toHaveFocus();
  },
};

export const WithBadge: Story = {
  args: {
    icon: <PlusIcon />,
    badge: { count: 3 },
    isRounded: false,
    "aria-label": "Add item with notifications",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    const badge = canvas.getByText("3");

    // Test that both button and badge are present
    await expect(button).toBeInTheDocument();
    await expect(badge).toBeInTheDocument();

    // Test badge styling
    await expect(badge.parentElement).toHaveClass("bg-primary-text");
    await expect(badge.parentElement).toHaveClass("rounded-2xl");

    // Test button functionality with badge
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const WithBadgeOutlined: Story = {
  args: {
    icon: <PlusIcon />,
    badge: { count: 12 },
    variant: "outlined",
    "aria-label": "Add item with notifications (outlined)",
    onClick: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    const badge = canvas.getByText("12");

    // Test that both elements are present
    await expect(button).toBeInTheDocument();
    await expect(badge).toBeInTheDocument();

    // Test outlined button styling with badge
    await expect(button).toHaveClass("bg-primary-background");
    await expect(button).toHaveClass("border-primary-accent");
  },
};

export const WithBadgeHighCount: Story = {
  args: {
    icon: <PlusIcon />,
    badge: { count: 150 },
    "aria-label": "Add item with many notifications",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const badge = canvas.getByText("99+");

    // Test that high counts are capped at 99+
    await expect(badge).toBeInTheDocument();
    await expect(badge).toHaveTextContent("99+");
  },
};

export const WithBadgeHidden: Story = {
  args: {
    icon: <PlusIcon />,
    badge: { count: 5, show: false },
    "aria-label": "Add item with hidden badge",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");

    // Test that button is present but badge is not
    await expect(button).toBeInTheDocument();
    await expect(canvas.queryByText("5")).not.toBeInTheDocument();
  },
};

export const WithBadgeAutoOutlined: Story = {
  args: {
    icon: <PlusIcon />,
    badge: { count: 3 },
    variant: "default", // Will automatically switch to outlined
    "aria-label": "Add item with auto-outlined styling",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    const badge = canvas.getByText("3");

    // Test that both button and badge are present
    await expect(button).toBeInTheDocument();
    await expect(badge).toBeInTheDocument();

    // Test that button automatically has outlined styling when badge is present
    await expect(button).toHaveClass("bg-primary-background");
    await expect(button).toHaveClass("border-primary-accent");

    // Test button functionality
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalled();
  },
};

export const WithBadgeDisabled: Story = {
  args: {
    icon: <PlusIcon />,
    badge: { count: 7 },
    disabled: true,
    "aria-label": "Add item with badge (disabled)",
    onClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button");
    const badge = canvas.getByText("7");

    // Test that both elements are present
    await expect(button).toBeInTheDocument();
    await expect(badge).toBeInTheDocument();

    // Test that button is disabled but badge still shows
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">Default</span>
        <IconButton
          icon={<PlusIcon />}
          aria-label="Add item"
          data-testid="add-button"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">With Badge</span>
        <IconButton
          icon={<PlusIcon />}
          badge={{ count: 3 }}
          aria-label="Add item with badge"
          data-testid="add-button-badge"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">Tertiary</span>
        <IconButton
          icon={<PlusIcon />}
          aria-label="Add item tertiary"
          variant="tertiary"
          data-testid="add-button-tertiary"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">Transparent</span>
        <IconButton
          icon={<PlusIcon />}
          aria-label="Add item transparent"
          variant="transparent"
          shape="square"
          data-testid="add-button-transparent"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">Outlined</span>
        <IconButton
          icon={<PlusIcon />}
          aria-label="Edit item"
          variant="outlined"
          data-testid="edit-button-outlined"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">Outlined + Badge</span>
        <IconButton
          icon={<PlusIcon />}
          badge={{ count: 25 }}
          aria-label="Edit item with badge"
          variant="outlined"
          data-testid="edit-button-outlined-badge"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">Square shape</span>
        <IconButton
          icon={<PlusIcon />}
          aria-label="Add item square"
          shape="square"
          data-testid="add-button-square"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">Rounded shape</span>
        <IconButton
          icon={<PlusIcon />}
          aria-label="Add item rounded"
          shape="rounded"
          data-testid="add-button-rounded"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">Disabled</span>
        <IconButton
          icon={<PlusIcon />}
          aria-label="Add item"
          disabled
          data-testid="add-button-disabled"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">Disabled + Badge</span>
        <IconButton
          icon={<PlusIcon />}
          badge={{ count: 8 }}
          aria-label="Add item with badge"
          disabled
          data-testid="add-button-disabled-badge"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">High Count</span>
        <IconButton
          icon={<TrashIcon />}
          badge={{ count: 999 }}
          aria-label="Delete with many notifications"
          data-testid="delete-button-high-count"
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <span className="text-sm font-medium">Different Icons</span>
        <div className="flex gap-2">
          <IconButton
            icon={<DownloadIcon />}
            badge={{ count: 2 }}
            aria-label="Download"
            data-testid="download-button-badge"
          />
          <IconButton
            icon={<ArrowRightIcon />}
            badge={{ count: 1 }}
            aria-label="Navigate"
            data-testid="navigate-button-badge"
          />
        </div>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Test that all main buttons are present
    const addButton = canvas.getByTestId("add-button");
    const addButtonBadge = canvas.getByTestId("add-button-badge");
    const editButtonOutlined = canvas.getByTestId("edit-button-outlined");
    const editButtonOutlinedBadge = canvas.getByTestId(
      "edit-button-outlined-badge",
    );
    const addButtonDisabled = canvas.getByTestId("add-button-disabled");
    const addButtonDisabledBadge = canvas.getByTestId(
      "add-button-disabled-badge",
    );
    const deleteButtonHighCount = canvas.getByTestId(
      "delete-button-high-count",
    );
    const addButtonSquare = canvas.getByTestId("add-button-square");
    const addButtonRounded = canvas.getByTestId("add-button-rounded");
    const addButtonTransparent = canvas.getByTestId("add-button-transparent");

    await expect(addButton).toBeInTheDocument();
    await expect(addButtonBadge).toBeInTheDocument();
    await expect(editButtonOutlined).toBeInTheDocument();
    await expect(editButtonOutlinedBadge).toBeInTheDocument();
    await expect(addButtonDisabled).toBeInTheDocument();
    await expect(addButtonDisabledBadge).toBeInTheDocument();
    await expect(deleteButtonHighCount).toBeInTheDocument();

    // Test shape styling
    await expect(addButtonSquare).toHaveClass("rounded-lg");
    await expect(addButtonRounded).toHaveClass("rounded-full");

    // Test transparent variant styling (transparent until hover)
    await expect(addButtonTransparent).toHaveClass("bg-transparent");
    await expect(addButtonTransparent).toHaveClass("border-secondary-accent");

    // Test disabled states
    await expect(addButtonDisabled).toBeDisabled();
    await expect(addButtonDisabledBadge).toBeDisabled();

    // Test auto-outlined styling when badge is present
    await expect(addButtonBadge).toHaveClass("bg-primary-background");
    await expect(addButtonBadge).toHaveClass("border-primary-accent");

    // Test outlined variant styling
    await expect(editButtonOutlined).toHaveClass("bg-primary-background");
    await expect(editButtonOutlined).toHaveClass("border-primary-accent");

    // Test badge content
    await expect(canvas.getByText("3")).toBeInTheDocument(); // Badge with auto-outlined
    await expect(canvas.getByText("25")).toBeInTheDocument(); // Outlined badge
    await expect(canvas.getByText("8")).toBeInTheDocument(); // Disabled badge
    await expect(canvas.getByText("99+")).toBeInTheDocument(); // High count badge

    // Test that badges are properly styled
    const badge3 = canvas.getByText("3");
    const badge25 = canvas.getByText("25");
    const badge8 = canvas.getByText("8");
    const badge99Plus = canvas.getByText("99+");

    await expect(badge3.parentElement).toHaveClass("bg-primary-text");
    await expect(badge25.parentElement).toHaveClass("bg-primary-text");
    await expect(badge8.parentElement).toHaveClass("bg-primary-text");
    await expect(badge99Plus.parentElement).toHaveClass("bg-primary-text");
  },
};
