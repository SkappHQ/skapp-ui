import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import {
  ArrowRightIcon,
  CloseIcon,
  CopyIcon,
  DeleteButtonIcon,
  DownloadIcon,
  PlusIcon,
  TrashIcon,
  SettingsIcon,
} from "../../../icons";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import KebabMenu from "./KebabMenu";

const meta: Meta<typeof KebabMenu> = {
  title: "Components/Molecules/KebabMenu",
  component: KebabMenu,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A kebab menu component that displays a list of menu items with optional icons. Perfect for dropdown menus, context menus, and action lists. Each menu item can have start and end icons and custom click handlers.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    position: {
      control: { type: "select" },
      options: [
        "bottom-end",
        "bottom-start",
        "bottom",
        "top-end",
        "top-start",
        "top",
        "left-end",
        "left-start",
        "left",
        "right-end",
        "right-start",
        "right",
      ],
      description: "Position of the menu relative to the anchor element",
    },
    anchorButton: {
      control: { type: "object" },
      description:
        "Props for the anchor button element including aria-label for accessibility",
    },
    menuItems: {
      control: { type: "object" },
      description:
        "Array of menu items to display with id, label, onClick handler, and optional icons",
    },
    className: {
      control: { type: "object" },
      description:
        "Custom CSS classes for styling different parts of the menu including wrapper, container, menuItem properties, and icon positioning",
    },
    isFlip: {
      control: { type: "boolean" },
      description:
        "Enable automatic flipping to avoid viewport overflow. When true, the menu flips to the opposite vertical side if there is not enough space in the configured direction",
    },
  },
  args: {
    id: "kebab-menu",
    position: "bottom-end",
    anchorButton: {
      "aria-label": "Open menu",
    },
    menuItems: [
      {
        id: "edit",
        label: "Edit",
        onClick: () => alert("Edit clicked"),
        icon: {
          start: <PlusIcon />,
        },
      },
      {
        id: "download",
        label: "Download",
        onClick: () => alert("Download clicked"),
        icon: {
          start: <DownloadIcon />,
        },
      },
      {
        id: "delete",
        label: "Delete",
        onClick: () => alert("Delete clicked"),
        icon: {
          start: <TrashIcon />,
        },
      },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// DEFAULT MENU
export const Default: Story = {
  args: {
    id: "default-kebab",
    anchorButton: {
      "aria-label": "Open menu options",
    },
    menuItems: [
      {
        id: "edit",
        label: "Edit",
        onClick: () => alert("Edit clicked"),
      },
      {
        id: "download",
        label: "Download",
        onClick: () => alert("Download clicked"),
      },
      {
        id: "delete",
        label: "Delete",
        onClick: () => alert("Delete clicked"),
      },
    ],
  },
};

// MENU WITH START ICONS
export const WithStartIcons: Story = {
  args: {
    id: "start-icons-kebab",
    anchorButton: {
      "aria-label": "Open menu with actions",
    },
    menuItems: [
      {
        id: "edit",
        label: "Edit",
        onClick: () => alert("Edit clicked"),
        icon: {
          start: <PlusIcon />,
        },
      },
      {
        id: "download",
        label: "Download",
        onClick: () => alert("Download clicked"),
        icon: {
          start: <DownloadIcon />,
        },
      },
      {
        id: "delete",
        label: "Delete",
        onClick: () => alert("Delete clicked"),
        icon: {
          start: <TrashIcon />,
        },
      },
    ],
  },
};

// MENU WITH END ICONS
export const WithEndIcons: Story = {
  args: {
    id: "end-icons-kebab",
    anchorButton: {
      "aria-label": "Open navigation menu",
    },
    menuItems: [
      {
        id: "view",
        label: "View Details",
        onClick: () => alert("View Details clicked"),
        icon: {
          end: <ArrowRightIcon />,
        },
      },
      {
        id: "download",
        label: "Download File",
        onClick: () => alert("Download File clicked"),
        icon: {
          end: <DownloadIcon />,
        },
      },
      {
        id: "close",
        label: "Close",
        onClick: () => alert("Close clicked"),
        icon: {
          end: <CloseIcon />,
        },
      },
    ],
  },
};

// MENU WITH BOTH START AND END ICONS
export const WithBothIcons: Story = {
  args: {
    id: "both-icons-kebab",
    anchorButton: {
      "aria-label": "Open item actions menu",
    },
    menuItems: [
      {
        id: "edit",
        label: "Edit",
        onClick: () => alert("Edit clicked"),
        icon: {
          start: <PlusIcon />,
          end: <ArrowRightIcon />,
        },
      },
      {
        id: "download",
        label: "Download",
        onClick: () => alert("Download clicked"),
        icon: {
          start: <DownloadIcon />,
          end: <ArrowRightIcon />,
        },
      },
    ],
  },
};

// POSITION VARIATIONS
export const PositionTopEnd: Story = {
  args: {
    id: "top-end-kebab",
    position: "top-end",
    anchorButton: {
      "aria-label": "Open menu positioned top-end",
    },
    menuItems: [
      {
        id: "edit",
        label: "Edit",
        onClick: () => alert("Edit clicked"),
        icon: { start: <PlusIcon /> },
      },
      {
        id: "download",
        label: "Download",
        onClick: () => alert("Download clicked"),
        icon: { start: <DownloadIcon /> },
      },
      {
        id: "delete",
        label: "Delete",
        onClick: () => alert("Delete clicked"),
        icon: { start: <TrashIcon /> },
      },
    ],
  },
};

export const PositionTopStart: Story = {
  args: {
    id: "top-start-kebab",
    position: "top-start",
    anchorButton: {
      "aria-label": "Open menu positioned top-start",
    },
    menuItems: [
      {
        id: "edit",
        label: "Edit",
        onClick: () => alert("Edit clicked"),
        icon: { start: <PlusIcon /> },
      },
      {
        id: "download",
        label: "Download",
        onClick: () => alert("Download clicked"),
        icon: { start: <DownloadIcon /> },
      },
      {
        id: "delete",
        label: "Delete",
        onClick: () => alert("Delete clicked"),
        icon: { start: <TrashIcon /> },
      },
    ],
  },
};

export const PositionBottomEnd: Story = {
  args: {
    id: "bottom-end-kebab",
    position: "bottom-end",
    anchorButton: {
      "aria-label": "Open menu positioned bottom-end",
    },
    menuItems: [
      {
        id: "edit",
        label: "Edit",
        onClick: () => alert("Edit clicked"),
        icon: { start: <PlusIcon /> },
      },
      {
        id: "download",
        label: "Download",
        onClick: () => alert("Download clicked"),
        icon: { start: <DownloadIcon /> },
      },
      {
        id: "delete",
        label: "Delete",
        onClick: () => alert("Delete clicked"),
        icon: { start: <TrashIcon /> },
      },
    ],
  },
};

export const PositionBottomStart: Story = {
  args: {
    id: "bottom-start-kebab",
    position: "bottom-start",
    anchorButton: {
      "aria-label": "Open menu positioned bottom-start",
    },
    menuItems: [
      {
        id: "edit",
        label: "Edit",
        onClick: () => alert("Edit clicked"),
        icon: { start: <PlusIcon /> },
      },
      {
        id: "download",
        label: "Download",
        onClick: () => alert("Download clicked"),
        icon: { start: <DownloadIcon /> },
      },
      {
        id: "delete",
        label: "Delete",
        onClick: () => alert("Delete clicked"),
        icon: { start: <TrashIcon /> },
      },
    ],
  },
};

// SINGLE ITEM MENU
export const SingleItem: Story = {
  args: {
    id: "single-item-kebab",
    anchorButton: {
      "aria-label": "Open single action menu",
    },
    menuItems: [
      {
        id: "single",
        label: "Single Action",
        onClick: () => alert("Single Action clicked"),
        icon: {
          start: <PlusIcon />,
        },
      },
    ],
  },
};

// MENU WITH CUSTOM STYLING
export const WithCustomStyling: Story = {
  args: {
    id: "custom-styling-kebab",
    anchorButton: {
      "aria-label": "Open custom styled menu",
    },
    menuItems: [
      {
        id: "edit",
        label: "Edit",
        onClick: () => alert("Edit clicked"),
        icon: {
          start: <PlusIcon />,
        },
      },
      {
        id: "download",
        label: "Download",
        onClick: () => alert("Download clicked"),
        icon: {
          start: <DownloadIcon />,
        },
      },
      {
        id: "delete",
        label: "Delete",
        onClick: () => alert("Delete clicked"),
        icon: {
          start: <TrashIcon />,
        },
      },
    ],
    className: {
      wrapper: "border-2 border-blue-200 rounded-xl shadow-xl bg-blue-50",
      anchorElement:
        "w-8 h-8 flex items-center justify-center hover:bg-blue-100 transition-colors bg-blue-200 rounded-lg",
      kebabMenu: {
        wrapper: "bg-blue-50 border border-blue-200",
        container: "p-1",
        menuItem: {
          container:
            "flex flex-row gap-2 px-6 py-4 hover:bg-blue-100 transition-colors",
          label: "text-blue-800 font-medium text-base",
          icon: {
            start: "text-blue-600",
            end: "text-blue-400",
          },
        },
      },
    },
  },
};

// MENU WITH LONG LABELS
export const WithLongLabels: Story = {
  args: {
    id: "long-labels-kebab",
    anchorButton: {
      "aria-label": "Open menu with long labels",
    },
    menuItems: [
      {
        id: "long1",
        label: "This is a very long menu item label that might wrap",
        onClick: () => alert("Long label 1 clicked"),
        icon: {
          start: <PlusIcon />,
        },
      },
      {
        id: "long2",
        label: "Another extremely long menu item with lots of text",
        onClick: () => alert("Long label 2 clicked"),
        icon: {
          start: <DownloadIcon />,
        },
      },
      {
        id: "short",
        label: "Short",
        onClick: () => alert("Short clicked"),
        icon: {
          start: <CloseIcon />,
        },
      },
    ],
  },
};

// MENU WITH DIFFERENT ICON STYLES
export const WithIconStyling: Story = {
  args: {
    id: "icon-styling-kebab",
    anchorButton: {
      "aria-label": "Open menu with styled icons",
    },
    menuItems: [
      {
        id: "edit",
        label: "Edit Item",
        onClick: () => alert("Edit Item clicked"),
        icon: {
          start: <PlusIcon />,
          end: <ArrowRightIcon />,
        },
      },
      {
        id: "download",
        label: "Download File",
        onClick: () => alert("Download File clicked"),
        icon: {
          start: <DownloadIcon />,
          end: <ArrowRightIcon />,
        },
      },
      {
        id: "delete",
        label: "Delete Item",
        onClick: () => alert("Delete Item clicked"),
        icon: {
          start: <TrashIcon />,
        },
      },
    ],
    className: {
      wrapper:
        "bg-white border border-gray-300 rounded-lg shadow-md overflow-hidden",
      anchorElement:
        "w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors",
      kebabMenu: {
        wrapper: "bg-white border border-gray-300 rounded-lg shadow-md",
        container: "divide-y divide-gray-100",
        menuItem: {
          container:
            "flex items-center justify-between px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors",
          label: "text-gray-700 font-medium flex-1 mx-3",
          icon: {
            start: "text-gray-500 w-5 h-5",
            end: "text-gray-400 w-4 h-4",
          },
        },
      },
    },
  },
};

// DEFAULT STYLED MENU (showing built-in styling)
export const DefaultStyled: Story = {
  args: {
    id: "default-styled-kebab",
    menuItems: [
      {
        id: "profile",
        label: "View Profile",
        onClick: () => alert("View Profile clicked"),
        icon: {
          start: <PlusIcon />,
        },
      },
      {
        id: "settings",
        label: "Settings",
        onClick: () => alert("Settings clicked"),
        icon: {
          start: <DownloadIcon />,
        },
        labelTextColor: "text-blue-600", // Custom text color
      },
      {
        id: "logout",
        label: "Logout",
        onClick: () => alert("Logout clicked"),
        icon: {
          start: <CloseIcon />,
        },
      },
    ],
    // No custom className to show default styling
  },
};

export const WithLargeIcons: Story = {
  args: {
    id: "large-icons-kebab",
    menuItems: [
      {
        id: "copy",
        label: "Copy Project Link",
        onClick: () => {
          alert("Copy Project Link clicked");
        },
        icon: {
          start: <CopyIcon />,
        },
      },
      {
        id: "settings",
        label: "Project Settings",
        onClick: () => {
          alert("Project Settings clicked");
        },
        icon: {
          start: <SettingsIcon />,
        },
      },
      {
        id: "delete",
        label: "Delete Project",
        onClick: () => {
          alert("Delete Project clicked");
        },
        icon: {
          start: <DeleteButtonIcon />,
        },
      },
    ],
  },
};

// Declared outside the story so the play function can assert on the same fn()
// spies the component was handed.
const keyboardNavigationItems = [
  { id: "edit", label: "Edit", onClick: fn() },
  { id: "duplicate", label: "Duplicate", onClick: fn() },
  { id: "delete", label: "Delete", onClick: fn() },
];

export const KeyboardNavigation: Story = {
  args: {
    id: "keyboard-navigation",
    anchorButton: { "aria-label": "Open actions menu" },
    menuItems: keyboardNavigationItems,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Enter opens the menu and moves focus to the first item; the arrow keys move between items and wrap at both ends; Enter activates the focused item and closes the menu.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    keyboardNavigationItems.forEach((item) => item.onClick.mockClear());

    // Enter on the anchor opens the menu
    canvas.getByRole("button", { name: "Open actions menu" }).focus();
    await userEvent.keyboard("{Enter}");

    const items = await canvas.findAllByRole("menuitem");
    await waitFor(() => expect(items[0]).toHaveFocus());

    // ArrowDown walks forward and wraps past the last item
    await userEvent.keyboard("{ArrowDown}");
    await expect(items[1]).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(items[2]).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(items[0]).toHaveFocus();

    // ArrowUp walks back and wraps past the first item
    await userEvent.keyboard("{ArrowUp}");
    await expect(items[2]).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    await expect(items[1]).toHaveFocus();

    // Enter activates whatever is focused, and the menu closes behind it
    await userEvent.keyboard("{Enter}");
    await expect(keyboardNavigationItems[1].onClick).toHaveBeenCalledTimes(1);
    await expect(keyboardNavigationItems[0].onClick).not.toHaveBeenCalled();
    await waitFor(() =>
      expect(canvas.queryAllByRole("menuitem")).toHaveLength(0),
    );
  },
};
