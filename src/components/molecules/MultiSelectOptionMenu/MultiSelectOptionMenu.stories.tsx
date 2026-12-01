import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import {
  VerticalThreeDotsIcon,
  EditIcon,
  DownloadIcon,
  TrashIcon,
} from "../../../icons";
import { Checkbox } from "../../atoms";
import MultiSelectOptionMenu from "./MultiSelectOptionMenu";

const meta: Meta<typeof MultiSelectOptionMenu> = {
  title: "Components/Molecules/MultiSelectOptionMenu",
  component: MultiSelectOptionMenu,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A customizable multi-select option menu component that displays a list of menu items with React node content. Perfect for dropdown menus, context menus, and action lists where you need full control over the content rendering. The trigger icon is customizable via props.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    position: {
      control: { type: "select" },
      options: ["top-right", "top-left", "bottom-right", "bottom-left"],
      description: "Position of the menu relative to the anchor element",
    },
    icon: {
      control: { type: "object" },
      description: "Custom icon component for the menu trigger button",
    },
    anchorButton: {
      control: { type: "object" },
      description:
        "Props for the anchor button element including aria-label for accessibility",
    },
    menuItems: {
      control: { type: "object" },
      description:
        "Array of menu items to display with id, content (React node), and onClick handler",
    },
    className: {
      control: { type: "object" },
      description:
        "Custom CSS classes for styling different parts of the menu including wrapper, container, and menuItem properties",
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// DEFAULT MENU
export const Default: Story = {
  args: {
    id: "default-multi-select-option-menu",
    icon: <VerticalThreeDotsIcon />,
    anchorButton: {
      "aria-label": "Open menu options",
    },
    menuItems: [
      {
        id: "edit",
        content: (
          <div className="flex gap-3">
            <EditIcon />
            <span className="text-sm font-normal">Edit Item</span>
          </div>
        ),
        onClick: () => alert("Edit clicked"),
      },
      {
        id: "download",
        content: (
          <div className="flex gap-3">
            <DownloadIcon />
            <span className="text-sm font-normal">Download</span>
          </div>
        ),
        onClick: () => alert("Download clicked"),
      },
      {
        id: "delete",
        content: (
          <div className="flex gap-3 text-red-600">
            <TrashIcon />
            <span className="text-sm font-normal">Delete</span>
          </div>
        ),
        onClick: () => alert("Delete clicked"),
      },
    ],
  },
};

// CHECKBOX FILTER MENU
export const CheckboxFilter: Story = {
  args: {
    id: "checkbox-filter-menu",
    icon: <VerticalThreeDotsIcon />,
    anchorButton: {
      "aria-label": "Open menu options",
    },
    menuItems: [
      {
        id: "priority",
        content: (
          <div className="flex items-center gap-3">
            <Checkbox checked />
            Priority
          </div>
        ),
        onClick: () => alert("Priority clicked"),
      },
      {
        id: "reporter",
        content: (
          <div className="flex items-center gap-3">
            <Checkbox />
            Reporter
          </div>
        ),
        onClick: () => alert("Reporter clicked"),
      },
      {
        id: "status",
        content: (
          <div className="flex items-center gap-3">
            <Checkbox />
            Status
          </div>
        ),
        onClick: () => alert("Status clicked"),
      },
      {
        id: "sprint",
        content: (
          <div className="flex items-center gap-3">
            <Checkbox />
            Sprint
          </div>
        ),
        onClick: () => alert("Sprint clicked"),
      },
      {
        id: "estimation",
        content: (
          <div className="flex items-center gap-3">
            <Checkbox />
            Estimation
          </div>
        ),
        onClick: () => alert("Estimation clicked"),
      },
      {
        id: "time",
        content: (
          <div className="flex items-center gap-3">
            <Checkbox />
            Time
          </div>
        ),
        onClick: () => alert("Time clicked"),
      },
      {
        id: "labels",
        content: (
          <div className="flex items-center gap-3">
            <Checkbox />
            Labels
          </div>
        ),
        onClick: () => alert("Labels clicked"),
      },
    ],
  },
};
