import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import Breadcrumb from "./Breadcrumb";

const meta: Meta<typeof Breadcrumb> = {
  title: "Components/Molecules/Breadcrumb",
  component: Breadcrumb,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { label: "Dashboard" },
      { label: "Attendance", onClick: fn() },
      { label: "Clock-in Summary" },
    ],
  },
};

export const SingleItem: Story = {
  args: {
    items: [{ label: "Dashboard" }],
  },
};

export const TwoItems: Story = {
  args: {
    items: [{ label: "Dashboard", onClick: fn() }, { label: "Attendance" }],
  },
};

export const Empty: Story = {
  args: {
    items: [],
  },
};
