import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import PageHeader from "./PageHeader";
import { Breadcrumb } from "../../molecules/Breadcrumb";

const meta: Meta<typeof PageHeader> = {
  title: "Components/Organisms/PageHeader",
  component: PageHeader,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    left: {
      control: false,
    },
    right: {
      control: false,
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const MockAvatar = () => (
  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-medium text-blue-700">
    JD
  </div>
);

const MockBell = () => (
  <button className="relative cursor-pointer border-none bg-transparent p-0">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
      <path
        d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"
        stroke="#333"
        strokeWidth="1.5"
      />
      <path d="M13.73 21a2 2 0 01-3.46 0" stroke="#333" strokeWidth="1.5" />
    </svg>
    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white">
      3
    </span>
  </button>
);

export const Default: Story = {
  args: {
    left: (
      <Breadcrumb
        items={[
          { label: "Dashboard" },
          { label: "Attendance", href: "/attendance" },
          { label: "Clock-in Summary" },
        ]}
        ariaLabel="Breadcrumb"
      />
    ),
    right: (
      <div className="flex w-full flex-row items-center justify-between gap-4">
        <MockBell />
        <MockAvatar />
      </div>
    ),
  },
};

export const BreadcrumbOnly: Story = {
  args: {
    left: (
      <div className="flex w-full flex-row items-center justify-between">
        <div className="flex flex-row items-center">
          <Breadcrumb items={[{ label: "Dashboard" }]} ariaLabel="Breadcrumb" />
        </div>
      </div>
    ),
  },
};
