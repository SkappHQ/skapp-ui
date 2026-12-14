import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, within } from "storybook/test";
import NumberMarker, {
  NumberMarkerSize,
  NumberMarkerState,
} from "./NumberMarker";

const states: NumberMarkerState[] = [
  "default",
  "hover",
  "selected",
  "complete",
  "error",
  "disabled",
];
const sizes: NumberMarkerSize[] = [20, 24, 32];

const meta: Meta<typeof NumberMarker> = {
  title: "Components/Atoms/NumberMarker",
  component: NumberMarker,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A small circle that holds a number, or a tick when complete. It is hidden from screen readers unless `label` gives it a meaning.",
      },
    },
  },
  argTypes: {
    number: { control: "text", description: "Number shown inside" },
    state: {
      control: "select",
      options: states,
      description: "Visual state; complete shows a tick instead of the number",
    },
    size: {
      control: "select",
      options: sizes,
      description: "Diameter in pixels",
    },
    label: {
      control: "text",
      description:
        "Text for screen readers; without it the marker is hidden from them",
    },
  },
  args: { number: 1, state: "default", size: 24 },
};

export default meta;
type Story = StoryObj<typeof NumberMarker>;

export const Default: Story = {};

export const Hover: Story = { args: { state: "hover" } };

export const Selected: Story = { args: { state: "selected" } };

export const Complete: Story = {
  args: { state: "complete", label: "Step 1, complete" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Step 1, complete")).toBeInTheDocument();
    await expect(canvas.queryByText("1")).not.toBeInTheDocument();
  },
};

export const ErrorState: Story = {
  args: { state: "error", label: "Step 1, error" },
};

export const Disabled: Story = { args: { state: "disabled" } };

export const Small: Story = { args: { size: 20 } };

export const Medium: Story = { args: { size: 24 } };

export const Large: Story = { args: { size: 32 } };

/** Every state at every size: states in rows, sizes in columns. */
export const AllStatesAndSizes: Story = {
  render: () => (
    <div className="grid grid-cols-3 items-center justify-items-center gap-6">
      {states.flatMap((state) =>
        sizes.map((size) => (
          <NumberMarker
            key={`${state}-${size}`}
            number={1}
            state={state}
            size={size}
          />
        )),
      )}
    </div>
  ),
};
