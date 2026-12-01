import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import WorkspaceLayout from "./WorkspaceLayout";
import {
  HomeIcon,
  PlusIcon,
  BellIcon,
  SettingsIcon,
  BoardIcon,
  ListIcon,
  CalendarIcon,
  BacklogIcon,
  SidebarOpenIcon,
  SidebarCloseIcon,
  ExportIcon,
} from "../../../icons";
import { Button } from "../../atoms";
import skappLogo from "../../../assets/images/skapp-logo.png";
import { storyAvatars, storyProjectIcons } from "../../../assets/stories";

const meta: Meta<typeof WorkspaceLayout> = {
  title: "Components/Templates/WorkspaceLayout",
  component: WorkspaceLayout,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A complete workspace layout template that combines the AppBar and NavigationalPanel components with a main content area. Perfect for application dashboards and workspace interfaces.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: { type: "text" },
      description: "Main content to be displayed in the workspace",
      table: {
        type: {
          summary: "React.ReactNode",
        },
      },
    },
    appBar: {
      control: { type: "object" },
      description:
        "AppBar configuration including profile data, menu items, logo, navigation panel icon, and action buttons",
      table: {
        type: {
          summary: "AppBarProps",
        },
      },
    },
    navigationalPanel: {
      control: { type: "object" },
      description:
        "NavigationalPanel configuration including current project, navigation items, and collapsed state",
      table: {
        type: {
          summary: "NavigationalPanelProps",
        },
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// Sample main content component
const SampleContent = () => (
  <div className="flex h-full items-center justify-center bg-gray-50">
    <div className="text-center">
      <h1 className="mb-4 text-3xl font-bold text-gray-800">
        Welcome to Your Workspace
      </h1>
      <p className="text-lg text-gray-600">
        This is the main content area of your application.
      </p>
    </div>
  </div>
);

// Wrapper component to manage navigation panel state
const WorkspaceLayoutWithState = (args: any) => {
  const [isNavPanelCollapsed, setIsNavPanelCollapsed] = React.useState(false);

  const toggleNavigationPanel = () => {
    setIsNavPanelCollapsed(!isNavPanelCollapsed);
  };

  return (
    <WorkspaceLayout
      {...args}
      appBar={{
        ...args.appBar,
        navigationPanelIcon: {
          icon: isNavPanelCollapsed ? (
            <SidebarOpenIcon />
          ) : (
            <SidebarCloseIcon />
          ),
          onClick: toggleNavigationPanel,
          "aria-label": isNavPanelCollapsed
            ? "Open navigation panel"
            : "Close navigation panel",
          isRounded: true,
          className:
            "!h-9 !w-9 [&_svg]:!w-[22px] [&_svg]:!h-[22px] hover:bg-gray-100 rounded-full flex items-center justify-center",
        },
      }}
      navigationalPanel={{
        ...args.navigationalPanel,
        isCollapsed: isNavPanelCollapsed,
      }}
    />
  );
};

export const Default: Story = {
  render: (args) => <WorkspaceLayoutWithState {...args} />,
  args: {
    children: <SampleContent />,
    appBar: {
      avatar: {
        id: "app-bar-avatar",
        firstName: "Demo",
        lastName: "User",
        src: storyAvatars[0],
        onClick: () => alert("Avatar clicked"),
      },
      logo: {
        src: skappLogo,
        alt: "Company Logo",
      },
      menuItems: [
        {
          id: "home",
          label: "Home",
          icon: <HomeIcon />,
          type: "icon",
          onClick: () => alert("Navigating to Home..."),
          selected: true,
        },
        {
          id: "project-1",
          label: "Design System",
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
    },
    navigationalPanel: {
      isCollapsed: false,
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
          onClick: () => alert("Board clicked"),
        },
        {
          id: "list",
          label: "List",
          icon: <ListIcon />,
          href: "/list",
          selected: false,
          isVisible: true,
          onClick: () => alert("List clicked"),
        },
        {
          id: "calendar",
          label: "Calendar",
          icon: <CalendarIcon />,
          href: "/calendar",
          selected: false,
          isVisible: true,
          onClick: () => alert("Calendar clicked"),
        },
        {
          id: "backlog",
          label: "Backlog",
          icon: <BacklogIcon />,
          href: "/backlog",
          selected: false,
          isVisible: true,
          onClick: () => alert("Backlog clicked"),
        },
      ],
    },
  },
};

export const WithSelectedProject: Story = {
  render: (args) => <WorkspaceLayoutWithState {...args} />,
  args: {
    children: <SampleContent />,
    appBar: {
      avatar: {
        id: "app-bar-avatar",
        firstName: "Demo",
        lastName: "User",
        src: storyAvatars[0],
        onClick: () => alert("Avatar clicked"),
      },
      logo: {
        src: skappLogo,
        alt: "Company Logo",
      },
      menuItems: [
        {
          id: "home",
          label: "Home",
          icon: <HomeIcon />,
          type: "icon" as const,
          onClick: () => alert("Navigating to Home..."),
          selected: false,
        },
        {
          id: "project-1",
          label: "Design System",
          src: storyProjectIcons[3],
          type: "image" as const,
          onClick: () => alert("Opening Design System project..."),
          selected: true, // Select "Design System" project
        },
        {
          id: "project-2",
          label: "Mobile App",
          src: storyProjectIcons[4],
          type: "image" as const,
          onClick: () => alert("Opening Mobile App project..."),
          selected: false,
        },
        {
          id: "project-3",
          label: "Web Platform",
          src: storyProjectIcons[5],
          type: "image" as const,
          onClick: () => alert("Opening Web Platform project..."),
          selected: false,
        },
      ],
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
    navigationalPanel: {
      isCollapsed: false,
      currentProject: {
        id: "project-2",
        name: "Mobile App",
        img: storyProjectIcons[2],
      },
      items: [
        {
          id: "board",
          label: "Board",
          icon: <BoardIcon />,
          href: "/board",
          isVisible: true,
          selected: false,
          onClick: () => alert("Board clicked"),
        },
        {
          id: "list",
          label: "List",
          icon: <ListIcon />,
          href: "/list",
          isVisible: true,
          selected: false,
          onClick: () => alert("List clicked"),
        },
        {
          id: "calendar",
          label: "Calendar",
          icon: <CalendarIcon />,
          href: "/calendar",
          isVisible: true,
          selected: false,
          onClick: () => alert("Calendar clicked"),
        },
        {
          id: "backlog",
          label: "Backlog",
          icon: <BacklogIcon />,
          href: "/backlog",
          isVisible: true,
          selected: false,
          onClick: () => alert("Backlog clicked"),
        },
      ],
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Workspace layout with the second project selected in the AppBar menu and corresponding project displayed in the NavigationalPanel.",
      },
    },
  },
};

export const MinimalActions: Story = {
  render: (args) => <WorkspaceLayoutWithState {...args} />,
  args: {
    children: <SampleContent />,
    appBar: {
      avatar: {
        id: "app-bar-avatar",
        firstName: "Demo",
        lastName: "User",
        src: storyAvatars[0],
        onClick: () => alert("Avatar clicked"),
      },
      logo: {
        src: skappLogo,
        alt: "Company Logo",
      },
      menuItems: [
        {
          id: "home",
          label: "Home",
          icon: <HomeIcon />,
          type: "icon" as const,
          onClick: () => alert("Navigating to Home..."),
          selected: true,
        },
        {
          id: "project-1",
          label: "Design System",
          src: storyProjectIcons[3],
          type: "image" as const,
          onClick: () => alert("Opening Design System project..."),
          selected: false,
        },
        {
          id: "project-2",
          label: "Mobile App",
          src: storyProjectIcons[4],
          type: "image" as const,
          onClick: () => alert("Opening Mobile App project..."),
          selected: false,
        },
        {
          id: "project-3",
          label: "Web Platform",
          src: storyProjectIcons[5],
          type: "image" as const,
          onClick: () => alert("Opening Web Platform project..."),
          selected: false,
        },
      ],
      children: (
        <Button
          icon={<PlusIcon />}
          variant="tertiary"
          size="sm"
          onClick={() => alert("Create button clicked")}
        >
          Create
        </Button>
      ),
    },
    navigationalPanel: {
      isCollapsed: false,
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
          isVisible: true,
          selected: false,
          onClick: () => alert("Board clicked"),
        },
        {
          id: "list",
          label: "List",
          icon: <ListIcon />,
          href: "/list",
          isVisible: true,
          selected: false,
          onClick: () => alert("List clicked"),
        },
        {
          id: "calendar",
          label: "Calendar",
          icon: <CalendarIcon />,
          href: "/calendar",
          isVisible: true,
          selected: false,
          onClick: () => alert("Calendar clicked"),
        },
        {
          id: "backlog",
          label: "Backlog",
          icon: <BacklogIcon />,
          href: "/backlog",
          isVisible: true,
          selected: false,
          onClick: () => alert("Backlog clicked"),
        },
      ],
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Workspace layout with minimal action buttons in the AppBar, showing just a create button.",
      },
    },
  },
};

export const WithNavBarActionButtons: Story = {
  render: (args) => <WorkspaceLayoutWithState {...args} />,
  args: {
    children: <SampleContent />,
    appBar: {
      avatar: {
        id: "app-bar-avatar",
        firstName: "Demo",
        lastName: "User",
        src: storyAvatars[0],
        onClick: () => alert("Avatar clicked"),
      },
      logo: {
        src: skappLogo,
        alt: "Company Logo",
      },
      menuItems: [
        {
          id: "home",
          label: "Home",
          icon: <HomeIcon />,
          type: "icon" as const,
          onClick: () => alert("Navigating to Home..."),
          selected: false,
        },
        {
          id: "project-1",
          label: "Design System",
          src: storyProjectIcons[3],
          type: "image" as const,
          onClick: () => alert("Opening Design System project..."),
          selected: true,
        },
        {
          id: "project-2",
          label: "Mobile App",
          src: storyProjectIcons[4],
          type: "image" as const,
          onClick: () => alert("Opening Mobile App project..."),
          selected: false,
        },
        {
          id: "project-3",
          label: "Web Platform",
          src: storyProjectIcons[5],
          type: "image" as const,
          onClick: () => alert("Opening Web Platform project..."),
          selected: false,
        },
      ],
      children: (
        <div className="flex w-full items-center justify-between gap-4 md:w-max md:justify-end">
          <Button
            icon={<PlusIcon />}
            variant="tertiary"
            size="sm"
            onClick={() => alert("Create new item")}
          >
            Create
          </Button>
          <div className="flex items-center gap-4">
            <button
              aria-label="Notifications"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-gray-100"
              onClick={() => alert("Notifications opened")}
            >
              <BellIcon />
            </button>
            <button
              aria-label="Settings"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-gray-100"
              onClick={() => alert("Settings opened")}
            >
              <SettingsIcon />
            </button>
          </div>
        </div>
      ),
    },
    navigationalPanel: {
      isCollapsed: false,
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
          isVisible: true,
          selected: true,
          onClick: () => alert("Board clicked"),
        },
        {
          id: "list",
          label: "List",
          icon: <ListIcon />,
          href: "/list",
          isVisible: true,
          selected: false,
          onClick: () => alert("List clicked"),
        },
        {
          id: "calendar",
          label: "Calendar",
          icon: <CalendarIcon />,
          href: "/calendar",
          isVisible: true,
          selected: false,
          onClick: () => alert("Calendar clicked"),
        },
        {
          id: "backlog",
          label: "Backlog",
          icon: <BacklogIcon />,
          href: "/backlog",
          isVisible: true,
          selected: false,
          onClick: () => alert("Backlog clicked"),
        },
      ],
      actionButtonProps: {
        content: "Sign out",
        buttonProps: {
          variant: "secondary",
          onClick: () => alert("Exporting project data..."),
          size: "md",
          icon: <ExportIcon color="#2a61a0" />,
          iconPosition: "start",
        },
      },
      actionIconButtonProps: {
        iconButtonProps: {
          icon: <ExportIcon color="#2a61a0" />,
          onClick: () => alert("Exporting project data..."),
          isRounded: true,
          variant: "outlined",
        },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Complete workspace layout showcasing action buttons in both the AppBar (Create, Notifications, Settings) and NavigationalPanel (Export Data button). This demonstrates how to implement a fully-featured interface with multiple action points for user interaction.",
      },
    },
  },
};
