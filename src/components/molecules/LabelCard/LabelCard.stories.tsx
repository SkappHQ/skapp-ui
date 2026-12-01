import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import LabelCard from "./LabelCard";
import { EditIcon, InfoIcon, TrashIcon } from "../../../icons";
import { Label, Tooltip } from "../../atoms";

const meta: Meta<typeof LabelCard> = {
  title: "Components/Molecules/LabelCard",
  component: LabelCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A card component for displaying labels with optional edit and delete actions. Features responsive design and comprehensive accessibility support.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    id: {
      control: { type: "text" },
      description: "Unique identifier for the card",
    },
    label: {
      control: false,
      description: "React node to display as the label content",
    },
    iconButtons: {
      control: false,
      description: "Optional edit and delete icon buttons with click handlers",
    },
    actions: {
      control: false,
      description:
        "Optional custom React node to display as actions on the right side",
    },
    ariaLabel: {
      control: { type: "text" },
      description:
        "Optional aria-label for the main container for accessibility",
    },
  },
  args: {
    id: "label-card-1",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Default story with both edit and delete actions
export const Default: Story = {
  args: {
    id: "label-card-default",
    ariaLabel: "Project label with edit and delete options",
    label: (
      <Label
        textColor="text-Label-text-label-text-purple"
        backgroundColor="bg-Label-background-label-bg-purple"
      >
        Project Label
      </Label>
    ),
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => console.log("Edit clicked"),
        "aria-label": "Edit label",
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => console.log("Delete clicked"),
        "aria-label": "Delete label",
      },
    },
  },
};

// Label card without any actions
export const WithoutActions: Story = {
  args: {
    id: "label-card-no-actions",
    ariaLabel: "Read-only project label",
    label: (
      <Label
        textColor="text-Label-text-label-text-purple"
        backgroundColor="bg-Label-background-label-bg-purple"
      >
        Read-only Label
      </Label>
    ),
  },
};

// Label card with only edit action
export const OnlyEdit: Story = {
  args: {
    id: "label-card-edit-only",
    ariaLabel: "Editable project label",
    label: (
      <Label
        textColor="text-Label-text-label-text-purple"
        backgroundColor="bg-Label-background-label-bg-purple"
      >
        Editable Label
      </Label>
    ),
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => console.log("Edit clicked"),
        "aria-label": "Edit label",
      },
    },
  },
};

// Label card with only delete action
export const OnlyDelete: Story = {
  args: {
    id: "label-card-delete-only",
    ariaLabel: "Deletable project label",
    label: (
      <Label
        textColor="text-Label-text-label-text-purple"
        backgroundColor="bg-Label-background-label-bg-purple"
      >
        Deletable Label
      </Label>
    ),
    iconButtons: {
      delete: {
        icon: <TrashIcon />,
        onClick: () => console.log("Delete clicked"),
        "aria-label": "Delete label",
      },
    },
  },
};

// Multiple label cards with different styles
export const DifferentStyles: Story = {
  render: () => (
    <div className="w-full max-w-4xl space-y-4">
      <LabelCard
        id="label-purple"
        ariaLabel="Purple priority label with edit and delete actions"
        label={
          <Label
            textColor="text-Label-text-label-text-purple"
            backgroundColor="bg-Label-background-label-bg-purple"
          >
            Purple Label
          </Label>
        }
        iconButtons={{
          edit: {
            icon: <EditIcon />,
            onClick: () => console.log("Edit purple label"),
            "aria-label": "Edit purple label",
          },
          delete: {
            icon: <TrashIcon />,
            onClick: () => console.log("Delete purple label"),
            "aria-label": "Delete purple label",
          },
        }}
      />
      <LabelCard
        id="label-blue"
        ariaLabel="Blue priority label with edit action"
        label={
          <Label textColor="text-blue-700" backgroundColor="bg-blue-100">
            Blue Label
          </Label>
        }
        iconButtons={{
          edit: {
            icon: <EditIcon />,
            onClick: () => console.log("Edit blue label"),
            "aria-label": "Edit blue label",
          },
        }}
      />
      <LabelCard
        id="label-green"
        ariaLabel="Green priority label, read-only"
        label={
          <Label textColor="text-green-700" backgroundColor="bg-green-100">
            Green Label
          </Label>
        }
      />
      <LabelCard
        id="label-red"
        ariaLabel="Red high priority label with actions"
        label={
          <Label textColor="text-red-700" backgroundColor="bg-red-100">
            High Priority
          </Label>
        }
        iconButtons={{
          edit: {
            icon: <EditIcon />,
            onClick: () => console.log("Edit red label"),
            "aria-label": "Edit high priority label",
          },
          delete: {
            icon: <TrashIcon />,
            onClick: () => console.log("Delete red label"),
            "aria-label": "Delete high priority label",
          },
        }}
      />
    </div>
  ),
};

// Custom label content (not using Label component)
export const CustomLabelContent: Story = {
  args: {
    id: "label-card-custom",
    ariaLabel: "Custom content label with badge and actions",
    label: (
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700">
          Custom Content
        </span>
        <span className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-600">
          Badge
        </span>
      </div>
    ),
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => console.log("Edit custom label"),
        "aria-label": "Edit custom label",
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => console.log("Delete custom label"),
        "aria-label": "Delete custom label",
      },
    },
  },
};

// Complex custom content with icons
export const ComplexCustomContent: Story = {
  args: {
    id: "label-card-complex",
    ariaLabel: "Complex label with multiple elements",
    label: (
      <div className="flex items-center gap-3">
        <div className="h-6 w-6 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-gray-800">
            Project Alpha
          </span>
          <span className="text-xs text-gray-500">Frontend Team</span>
        </div>
        <span className="rounded bg-yellow-100 px-2 py-1 text-xs font-medium text-yellow-800">
          Active
        </span>
      </div>
    ),
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => console.log("Edit complex label"),
        "aria-label": "Edit project settings",
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => console.log("Delete complex label"),
        "aria-label": "Remove project",
      },
    },
  },
};

// Long label text to test wrapping
export const LongLabelText: Story = {
  args: {
    id: "label-card-long",
    ariaLabel: "Long text label that may wrap to multiple lines",
    label: (
      <Label
        textColor="text-Label-text-label-text-purple"
        backgroundColor="bg-Label-background-label-bg-purple"
      >
        <span className="block max-w-[100px] truncate md:max-w-full">
          This is a very long label text that might wrap to
        </span>
      </Label>
    ),
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => console.log("Edit long label"),
        "aria-label": "Edit long label",
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => console.log("Delete long label"),
        "aria-label": "Delete long label",
      },
    },
  },
};

// Accessibility focused example
export const AccessibilityFocused: Story = {
  args: {
    id: "label-card-accessible",
    ariaLabel:
      "High priority project label with comprehensive accessibility features",
    label: (
      <Label textColor="text-red-700" backgroundColor="bg-red-100">
        Critical Priority
      </Label>
    ),
    iconButtons: {
      edit: {
        icon: <EditIcon />,
        onClick: () => console.log("Edit priority label"),
        "aria-label": "Edit critical priority label settings",
        title: "Edit this priority label",
      },
      delete: {
        icon: <TrashIcon />,
        onClick: () => console.log("Delete priority label"),
        "aria-label": "Delete critical priority label permanently",
        title: "Remove this priority label",
      },
    },
  },
};

// Interactive example with state management
export const Interactive: Story = {
  render: () => {
    const [labels, setLabels] = React.useState([
      { id: "1", text: "Frontend", color: "purple", type: "Team" },
      { id: "2", text: "Backend", color: "blue", type: "Team" },
      { id: "3", text: "Design", color: "green", type: "Team" },
      { id: "4", text: "Critical", color: "red", type: "Priority" },
    ]);

    const handleEdit = (id: string) => {
      const label = labels.find((l) => l.id === id);
      const newText = prompt(
        `Edit ${label?.type.toLowerCase()} label:`,
        label?.text,
      );
      if (newText && newText.trim()) {
        setLabels(
          labels.map((label) =>
            label.id === id ? { ...label, text: newText.trim() } : label,
          ),
        );
      }
    };

    const handleDelete = (id: string) => {
      const label = labels.find((l) => l.id === id);
      if (
        confirm(
          `Are you sure you want to delete the "${label?.text}" ${label?.type.toLowerCase()} label?`,
        )
      ) {
        setLabels(labels.filter((label) => label.id !== id));
      }
    };

    const getColorClasses = (color: string) => {
      switch (color) {
        case "blue":
          return { text: "text-blue-700", bg: "bg-blue-100" };
        case "green":
          return { text: "text-green-700", bg: "bg-green-100" };
        case "red":
          return { text: "text-red-700", bg: "bg-red-100" };
        default:
          return {
            text: "text-Label-text-label-text-purple",
            bg: "bg-Label-background-label-bg-purple",
          };
      }
    };

    return (
      <div className="w-full max-w-4xl space-y-4">
        <div className="mb-6">
          <h3 className="mb-2 text-lg font-semibold text-gray-800">
            Interactive Label Management
          </h3>
          <p className="text-sm text-gray-600">
            Click edit to modify labels or delete to remove them. Try the
            accessibility features with keyboard navigation.
          </p>
        </div>

        {labels.map((label) => {
          const colorClasses = getColorClasses(label.color);
          return (
            <LabelCard
              key={label.id}
              id={`label-${label.id}`}
              ariaLabel={`${label.text} ${label.type.toLowerCase()} label with edit and delete actions`}
              label={
                <Label
                  textColor={colorClasses.text}
                  backgroundColor={colorClasses.bg}
                >
                  {label.text}{" "}
                  <span className="opacity-75">({label.type})</span>
                </Label>
              }
              iconButtons={{
                edit: {
                  icon: <EditIcon />,
                  onClick: () => handleEdit(label.id),
                  "aria-label": `Edit ${label.text} ${label.type.toLowerCase()} label`,
                },
                delete: {
                  icon: <TrashIcon />,
                  onClick: () => handleDelete(label.id),
                  "aria-label": `Delete ${label.text} ${label.type.toLowerCase()} label`,
                },
              }}
            />
          );
        })}

        {labels.length === 0 && (
          <div className="py-12 text-center">
            <p className="mb-4 text-gray-500">All labels have been deleted.</p>
            <button
              className="rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
              onClick={() => window.location.reload()}
            >
              Reset Demo
            </button>
          </div>
        )}
      </div>
    );
  },
};

// Responsive layout demonstration
export const ResponsiveDemo: Story = {
  render: () => (
    <div className="w-full space-y-6">
      <div className="mb-4">
        <h3 className="mb-2 text-lg font-semibold text-gray-800">
          Responsive Behavior
        </h3>
        <p className="text-sm text-gray-600">
          Resize your browser window to see how the cards adapt from column to
          row layout.
        </p>
      </div>

      <div className="space-y-4">
        <LabelCard
          id="responsive-1"
          ariaLabel="Mobile-first responsive label card"
          label={
            <Label textColor="text-blue-700" backgroundColor="bg-blue-100">
              Mobile First Design
            </Label>
          }
          iconButtons={{
            edit: {
              icon: <EditIcon />,
              onClick: () => console.log("Edit mobile label"),
              "aria-label": "Edit mobile design label",
            },
            delete: {
              icon: <TrashIcon />,
              onClick: () => console.log("Delete mobile label"),
              "aria-label": "Delete mobile design label",
            },
          }}
        />

        <LabelCard
          id="responsive-2"
          ariaLabel="Tablet responsive label card"
          label={
            <Label textColor="text-green-700" backgroundColor="bg-green-100">
              Tablet Optimized Layout
            </Label>
          }
          iconButtons={{
            edit: {
              icon: <EditIcon />,
              onClick: () => console.log("Edit tablet label"),
              "aria-label": "Edit tablet layout label",
            },
          }}
        />

        <LabelCard
          id="responsive-3"
          ariaLabel="Desktop responsive label card"
          label={
            <Label textColor="text-purple-700" backgroundColor="bg-purple-100">
              Desktop Wide Format
            </Label>
          }
        />
      </div>
    </div>
  ),
};

// Custom actions with Tooltip
export const WithCustomActions: Story = {
  args: {
    id: "label-card-custom-actions",
    ariaLabel: "Label with custom action buttons including tooltips",
    label: (
      <Label
        textColor="text-Label-text-label-text-purple"
        backgroundColor="bg-Label-background-label-bg-purple"
      >
        Custom Actions Label
      </Label>
    ),
    actions: (
      <div className="flex items-center gap-2">
        <Tooltip content="Edit this label" position="right">
          <InfoIcon className="h-5 w-5 cursor-pointer text-gray-500" />
        </Tooltip>
      </div>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates using the `actions` prop to pass custom React nodes, including IconButtons with Tooltips for enhanced user experience.",
      },
    },
  },
};
