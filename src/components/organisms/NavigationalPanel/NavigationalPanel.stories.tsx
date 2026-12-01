import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import NavigationalPanel from "./NavigationalPanel";
import {
  BoardIcon,
  ListIcon,
  CalendarIcon,
  BacklogIcon,
  ExportIcon,
} from "../../../icons";
import { storyProjectIcons } from "../../../assets/stories";

const meta: Meta<typeof NavigationalPanel> = {
  title: "Components/Organisms/NavigationalPanel",
  component: NavigationalPanel,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A collapsible navigation panel that displays project information and navigation items. The panel can be expanded to show labels or collapsed to show only icons.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ height: "100vh", display: "flex" }}>
        <Story />
      </div>
    ),
  ],
  tags: ["autodocs"],
  argTypes: {
    currentProject: {
      control: { type: "object" },
      description: "Current project information including id, name, and image",
      table: {
        type: {
          summary: "{ id: string; img: string; name: string; }",
        },
      },
    },
    items: {
      control: { type: "object" },
      description:
        "Array of navigation items with labels, icons, and visibility settings",
      table: {
        type: {
          summary:
            "Array<{ id: string; label: string; icon: React.ReactNode; selected: boolean; href: string; isVisible: boolean; onClick?: () => void; badge?: string; }>",
        },
      },
    },
    isCollapsed: {
      control: { type: "boolean" },
      description:
        "Whether the navigation panel is collapsed (showing only icons) or expanded (showing labels and icons)",
      table: {
        type: {
          summary: "boolean",
        },
        defaultValue: {
          summary: "false",
        },
      },
    },
    actionButtonProps: {
      control: { type: "object" },
      description:
        "Props for the action button at the bottom (content and buttonProps)",
      table: {
        type: {
          summary:
            "{ content: React.ReactNode; buttonProps?: React.ComponentProps<typeof Button> }",
        },
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    currentProject: {
      id: "project-1",
      name: "Design System",
      img: storyProjectIcons[2],
    },
    items: [
      {
        id: "board",
        label: "Board",
        icon: <BoardIcon />,
        href: "/board",
        selected: true,
        isVisible: true,
        onClick: () => alert("Navigating to Board..."),
      },
      {
        id: "list",
        label: "List",
        icon: <ListIcon />,
        href: "/list",
        selected: false,
        isVisible: true,
        onClick: () => alert("Navigating to List..."),
      },
      {
        id: "calendar",
        label: "Calendar",
        icon: <CalendarIcon />,
        href: "/calendar",
        selected: false,
        isVisible: true,
        onClick: () => alert("Navigating to Calendar..."),
      },
      {
        id: "backlog",
        label: "Backlog",
        icon: <BacklogIcon />,
        href: "/backlog",
        selected: false,
        isVisible: true,
        onClick: () => alert("Navigating to Backlog..."),
      },
    ],
    isCollapsed: false,
  },
};
export const WithActionButton: Story = {
  args: {
    currentProject: {
      id: "project-5",
      name: "Storybook Demo",
      img: storyProjectIcons[3],
    },
    items: [
      {
        id: "board",
        label: "Board",
        icon: <BoardIcon />,
        href: "/board",
        selected: true,
        isVisible: true,
        onClick: () => alert("Demo - Board clicked"),
      },
      {
        id: "calendar",
        label: "Calendar",
        icon: <CalendarIcon />,
        href: "/calendar",
        selected: false,
        isVisible: true,
        onClick: () => alert("Demo - Calendar clicked"),
      },
    ],
    isCollapsed: false,
    actionButtonProps: {
      content: "Sign Out",
      buttonProps: {
        variant: "primary",
        onClick: () => alert("Sign Out clicked"),
        size: "lg",
        fullWidth: true,
        icon: <ExportIcon />,
        iconPosition: "start",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "NavigationalPanel with a custom action button at the bottom, passing content and props via actionButtonProps.",
      },
    },
  },
};

export const DifferentProject: Story = {
  args: {
    currentProject: {
      id: "project-2",
      name: "Mobile App",
      img: storyProjectIcons[4],
    },
    items: [
      {
        id: "board",
        label: "Board",
        icon: <BoardIcon />,
        href: "/board",
        selected: true,
        isVisible: true,
        onClick: () => alert("Mobile App - Board clicked"),
      },
      {
        id: "list",
        label: "List",
        icon: <ListIcon />,
        href: "/list",
        selected: false,
        isVisible: true,
        onClick: () => alert("Mobile App - List clicked"),
      },
      {
        id: "calendar",
        label: "Calendar",
        icon: <CalendarIcon />,
        href: "/calendar",
        selected: false,
        isVisible: true,
        onClick: () => alert("Mobile App - Calendar clicked"),
      },
      {
        id: "backlog",
        label: "Backlog",
        icon: <BacklogIcon />,
        href: "/backlog",
        selected: false,
        isVisible: true,
        onClick: () => alert("Mobile App - Backlog clicked"),
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "NavigationalPanel showing a different project (Mobile App) with the same navigation items.",
      },
    },
  },
};

export const LimitedItems: Story = {
  args: {
    currentProject: {
      id: "project-3",
      name: "Web Platform",
      img: storyProjectIcons[5],
    },
    items: [
      {
        id: "board",
        label: "Board",
        icon: <BoardIcon />,
        href: "/board",
        selected: true,
        isVisible: true,
        onClick: () => alert("Web Platform - Board clicked"),
      },
      {
        id: "calendar",
        label: "Calendar",
        icon: <CalendarIcon />,
        href: "/calendar",
        selected: false,
        isVisible: true,
        onClick: () => alert("Web Platform - Calendar clicked"),
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "NavigationalPanel with limited navigation items, showing only Board and Calendar options.",
      },
    },
  },
};

export const LongProjectName: Story = {
  args: {
    currentProject: {
      id: "project-4",
      name: "Enterprise Management System",
      img: storyProjectIcons[0],
    },
    items: [
      {
        id: "board",
        label: "Board",
        icon: <BoardIcon />,
        href: "/board",
        selected: true,
        isVisible: true,
        onClick: () => alert("Enterprise - Board clicked"),
      },
      {
        id: "list",
        label: "List",
        icon: <ListIcon />,
        href: "/list",
        selected: false,
        isVisible: true,
        onClick: () => alert("Enterprise - List clicked"),
      },
      {
        id: "calendar",
        label: "Calendar",
        icon: <CalendarIcon />,
        href: "/calendar",
        selected: false,
        isVisible: true,
        onClick: () => alert("Enterprise - Calendar clicked"),
      },
      {
        id: "backlog",
        label: "Backlog",
        icon: <BacklogIcon />,
        href: "/backlog",
        selected: false,
        isVisible: true,
        onClick: () => alert("Enterprise - Backlog clicked"),
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "NavigationalPanel with a longer project name to test text handling and wrapping behavior.",
      },
    },
  },
};

export const WithBadge: Story = {
  args: {
    currentProject: {
      id: "project-1",
      name: "Design System",
      img: "https://picsum.photos/24/24?random=1",
    },
    items: [
      {
        id: "board",
        label: "Board",
        icon: <BoardIcon />,
        href: "/board",
        selected: false,
        isVisible: true,
      },
      {
        id: "timeline",
        label: "Timeline",
        icon: <CalendarIcon />,
        href: "/timeline",
        selected: true,
        isVisible: true,
        badge: "New",
      },
      {
        id: "list",
        label: "List",
        icon: <ListIcon />,
        href: "/list",
        selected: false,
        isVisible: true,
      },
    ],
    isCollapsed: false,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Items can show a short badge after the label, such as "New" for a recently added page. The badge is hidden while the panel is collapsed.',
      },
    },
  },
};
