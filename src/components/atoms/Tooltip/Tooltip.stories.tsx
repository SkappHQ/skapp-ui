import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, screen, userEvent, within, waitFor } from "storybook/test";
import Tooltip from "./Tooltip";
import Button from "../Button/Button";
import { InfoIcon } from "../../../icons";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Atoms/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A tooltip component that provides additional information on hover or focus.",
      },
    },
  },
  argTypes: {
    position: {
      control: { type: "select" },
      options: ["top", "bottom", "left", "right"],
    },
    delay: {
      control: { type: "number" },
    },
    disabled: {
      control: { type: "boolean" },
    },
    fullWidth: {
      control: { type: "boolean" },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    content: "This is a helpful tooltip",
    position: "right",
    delay: 200,
    disabled: false,
  },
  render: (args) => (
    <div className="p-8">
      <Tooltip {...args}>
        <button
          className="text-secondary-background flex h-6 w-6 items-center justify-center rounded hover:text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          aria-label="Help information"
        >
          <InfoIcon />
        </button>
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button");

    // Test initial state
    await expect(trigger).toBeInTheDocument();
    await expect(trigger).toBeEnabled();

    // Test tooltip appears on hover
    await userEvent.hover(trigger);
    await waitFor(
      async () => {
        const tooltip = screen.getByText("This is a helpful tooltip");
        await expect(tooltip).toBeVisible();
      },
      { timeout: 500 },
    );

    // Test tooltip disappears on unhover
    await userEvent.unhover(trigger);
    await waitFor(
      async () => {
        const tooltip = screen.queryByText("This is a helpful tooltip");
        await expect(tooltip).not.toBeInTheDocument();
      },
      { timeout: 500 },
    );
  },
};

export const WithFocusInteraction: Story = {
  args: {
    content: "Focus tooltip content",
    position: "top",
    delay: 100,
  },
  render: (args) => (
    <div className="p-8">
      <Tooltip {...args}>
        <button
          className="flex h-6 w-6 items-center justify-center rounded text-gray-500 hover:text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          aria-label="Focus tooltip info"
        >
          <InfoIcon />
        </button>
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button");

    // Test tooltip appears on focus
    await userEvent.tab();
    await expect(trigger).toHaveFocus();

    await waitFor(
      async () => {
        const tooltip = screen.getByText("Focus tooltip content");
        await expect(tooltip).toBeVisible();
      },
      { timeout: 300 },
    );

    // Test tooltip disappears on blur
    await userEvent.tab();
    await expect(trigger).not.toHaveFocus();

    await waitFor(
      async () => {
        const tooltip = screen.queryByText("Focus tooltip content");
        await expect(tooltip).not.toBeInTheDocument();
      },
      { timeout: 300 },
    );
  },
};

export const Disabled: Story = {
  args: {
    content: "This tooltip should not appear",
    position: "right",
    delay: 100,
    disabled: true,
  },
  render: (args) => (
    <div className="p-8">
      <Tooltip {...args}>
        <button
          className="flex h-6 w-6 items-center justify-center rounded text-gray-500 hover:text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          aria-label="Disabled tooltip info"
        >
          <InfoIcon />
        </button>
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button");

    // Test that tooltip doesn't appear on hover when disabled
    await userEvent.hover(trigger);
    await new Promise((resolve) => setTimeout(resolve, 200));

    const tooltip = screen.queryByText("This tooltip should not appear");
    await expect(tooltip).not.toBeInTheDocument();

    // Test that tooltip doesn't appear on focus when disabled
    await userEvent.click(trigger);
    await new Promise((resolve) => setTimeout(resolve, 200));

    const tooltipAfterFocus = screen.queryByText(
      "This tooltip should not appear",
    );
    await expect(tooltipAfterFocus).not.toBeInTheDocument();
  },
};

export const WithDelay: Story = {
  args: {
    content: "Delayed tooltip",
    position: "bottom",
    delay: 500,
  },
  render: (args) => (
    <div className="p-8">
      <Tooltip {...args}>
        <button
          className="flex h-6 w-6 items-center justify-center rounded text-gray-500 hover:text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          aria-label="Delayed tooltip info"
        >
          <InfoIcon />
        </button>
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button");

    // Test that tooltip doesn't appear immediately
    await userEvent.hover(trigger);
    await new Promise((resolve) => setTimeout(resolve, 200));

    const tooltipEarly = screen.queryByText("Delayed tooltip");
    await expect(tooltipEarly).not.toBeInTheDocument();

    // Test that tooltip appears after delay
    await waitFor(
      async () => {
        const tooltip = screen.getByText("Delayed tooltip");
        await expect(tooltip).toBeVisible();
      },
      { timeout: 800 },
    );
  },
};

export const Positions: Story = {
  render: () => (
    <div className="flex items-center justify-center gap-8 p-16">
      <div className="text-center">
        <p className="text-secondary-text mb-2 text-xs">Top</p>
        <Tooltip content="Top tooltip" position="top">
          <button
            className="text-secondary-background flex h-6 w-6 items-center justify-center rounded hover:text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            aria-label="Top tooltip info"
            data-testid="top-tooltip-trigger"
          >
            <InfoIcon />
          </button>
        </Tooltip>
      </div>
      <div className="text-center">
        <p className="text-secondary-text mb-2 text-xs">Bottom</p>
        <Tooltip content="Bottom tooltip" position="bottom">
          <button
            className="text-secondary-background flex h-6 w-6 items-center justify-center rounded hover:text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            aria-label="Bottom tooltip info"
            data-testid="bottom-tooltip-trigger"
          >
            <InfoIcon />
          </button>
        </Tooltip>
      </div>
      <div className="text-center">
        <p className="text-secondary-text mb-2 text-xs">Left</p>
        <Tooltip content="Left tooltip" position="left">
          <button
            className="text-secondary-background flex h-6 w-6 items-center justify-center rounded hover:text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            aria-label="Left tooltip info"
            data-testid="left-tooltip-trigger"
          >
            <InfoIcon />
          </button>
        </Tooltip>
      </div>
      <div className="text-center">
        <p className="text-secondary-text mb-2 text-xs">Right</p>
        <Tooltip content="Right tooltip" position="right">
          <button
            className="text-secondary-background flex h-6 w-6 items-center justify-center rounded hover:text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
            aria-label="Right tooltip info"
            data-testid="right-tooltip-trigger"
          >
            <InfoIcon />
          </button>
        </Tooltip>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Test all position tooltips
    const positions = [
      { testId: "top-tooltip-trigger", content: "Top tooltip" },
      { testId: "bottom-tooltip-trigger", content: "Bottom tooltip" },
      { testId: "left-tooltip-trigger", content: "Left tooltip" },
      { testId: "right-tooltip-trigger", content: "Right tooltip" },
    ];

    for (const { testId, content } of positions) {
      const trigger = canvas.getByTestId(testId);
      await expect(trigger).toBeInTheDocument();

      // Test hover interaction for each position
      await userEvent.hover(trigger);
      await waitFor(
        async () => {
          const tooltip = screen.getByText(content);
          await expect(tooltip).toBeVisible();
        },
        { timeout: 500 },
      );

      await userEvent.unhover(trigger);
      await waitFor(
        async () => {
          const tooltip = screen.queryByText(content);
          await expect(tooltip).not.toBeInTheDocument();
        },
        { timeout: 500 },
      );
    }
  },
};

export const WithButton: Story = {
  args: {
    content: "Click this button to perform an action",
    position: "top",
    delay: 150,
  },
  render: (args) => (
    <div className="p-8">
      <Tooltip {...args}>
        <Button onClick={fn()} data-testid="tooltip-button">
          Action Button
        </Button>
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("tooltip-button");

    // Test that button still works normally
    await expect(button).toBeInTheDocument();
    await expect(button).toBeEnabled();

    // Test tooltip appears on hover
    await userEvent.hover(button);
    await waitFor(
      async () => {
        const tooltip = screen.getByText(
          "Click this button to perform an action",
        );
        await expect(tooltip).toBeVisible();
      },
      { timeout: 400 },
    );

    // Test that clicking the button still works while tooltip is visible
    await userEvent.click(button);

    // Test that tooltip disappears after unhover
    await userEvent.unhover(button);
    await waitFor(
      async () => {
        const tooltip = screen.queryByText(
          "Click this button to perform an action",
        );
        await expect(tooltip).not.toBeInTheDocument();
      },
      { timeout: 400 },
    );
  },
};

export const KeyboardNavigation: Story = {
  render: () => (
    <div className="flex gap-4 p-8">
      <Tooltip content="First tooltip" position="top">
        <button
          className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          data-testid="first-button"
        >
          First
        </button>
      </Tooltip>
      <Tooltip content="Second tooltip" position="bottom">
        <button
          className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600 focus:ring-2 focus:ring-green-500 focus:outline-none"
          data-testid="second-button"
        >
          Second
        </button>
      </Tooltip>
      <Tooltip content="Third tooltip" position="left">
        <button
          className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600 focus:ring-2 focus:ring-red-500 focus:outline-none"
          data-testid="third-button"
        >
          Third
        </button>
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Test keyboard navigation between tooltip triggers
    await userEvent.tab();
    const firstButton = canvas.getByTestId("first-button");
    await expect(firstButton).toHaveFocus();

    await waitFor(
      async () => {
        const tooltip = screen.getByText("First tooltip");
        await expect(tooltip).toBeVisible();
      },
      { timeout: 500 },
    );

    await userEvent.tab();
    const secondButton = canvas.getByTestId("second-button");
    await expect(secondButton).toHaveFocus();
    await expect(firstButton).not.toHaveFocus();

    // First tooltip should disappear
    await waitFor(
      async () => {
        const firstTooltip = screen.queryByText("First tooltip");
        await expect(firstTooltip).not.toBeInTheDocument();
      },
      { timeout: 500 },
    );

    // Second tooltip should appear
    await waitFor(
      async () => {
        const secondTooltip = screen.getByText("Second tooltip");
        await expect(secondTooltip).toBeVisible();
      },
      { timeout: 500 },
    );

    await userEvent.tab();
    const thirdButton = canvas.getByTestId("third-button");
    await expect(thirdButton).toHaveFocus();

    await waitFor(
      async () => {
        const thirdTooltip = screen.getByText("Third tooltip");
        await expect(thirdTooltip).toBeVisible();
      },
      { timeout: 500 },
    );
  },
};

export const QuickHoverTest: Story = {
  args: {
    content: "Quick hover tooltip",
    position: "right",
    delay: 100,
  },
  render: (args) => (
    <div className="p-8">
      <Tooltip {...args}>
        <button
          className="flex h-6 w-6 items-center justify-center rounded text-gray-500 hover:text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          aria-label="Quick hover test"
          data-testid="quick-hover-trigger"
        >
          <InfoIcon />
        </button>
      </Tooltip>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByTestId("quick-hover-trigger");

    // Test rapid hover/unhover (should handle gracefully)
    await userEvent.hover(trigger);
    await userEvent.unhover(trigger);
    await userEvent.hover(trigger);
    await userEvent.unhover(trigger);
    await userEvent.hover(trigger);

    // Wait for tooltip to appear
    await waitFor(
      async () => {
        const tooltip = screen.getByText("Quick hover tooltip");
        await expect(tooltip).toBeVisible();
      },
      { timeout: 500 },
    );

    // Test that tooltip disappears on final unhover
    await userEvent.unhover(trigger);
    await waitFor(
      async () => {
        const tooltip = screen.queryByText("Quick hover tooltip");
        await expect(tooltip).not.toBeInTheDocument();
      },
      { timeout: 500 },
    );
  },
};

export const FullWidth: Story = {
  args: {
    content: "Shown when hovering anywhere on the row",
    position: "top",
    fullWidth: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "`fullWidth` makes the trigger wrapper a full-width block, so a full-width row shows the tooltip across its whole width, not only over its text. Use it with `top` or `bottom`, and make the trigger focusable (here `tabIndex={0}`) so keyboard users see the tooltip too.",
      },
    },
  },
  render: (args) => (
    <div className="w-96 p-8">
      <Tooltip {...args}>
        <div
          tabIndex={0}
          className="border-secondary-accent w-full rounded-lg border px-4 py-2 text-sm"
        >
          Full-width row
        </div>
      </Tooltip>
    </div>
  ),
};

export const InsideScrollContainer: Story = {
  args: {
    content: "Shown in full outside the scrolling list",
    position: "bottom",
  },
  parameters: {
    docs: {
      description: {
        story:
          "The tooltip is drawn on the document body, so a scrolling or clipping parent does not cut it off.",
      },
    },
  },
  render: (args) => (
    <div className="p-8">
      <div className="border-secondary-accent h-10 w-60 overflow-auto rounded-lg border">
        <Tooltip {...args}>
          <button type="button" className="body3 h-9 px-4">
            Row in a short list
          </button>
        </Tooltip>
      </div>
    </div>
  ),
};
