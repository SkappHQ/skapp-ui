import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CloseIcon, TickIcon } from "../../../icons";
import AddProjectIconModal from "./AddProjectIconModal";
import { storyProjectIcons } from "../../../assets/stories";

const meta: Meta<typeof AddProjectIconModal> = {
  title: "Components/Organisms/AddProjectIconModal",
  component: AddProjectIconModal,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A modal component for selecting project icons. Displays a grid of selectable image buttons within a modal overlay. Features close functionality, customizable action buttons, and visual feedback for selected icons. Perfect for project creation workflows where users need to choose an icon.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: "80vh", position: "relative" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "The title displayed in the modal header",
    },
    onClose: {
      action: "closed",
      description: "Callback function called when the modal is closed",
    },
    icons: {
      control: { type: "object" },
      description:
        "Array of icon objects with id, src, alt, actionType, and optional onClick properties for the selectable images",
    },
    buttons: {
      control: { type: "object" },
      description:
        "Optional primary and secondary action buttons for the modal footer",
    },
    addTile: {
      control: { type: "object" },
      description: "Optional add tile button configuration",
    },
  },
  args: {
    onClose: () => alert("Modal closed!"),
    title: "Select Project Icon",
    icons: [
      {
        id: "icon-1",
        src: storyProjectIcons[1],
        alt: "Web Development Project",
        actionType: "none",
      },
      {
        id: "icon-2",
        src: storyProjectIcons[2],
        alt: "Mobile App Project",
        actionType: "none",
      },
      {
        id: "icon-3",
        src: storyProjectIcons[3],
        alt: "Data Science Project",
        actionType: "none",
      },
      {
        id: "icon-4",
        src: storyProjectIcons[4],
        alt: "AI/ML Project",
        actionType: "none",
      },
    ],
    buttons: {
      primary: {
        children: "Select",
        variant: "primary",
        onClick: ({ selectedId }) =>
          alert(`Primary button clicked! Selected ID: ${selectedId}`),
        icon: <TickIcon />,
      },
      secondary: {
        children: "Cancel",
        variant: "tertiary",
        onClick: () => alert("Secondary button clicked!"),
        icon: <CloseIcon />,
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isOpen: true,
    showBackDrop: true,
    title: "Add project icon",
    icons: [
      {
        id: "many-icon-1",
        src: storyProjectIcons[1],
        alt: "Frontend Development",
        actionType: "none",
      },
      {
        id: "many-icon-2",
        src: storyProjectIcons[2],
        alt: "Mobile Applications",
        actionType: "none",
      },
      {
        id: "many-icon-3",
        src: storyProjectIcons[3],
        alt: "Data Analytics",
        actionType: "none",
      },
      {
        id: "many-icon-4",
        src: storyProjectIcons[4],
        alt: "Artificial Intelligence",
        actionType: "none",
      },
      {
        id: "many-icon-5",
        src: storyProjectIcons[5],
        alt: "Cloud Computing",
        actionType: "edit",
        onClick: () => alert("Edit icon for Cloud Computing clicked!"),
        actionButtonAriaLabel: "Edit Cloud Computing icon",
      },
      {
        id: "many-icon-6",
        src: storyProjectIcons[0],
        alt: "DevOps & Infrastructure",
        actionType: "none",
      },
      {
        id: "many-icon-7",
        src: storyProjectIcons[1],
        alt: "Database Management",
        actionType: "close",
        onClick: () => alert("Close icon for Database Management clicked!"),
        actionButtonAriaLabel: "Remove Database Management icon",
      },
      {
        id: "many-icon-8",
        src: storyProjectIcons[2],
        alt: "API Development",
        actionType: "edit",
        onClick: () => alert("Edit icon for API Development clicked!"),
        actionButtonAriaLabel: "Edit API Development icon",
      },
      {
        id: "many-icon-9",
        src: storyProjectIcons[0],
        alt: "DevOps & Infrastructure",
        actionType: "close",
        onClick: () => alert("Close icon for DevOps & Infrastructure clicked!"),
        actionButtonAriaLabel: "Remove DevOps & Infrastructure icon",
      },
    ],
    addTile: {
      error: false,
      onClick: () => alert("Add new icon clicked!"),
    },
    buttons: {
      primary: {
        children: "Select",
        variant: "primary",
        onClick: ({ selectedId }) =>
          alert(`Select button clicked! Selected ID: ${selectedId}`),
        icon: <TickIcon />,
      },
      secondary: {
        children: "Cancel",
        variant: "tertiary",
        onClick: () => alert("Cancel button clicked!"),
        icon: <CloseIcon />,
      },
    },
  },
};

export const WithoutAddTile: Story = {
  args: {
    isOpen: true,
    showBackDrop: true,
    title: "Add project icon",
    icons: [
      {
        id: "many-icon-1",
        src: storyProjectIcons[0],
        alt: "DevOps & Infrastructure",
        actionType: "none",
      },
      {
        id: "many-icon-2",
        src: storyProjectIcons[2],
        alt: "API Development",
        actionType: "none",
      },
      {
        id: "many-icon-3",
        src: storyProjectIcons[0],
        alt: "DevOps & Infrastructure",
        actionType: "none",
      },
    ],
    buttons: {
      primary: {
        children: "Select",
        variant: "primary",
        onClick: ({ selectedId }) =>
          alert(`Select button clicked! Selected ID: ${selectedId}`),
        icon: <TickIcon />,
      },
      secondary: {
        children: "Cancel",
        variant: "tertiary",
        onClick: () => alert("Cancel button clicked!"),
        icon: <CloseIcon />,
      },
    },
  },
};
