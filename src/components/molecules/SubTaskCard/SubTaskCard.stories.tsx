import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import SubTaskCard from "./SubTaskCard";
import { SubTaskIssueIcon } from "../../../icons";
import { storyAvatars } from "../../../assets/stories";

const meta: Meta<typeof SubTaskCard> = {
  title: "Components/Molecules/SubTaskCard",
  component: SubTaskCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "SubTaskCard component for displaying completed subtasks with status indicators and multiple assignees information using avatar groups.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    id: {
      control: { type: "text" },
      description: "Unique identifier for the subtask card",
    },
    title: {
      control: { type: "text" },
      description: "The title of the subtask",
    },
    icon: {
      control: false,
      description: "Icon component to display",
    },
    status: {
      control: { type: "object" },
      description: "Status object with color and label",
    },
    assignees: {
      control: { type: "object" },
      description: "Array of assignee objects with name and avatar",
    },
    maxVisibleAvatars: {
      control: { type: "number" },
      description: "Maximum number of avatars to display before showing count",
    },
    ariaLabels: {
      control: { type: "object" },
      description: "Object containing all aria labels for accessibility",
    },
    idClassName: {
      control: { type: "text" },
      description: "Optional CSS class name to apply to the id text element",
    },
    onClick: {
      action: "clicked",
      description: "Function called when the card is clicked",
    },
    actionElement: {
      control: false,
      description:
        "React element to display at the end of the card (like a menu)",
    },
    horizontalPadding: {
      control: { type: "text" },
      description: "Control the horizontal padding of the card (px, rem, etc.)",
    },
    position: {
      control: { type: "select" },
      options: ["single", "first", "middle", "last"],
      description:
        "Position in a list of connected cards to control border styling",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const handleCardClick = (id: string) => {
  alert(`Subtask with id "${id}" is clicked`);
};

import KebabMenu from "../KebabMenu/KebabMenu";
import { TrashIcon, EditIcon, PlusIcon } from "../../../icons";

export const Default: Story = {
  args: {
    id: "SK-0002",
    title: "Implement user authentication feature",
    icon: <SubTaskIssueIcon />,
    status: {
      color: "#FDE047",
      label: "In progress",
    },
    assignees: [
      {
        id: "user-1",
        firstName: "John",
        lastName: "Doe",
        src: storyAvatars[1],
      },
    ],
    maxVisibleAvatars: 3,
    ariaLabels: {
      card: "Subtask card for implementing user authentication feature",
      statusIndicator: "Task status indicator",
    },
    onClick: handleCardClick,
  },
};

export const WithLongTitle: Story = {
  args: {
    id: "SK-0002",
    title:
      "This is a very long subtask title that demonstrates how the component handles lengthy text content and ensures proper display",
    icon: <SubTaskIssueIcon />,
    status: {
      color: "#F59E0B",
      label: "Review",
    },
    assignees: [
      {
        id: "user-2",
        firstName: "Alex",
        lastName: "Johnson",
        src: storyAvatars[2],
      },
    ],
    onClick: handleCardClick,
  },
};

export const WithoutAssignees: Story = {
  args: {
    id: "SK-0002",
    title: "Subtask without assignees",
    icon: <SubTaskIssueIcon />,
    status: {
      color: "#6B7280",
      label: "To Do",
    },
    ariaLabels: {
      card: "Unassigned subtask card",
      statusIndicator: "Task status: To Do",
    },
    onClick: handleCardClick,
  },
};

export const WithMultipleAssignees: Story = {
  args: {
    id: "SK-0003",
    title: "Team collaboration task",
    icon: <SubTaskIssueIcon />,
    status: {
      color: "#10B981",
      label: "Done",
    },
    assignees: [
      {
        id: "user-4",
        firstName: "Sarah",
        lastName: "Connor",
        src: storyAvatars[1],
      },
      {
        id: "user-5",
        firstName: "Mike",
        lastName: "Johnson",
        src: storyAvatars[2],
      },
      {
        id: "user-6",
        firstName: "Emma",
        lastName: "Davis",
        src: storyAvatars[3],
      },
    ],
    ariaLabels: {
      card: "Team collaboration task with multiple assignees",
      statusIndicator: "Task status: Done",
    },
    onClick: handleCardClick,
  },
};

export const WithManyAssignees: Story = {
  args: {
    id: "SK-0004",
    title: "Large team initiative",
    icon: <SubTaskIssueIcon />,
    status: {
      color: "#3B82F6",
      label: "In Review",
    },
    assignees: [
      {
        id: "user-7",
        firstName: "John",
        lastName: "Smith",
        src: storyAvatars[1],
      },
      {
        id: "user-8",
        firstName: "Jane",
        lastName: "Doe",
        src: storyAvatars[1],
      },
      {
        id: "user-9",
        firstName: "Bob",
        lastName: "Wilson",
        src: storyAvatars[4],
      },
      {
        id: "user-10",
        firstName: "Alice",
        lastName: "Brown",
        src: storyAvatars[3],
      },
      {
        id: "user-11",
        firstName: "Charlie",
        lastName: "Green",
        src: storyAvatars[2],
      },
    ],
    ariaLabels: {
      card: "Large team initiative with many assignees",
      statusIndicator: "Task status: In review",
    },
    onClick: handleCardClick,
  },
};

export const WithoutStatus: Story = {
  args: {
    id: "SK-0002",
    title: "Subtask without status",
    icon: <SubTaskIssueIcon />,
    assignees: [
      {
        id: "user-3",
        firstName: "Sam",
        lastName: "Wilson",
        src: storyAvatars[4],
      },
    ],
    ariaLabels: {
      card: "Subtask without status information",
    },
    onClick: handleCardClick,
  },
};

export const SimpleKebabMenu: Story = {
  args: {
    id: "SK-0005",
    title: "Subtask with kebab menu",
    icon: <SubTaskIssueIcon />,
    status: {
      color: "#10B981",
      label: "In progress",
    },
    assignees: [
      {
        id: "user-4",
        firstName: "Sarah",
        lastName: "Connor",
        src: storyAvatars[1],
      },
    ],
    onClick: handleCardClick,
    actionElement: (
      <KebabMenu
        id="subtask-kebab-menu"
        menuItems={[
          {
            id: "edit",
            label: "Edit",
            icon: { start: <EditIcon /> },
            onClick: () => console.log("Edit clicked"),
          },
          {
            id: "delete",
            label: "Delete",
            icon: { start: <TrashIcon /> },
            onClick: () => console.log("Delete clicked"),
          },
        ]}
      />
    ),
  },
};

export const WithCustomPadding: Story = {
  args: {
    id: "SK-0006",
    title: "Subtask with custom horizontal padding",
    icon: <SubTaskIssueIcon />,
    status: {
      color: "#6B7280",
      label: "To Do",
    },
    horizontalPadding: "1rem", // px-4 equivalent
    onClick: handleCardClick,
  },
};

// Connected Card Stories
const consoleHandleCardClick = (id: string) => {
  console.log(`Card ${id} clicked`);
};

export const ConnectedCardsList: Story = {
  render: () => (
    <div className="w-full">
      {/* First example: Standard connected cards */}
      <h3 className="mb-4 text-sm font-medium">Connected Cards List</h3>
      <div className="w-full">
        <SubTaskCard
          id="SK-0010"
          title="First connected card"
          icon={<SubTaskIssueIcon />}
          status={{
            color: "#6B7280",
            label: "To Do",
          }}
          position="first"
          onClick={consoleHandleCardClick}
        />
        <SubTaskCard
          id="SK-0011"
          title="Middle connected card with borders"
          icon={<SubTaskIssueIcon />}
          status={{
            color: "#FDE047",
            label: "In progress",
          }}
          position="middle"
          onClick={consoleHandleCardClick}
        />
        <SubTaskCard
          id="SK-0012"
          title="Another middle card with borders"
          icon={<SubTaskIssueIcon />}
          status={{
            color: "#3B82F6",
            label: "Review",
          }}
          position="middle"
          onClick={consoleHandleCardClick}
        />

        <SubTaskCard
          id="SK-0013"
          title="Last connected card"
          icon={<SubTaskIssueIcon />}
          status={{
            color: "#10B981",
            label: "Done",
          }}
          position="last"
          onClick={consoleHandleCardClick}
          actionElement={
            <KebabMenu
              id="connected-kebab-menu"
              menuItems={[
                {
                  id: "edit",
                  label: "Edit",
                  icon: { start: <EditIcon /> },
                  onClick: () => console.log("Edit clicked"),
                },
              ]}
            />
          }
        />
      </div>

      {/* Second example: Connected cards with custom padding */}
      <h3 className="mt-8 mb-4 text-sm font-medium">
        Connected Cards with Tight Padding
      </h3>
      <div className="w-full">
        <SubTaskCard
          id="SK-0020"
          title="First card (tight padding)"
          icon={<SubTaskIssueIcon />}
          status={{
            color: "#6B7280",
            label: "To Do",
          }}
          position="first"
          horizontalPadding="0.25rem"
          onClick={consoleHandleCardClick}
        />
        <SubTaskCard
          id="SK-0021"
          title="Middle card (tight padding)"
          icon={<SubTaskIssueIcon />}
          status={{
            color: "#FDE047",
            label: "In progress",
          }}
          position="middle"
          horizontalPadding="0.25rem"
          onClick={consoleHandleCardClick}
        />
        <SubTaskCard
          id="SK-0022"
          title="Last card (tight padding)"
          icon={<SubTaskIssueIcon />}
          status={{
            color: "#10B981",
            label: "Done",
          }}
          position="last"
          horizontalPadding="0.25rem"
          onClick={consoleHandleCardClick}
        />
      </div>
    </div>
  ),
};

export const SingleConnectedCard: Story = {
  args: {
    id: "SK-0001",
    title: "Single card with default border styling",
    icon: <SubTaskIssueIcon />,
    status: {
      color: "#6B7280",
      label: "To Do",
    },
    position: "single", // This is the default, so it's optional
    onClick: consoleHandleCardClick,
  },
};

export const KebabMenuWithConnectedCards: Story = {
  render: () => (
    <div className="w-full">
      <h3 className="mb-4 text-sm font-medium">
        Connected Cards with Kebab Menus
      </h3>
      <div className="w-full">
        <SubTaskCard
          id="SK-0031"
          title="First card with kebab menu"
          icon={<SubTaskIssueIcon />}
          status={{
            color: "#6B7280",
            label: "To Do",
          }}
          position="first"
          onClick={consoleHandleCardClick}
          actionElement={
            <KebabMenu
              id="kebab-menu-first"
              menuItems={[
                {
                  id: "edit",
                  label: "Edit",
                  icon: { start: <EditIcon /> },
                  onClick: () => console.log("Edit clicked"),
                },
                {
                  id: "delete",
                  label: "Delete",
                  icon: { start: <TrashIcon /> },
                  onClick: () => console.log("Delete clicked"),
                },
              ]}
            />
          }
        />
        <SubTaskCard
          id="SK-0032"
          title="Middle card with kebab menu"
          icon={<SubTaskIssueIcon />}
          status={{
            color: "#FDE047",
            label: "In progress",
          }}
          position="middle"
          onClick={consoleHandleCardClick}
          actionElement={
            <KebabMenu
              id="kebab-menu-middle"
              menuItems={[
                {
                  id: "edit",
                  label: "Edit",
                  icon: { start: <EditIcon /> },
                  onClick: () => console.log("Edit clicked"),
                },
                {
                  id: "delete",
                  label: "Delete",
                  icon: { start: <TrashIcon /> },
                  onClick: () => console.log("Delete clicked"),
                },
              ]}
            />
          }
        />
        <SubTaskCard
          id="SK-0033"
          title="Last card with kebab menu"
          icon={<SubTaskIssueIcon />}
          status={{
            color: "#10B981",
            label: "Done",
          }}
          position="last"
          onClick={consoleHandleCardClick}
          actionElement={
            <KebabMenu
              id="kebab-menu-last"
              menuItems={[
                {
                  id: "edit",
                  label: "Edit",
                  icon: { start: <EditIcon /> },
                  onClick: () => console.log("Edit clicked"),
                },
                {
                  id: "delete",
                  label: "Delete",
                  icon: { start: <TrashIcon /> },
                  onClick: () => console.log("Delete clicked"),
                },
              ]}
            />
          }
        />
      </div>
    </div>
  ),
};
