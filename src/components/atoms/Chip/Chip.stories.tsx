import type { Meta, StoryObj } from "@storybook/react";
import Chip from "./Chip";
import React, { useState } from "react";
import { fn, expect, userEvent, within } from "storybook/test";
import PlusIcon from "../../../icons/PlusIcon";
import FilterIcon from "../../../icons/FilterIcon";

const meta: Meta<typeof Chip> = {
  title: "Components/Atoms/Chip",
  component: Chip,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Chip component — pill-shaped selectable element with prefix & close icons. Large: 14px font, 12px/16px padding, 41px height. Small: 12px font, 8px/12px padding, 32px height.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["sm", "lg"],
      description: "Size variant — lg (Large) or sm (Small)",
    },
    label: {
      control: { type: "text" },
      description:
        "Content displayed inside the chip — a string or any React node",
    },
    isSelected: {
      control: { type: "boolean" },
      description: "Whether the chip is in selected state",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the chip is disabled",
    },
    onClick: {
      action: "clicked",
      description: "Click event handler",
    },
    onDelete: {
      action: "deleted",
      description: "Delete handler — shows close icon when provided",
    },
    ariaLabel: {
      control: { type: "object" },
      description:
        "Accessible names — `chip` overrides the name of the chip itself (defaults to the visible label), `removeButton` names the close button. Pass localized strings: both icons are `aria-hidden`, so the close button has no name without `removeButton`.",
    },
  },
  args: {
    onClick: fn(),
    onDelete: fn(),
    label: "Chip",
    prefixIcon: <PlusIcon />,
    ariaLabel: { removeButton: "Remove Chip" },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// ─── Large ──────────────────────────────────────────────────────────────────

export const LargeDefault: Story = {
  args: {
    size: "lg",
    label: "Chip",
  },
};

export const LargeSelected: Story = {
  args: {
    size: "lg",
    label: "Chip",
    isSelected: true,
  },
};

export const LargeDisabled: Story = {
  args: {
    size: "lg",
    label: "Chip",
    disabled: true,
  },
};

// ─── Small ──────────────────────────────────────────────────────────────────

export const SmallDefault: Story = {
  args: {
    size: "sm",
    label: "Chip",
  },
};

export const SmallSelected: Story = {
  args: {
    size: "sm",
    label: "Chip",
    isSelected: true,
  },
};

export const SmallDisabled: Story = {
  args: {
    size: "sm",
    label: "Chip",
    disabled: true,
  },
};

// ─── With Custom Prefix Icon ───────────────────────────────────────────────

export const WithCustomPrefixIcon: Story = {
  args: {
    size: "lg",
    label: "Filter",
    prefixIcon: <FilterIcon />,
  },
};

// ─── Without Prefix Icon ───────────────────────────────────────────────────

export const WithoutPrefixIcon: Story = {
  args: {
    size: "lg",
    label: "Chip",
    prefixIcon: undefined,
  },
};

// ─── Without Delete (No Close Icon) ────────────────────────────────────────

export const WithoutDelete: Story = {
  args: {
    size: "lg",
    label: "Chip",
    onDelete: undefined,
  },
};

// ─── Label Only (No Icons) ─────────────────────────────────────────────────

export const LabelOnly: Story = {
  args: {
    size: "lg",
    label: "Chip",
    prefixIcon: undefined,
    onDelete: undefined,
  },
};

// ─── Custom Label Node ─────────────────────────────────────────────────────

export const CustomLabelNode: Story = {
  args: {
    size: "lg",
    label: (
      <span className="flex items-center gap-1">
        Status
        <strong>In Progress</strong>
      </span>
    ),
    prefixIcon: undefined,
    onDelete: undefined,
  },
  parameters: {
    docs: {
      description: {
        story:
          "`label` accepts any React node, not just a string — pass markup when the chip needs mixed content or its own formatting.",
      },
    },
  },
};

// ─── Keyboard Interaction (Enter to select, Delete to deselect) ─────────────

const InteractiveChip = () => {
  const [isSelected, setIsSelected] = useState(false);
  return (
    <Chip
      size="lg"
      label="Chip"
      prefixIcon={<PlusIcon />}
      ariaLabel={{ removeButton: "Clear selection" }}
      isSelected={isSelected}
      onClick={() => setIsSelected(true)}
      onDelete={() => setIsSelected(false)}
    />
  );
};

export const KeyboardInteraction: Story = {
  render: () => <InteractiveChip />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByRole("button", { name: /chip/i });

    // Initially not selected
    await expect(chip).toHaveAttribute("aria-pressed", "false");

    // Focus and press Enter → selects
    chip.focus();
    await userEvent.keyboard("{Enter}");
    await expect(chip).toHaveAttribute("aria-pressed", "true");

    // Press Delete → deselects
    await userEvent.keyboard("{Delete}");
    await expect(chip).toHaveAttribute("aria-pressed", "false");

    // Press Enter again → selects
    await userEvent.keyboard("{Enter}");
    await expect(chip).toHaveAttribute("aria-pressed", "true");

    // Press Backspace → deselects
    await userEvent.keyboard("{Backspace}");
    await expect(chip).toHaveAttribute("aria-pressed", "false");
  },
};

// ─── All States ─────────────────────────────────────────────────────────────

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8 p-6">
      {/* Header */}
      <div className="grid grid-cols-5 items-center gap-8">
        <span />
        <span className="text-center text-sm font-medium text-gray-500">
          Default
        </span>
        <span className="text-center text-sm font-medium text-gray-500">
          Selected
        </span>
        <span className="text-center text-sm font-medium text-gray-500">
          Disabled
        </span>
      </div>

      {/* Large Row */}
      <div className="grid grid-cols-5 items-center gap-8">
        <span className="text-sm font-medium text-gray-500">Large</span>
        <div className="flex justify-center">
          <Chip
            size="lg"
            label="Chip"
            prefixIcon={<PlusIcon />}
            onDelete={() => {}}
          />
        </div>

        <div className="flex justify-center">
          <Chip
            size="lg"
            label="Chip"
            prefixIcon={<PlusIcon />}
            onDelete={() => {}}
            isSelected
          />
        </div>
        <div className="flex justify-center">
          <Chip
            size="lg"
            label="Chip"
            prefixIcon={<PlusIcon />}
            onDelete={() => {}}
            disabled
          />
        </div>
      </div>

      {/* Small Row */}
      <div className="grid grid-cols-5 items-center gap-8">
        <span className="text-sm font-medium text-gray-500">Small</span>
        <div className="flex justify-center">
          <Chip
            size="sm"
            label="Chip"
            prefixIcon={<PlusIcon />}
            onDelete={() => {}}
          />
        </div>

        <div className="flex justify-center">
          <Chip
            size="sm"
            label="Chip"
            prefixIcon={<PlusIcon />}
            onDelete={() => {}}
            isSelected
          />
        </div>
        <div className="flex justify-center">
          <Chip
            size="sm"
            label="Chip"
            prefixIcon={<PlusIcon />}
            onDelete={() => {}}
            disabled
          />
        </div>
      </div>
    </div>
  ),
};
