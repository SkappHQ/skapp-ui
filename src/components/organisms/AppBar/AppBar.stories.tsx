import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  ArrowRightIcon,
  BellIcon,
  HomeIcon,
  PlusIcon,
  SettingsIcon,
  SidebarIcon,
} from "../../../icons";
import { Button } from "../../atoms";
import AppBar from "./AppBar";
import skappLogo from "../../../assets/images/skapp-logo.png";
import { storyAvatars, storyProjectIcons } from "../../../assets/stories";

const meta: Meta<typeof AppBar> = {
  title: "Components/Organisms/AppBar",
  component: AppBar,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A top navigation bar component featuring a hamburger menu, logo, action buttons, and user profile. Includes dropdown menu functionality with hover and click interactions.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    avatar: {
      control: { type: "object" },
      description: "User profile information displayed in the avatar",
      table: {
        type: {
          summary: "AvatarProps",
        },
      },
    },
    menuItems: {
      control: { type: "object" },
      description: "Array of menu items for the hamburger menu dropdown",
      table: {
        type: {
          summary:
            "Array<{ id: string; label: string; src?: string; icon?: React.ReactNode; type: 'icon' | 'image'; onClick?: () => void; selected: boolean; }>",
        },
      },
    },
    logo: {
      control: { type: "object" },
      description: "Logo information with src and alt text",
      table: {
        type: {
          summary: "{ src: string | undefined; alt: string; }",
        },
      },
    },
    children: {
      control: { type: "text" },
      description: "Action buttons to be displayed in the app bar",
      table: {
        type: {
          summary: "React.ReactNode",
        },
      },
    },
    navigationPanelIcon: {
      control: { type: "object" },
      description: "Configuration for the navigation panel toggle icon button",
      table: {
        type: {
          summary: "IconButtonProps",
        },
      },
    },
    maxVisibleItems: {
      control: { type: "number" },
      description:
        "Maximum number of menu items to display. If there are more items and viewAllButtonProps is provided, a 'View All' button is shown.",
      table: {
        type: { summary: "number" },
      },
    },
    viewAllButtonProps: {
      control: { type: "object" },
      description:
        "Button props for the 'View All' button shown when menu items exceed maxVisibleItems. Accepts all standard button HTML attributes plus children.",
      table: {
        type: {
          summary:
            "React.ButtonHTMLAttributes<HTMLButtonElement> & { children?: React.ReactNode }",
        },
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    avatar: {
      id: "app-bar-avatar-default",
      onClick: () => alert("Avatar clicked"),
      firstName: "Demo",
      lastName: "User",
      src: storyAvatars[0],
    },
    logo: {
      src: skappLogo,
      alt: "Company Logo",
      onClick: () => alert("Logo clicked"),
    },
    menuItems: [
      {
        id: "home",
        label: "Home",
        icon: <HomeIcon />,
        type: "icon",
        onClick: () => alert("Navigating to Home..."),
        selected: false,
      },
      {
        id: "project-1",
        label: "Design Systems",
        src: storyProjectIcons[3],
        type: "image",
        onClick: () => alert("Opening Design System project..."),
        selected: false,
      },
      {
        id: "project-2",
        label: "Mobile App",
        src: storyProjectIcons[4],
        type: "image",
        onClick: () => alert("Opening Mobile App project..."),
        selected: false,
      },
      {
        id: "project-3",
        label: "Web Platform",
        src: storyProjectIcons[5],
        type: "image",
        onClick: () => alert("Opening Web Platform project..."),
        selected: false,
      },
    ],
    children: <></>,
    navigationPanelIcon: {
      onClick: () => alert("Navigation panel clicked"),
      icon: <SidebarIcon />,
      "aria-label": "Toggle navigation panel",
      isRounded: true,
      className:
        "!h-9 !w-9 [&_svg]:!w-6 [&_svg]:!h-6 hover:bg-gray-100 rounded-full flex items-center justify-center",
    },
  },
};

export const WithSelectedProject: Story = {
  args: {
    ...Default.args,
    menuItems: Default.args?.menuItems?.map((item, index) => ({
      ...item,
      selected: index === 1, // Select "Design System" project
    })),
  },
  parameters: {
    docs: {
      description: {
        story:
          "AppBar with the second menu item (Design System) selected to demonstrate the selected state styling.",
      },
    },
  },
};

export const WithPassableActionButtons: Story = {
  args: {
    ...Default.args,
    children: (
      <div className="flex w-full items-center justify-between gap-4 md:w-max md:justify-end">
        <Button
          icon={<PlusIcon />}
          variant="tertiary"
          size="sm"
          onClick={() => alert("Create button clicked")}
        >
          Create item
        </Button>
        <div className="flex items-center gap-4">
          <button
            aria-label="Notifications"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-gray-100"
            onClick={() => alert("Notification clicked")}
          >
            <BellIcon />
          </button>
          <button
            aria-label="Settings"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-gray-100"
            onClick={() => alert("Settings clicked")}
          >
            <SettingsIcon />
          </button>
        </div>
      </div>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          "AppBar with interactive passable action buttons including Create item button, notification bell, and settings button. Click any button to see the interaction feedback.",
      },
    },
  },
};

export const WithMaxVisibleItems: Story = {
  args: {
    ...Default.args,
    menuItems: [
      {
        id: "home",
        label: "Home",
        icon: <HomeIcon />,
        type: "icon",
        onClick: () => alert("Navigating to Home..."),
        selected: false,
      },
      {
        id: "project-1",
        label: "Design System",
        src: storyProjectIcons[3],
        type: "image",
        onClick: () => alert("Opening Design System project..."),
        selected: true,
      },
      {
        id: "project-2",
        label: "Mobile App",
        src: storyProjectIcons[4],
        type: "image",
        onClick: () => alert("Opening Mobile App project..."),
        selected: false,
      },
      {
        id: "project-3",
        label: "Web Platform",
        src: storyProjectIcons[0],
        type: "image",
        onClick: () => alert("Opening Web Platform project..."),
        selected: false,
      },
      {
        id: "project-4",
        label: "Marketing Site",
        src: storyProjectIcons[5],
        type: "image",
        onClick: () => alert("Opening Marketing Site project..."),
        selected: false,
      },
      {
        id: "project-5",
        label: "Analytics Dashboard",
        src: storyProjectIcons[1],
        type: "image",
        onClick: () => alert("Opening Analytics Dashboard project..."),
        selected: false,
      },
    ],
    maxVisibleItems: 3,
    viewAllButtonProps: {
      onClick: () => alert("View All clicked"),
      children: (
        <div className="body3 flex cursor-pointer items-center justify-center gap-2 px-4 py-3">
          View All Projects
          <ArrowRightIcon />
        </div>
      ),
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'AppBar with 6 menu items but only 3 visible. A "View All Projects" button appears at the bottom of the dropdown to access the remaining items.',
      },
    },
  },
};
