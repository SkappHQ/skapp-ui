import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import StatusCard from "./StatusCard";
import { EditIcon, TrashIcon } from "../../../icons";

const meta: Meta<typeof StatusCard> = {
  title: "Components/Molecules/StatusCard",
  component: StatusCard,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "StatusCard displays status information with a color indicator, title, description, and action buttons for editing and deleting. This component is designed for status management workflows.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    id: {
      control: { type: "text" },
      description: "Unique identifier for the status card (required)",
    },
    color: {
      control: { type: "object" },
      description:
        "Color object with code (hex/rgb) and label (descriptive name)",
    },
    title: {
      control: { type: "text" },
      description: "The main title/label for the status",
    },
    description: {
      control: { type: "text" },
      description: "Description text for additional context (required)",
    },
    className: {
      control: { type: "object" },
      description: "Custom styling classes for title and description sections",
    },
    iconButtons: {
      description: "Edit and delete icon buttons (required)",
      control: { type: "object" },
    },
  },
  args: {
    id: "status-card-1",
    title: "In Progress",
    description: "Tasks currently being worked on",
    color: { code: "#3B82F6", label: "Blue" },
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => alert("Edit status clicked"),
        "aria-label": "Edit status",
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => alert("Delete status clicked"),
        "aria-label": "Delete status",
      },
    },
  },
} satisfies Meta<typeof StatusCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic status card
export const Default: Story = {
  args: {
    id: "status-card-default",
    title: "In Progress",
    description: "Tasks currently being worked on",
    color: { code: "#3B82F6", label: "Blue" },
  },
};

// Status card without color indicator
export const WithoutColor: Story = {
  args: {
    id: "status-card-pending",
    title: "Pending Review",
    description: "Awaiting feedback from team members",
    color: { code: "#D1D5DB", label: "Light Gray" },
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => alert("Edit Pending Review status clicked"),
        "aria-label": "Edit Pending Review status",
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => alert("Delete Pending Review status clicked"),
        "aria-label": "Delete Pending Review status",
      },
    },
  },
};

// Status card with action buttons
export const WithActionButtons: Story = {
  args: {
    id: "status-card-completed",
    title: "Completed",
    description: "All tasks in this status have been finished",
    color: { code: "#10B981", label: "Green" },
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => alert("Edit Completed status clicked"),
        "aria-label": "Edit status",
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => alert("Delete Completed status clicked"),
        "aria-label": "Delete status",
      },
    },
  },
};

// Status card with edit button enabled
export const WithEditButton: Story = {
  args: {
    id: "status-card-review",
    title: "Under Review",
    description: "Items awaiting quality assurance",
    color: { code: "#F59E0B", label: "Amber" },
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => alert("Edit Under Review status clicked"),
        "aria-label": "Edit status",
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => alert("Delete Under Review status clicked (disabled)"),
        "aria-label": "Delete status",
        disabled: true,
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Status card with edit button enabled and delete button disabled.",
      },
    },
  },
};

// Status card with delete button enabled
export const WithDeleteButton: Story = {
  args: {
    id: "status-card-blocked",
    title: "Blocked",
    description: "Tasks that are currently blocked by dependencies",
    color: { code: "#EF4444", label: "Red" },
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => alert("Edit Blocked status clicked (disabled)"),
        "aria-label": "Edit status",
        disabled: true,
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => alert("Delete Blocked status clicked"),
        "aria-label": "Delete status",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Status card with delete button enabled and edit button disabled.",
      },
    },
  },
};

// Different status variations
export const StatusVariations: Story = {
  render: () => (
    <div className="flex max-w-4xl flex-col gap-4 p-4">
      <StatusCard
        id="status-todo"
        title="To Do"
        description="Tasks that haven't been started yet"
        color={{ code: "#6B7280", label: "Gray" }}
        iconButtons={{
          edit: {
            icon: <EditIcon />,
            onClick: () => alert("Edit To Do status clicked"),
            "aria-label": "Edit To Do status",
          },
          delete: {
            icon: <TrashIcon />,
            onClick: () => alert("Delete To Do status clicked"),
            "aria-label": "Delete To Do status",
          },
        }}
      />
      <StatusCard
        id="status-in-progress"
        title="In Progress Task with a Longer Title"
        description="Tasks currently being worked on and the Task has a longer description to test text wrapping and layout within the status card component"
        color={{ code: "#3B82F6", label: "Blue" }}
        iconButtons={{
          edit: {
            icon: <EditIcon />,
            onClick: () => alert("Edit In Progress status clicked"),
            "aria-label": "Edit In Progress status",
          },
          delete: {
            icon: <TrashIcon />,
            onClick: () => alert("Delete In Progress status clicked"),
            "aria-label": "Delete In Progress status",
          },
        }}
      />
      <StatusCard
        id="status-under-review"
        title="Under Review"
        description="Tasks awaiting feedback or approval"
        color={{ code: "#F59E0B", label: "Amber" }}
        iconButtons={{
          edit: {
            icon: <EditIcon />,
            onClick: () => alert("Edit Under Review status clicked"),
            "aria-label": "Edit Under Review status",
          },
          delete: {
            icon: <TrashIcon />,
            onClick: () => alert("Delete Under Review status clicked"),
            "aria-label": "Delete Under Review status",
          },
        }}
      />
      <StatusCard
        id="status-completed"
        title="Completed"
        description="All finished tasks"
        color={{ code: "#10B981", label: "Green" }}
        iconButtons={{
          edit: {
            icon: <EditIcon />,
            onClick: () => alert("Edit Completed status clicked"),
            "aria-label": "Edit Completed status",
          },
          delete: {
            icon: <TrashIcon />,
            onClick: () => alert("Delete Completed status clicked"),
            "aria-label": "Delete Completed status",
          },
        }}
      />
      <StatusCard
        id="status-blocked"
        title="Blocked"
        description="Tasks that are currently blocked"
        color={{ code: "#EF4444", label: "Red" }}
        iconButtons={{
          edit: {
            icon: <EditIcon />,
            onClick: () => alert("Edit Blocked status clicked"),
            "aria-label": "Edit Blocked status",
          },
          delete: {
            icon: <TrashIcon />,
            onClick: () => alert("Delete Blocked status clicked"),
            "aria-label": "Delete Blocked status",
          },
        }}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Different status variations showing various states and colors commonly used in project management workflows.",
      },
    },
  },
};

// Interactive example with all features
export const Interactive: Story = {
  args: {
    id: "status-card-interactive",
    title: "Custom Status",
    description: "You can customize all aspects of this status card",
    color: { code: "#8B5CF6", label: "Purple" },
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => alert("Edit Custom Status clicked"),
        "aria-label": "Edit this status",
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => alert("Delete Custom Status clicked"),
        "aria-label": "Delete this status",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Fully interactive status card with customizable color, text, and action buttons. Use the controls to modify the properties.",
      },
    },
  },
};

// Long text example
export const WithLongText: Story = {
  args: {
    id: "status-card-long-text",
    title: "Awaiting External Dependencies and Third-Party Integrations",
    description:
      "This status represents tasks that are waiting for external dependencies, third-party services, or other systems to be available before work can continue. These items require coordination with external teams.",
    color: { code: "#EC4899", label: "Pink" },
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => alert("Edit status with long text clicked"),
        "aria-label": "Edit status with long text",
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => alert("Delete status with long text clicked"),
        "aria-label": "Delete status with long text",
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example showing how the status card handles longer titles and descriptions.",
      },
    },
  },
};
