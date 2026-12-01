import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import ProjectAccess from "./ProjectAccess";
import { LockIcon, LockOpenIcon } from "../../../icons";

const meta: Meta<typeof ProjectAccess> = {
  title: "Components/Molecules/ProjectAccess",
  component: ProjectAccess,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A ProjectAccess component that displays project access type with icon and description",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: "select",
      options: ["private", "public"],
      description: "The access type of the project",
    },
    title: {
      control: "text",
      description: "The title to display",
    },
    description: {
      control: "text",
      description: "The description to display",
    },
    icon: {
      control: false,
      description: "The icon to display",
    },
    isSelected: {
      control: "boolean",
      description: "Whether this option is currently selected",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
    onSelect: {
      control: false,
      description: "Callback function when access type is selected",
    },
    ariaLabel: {
      control: "text",
      description: "The aria-label text for accessibility",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Private: Story = {
  args: {
    type: "private",
    title: "Private",
    description:
      "Anyone with access to the 'Tenant name' workspace is allowed to search for, view, create, or edit its items",
    icon: <LockIcon />,
    isSelected: false,
    onSelect: (type) => alert(`Selected: ${type} access`),
    ariaLabel: "Select private access",
  },
};

export const Public: Story = {
  args: {
    type: "open",
    title: "Open",
    description:
      "Only administrator and users you assign are allowed to search for, view, create, or edit its items.",
    icon: <LockOpenIcon />,
    isSelected: false,
    onSelect: (type) => alert(`Selected: ${type} access`),
    ariaLabel: "Select open access",
  },
};

export const Selected: Story = {
  args: {
    type: "private",
    title: "Private",
    description:
      "Anyone with access to the 'Tenant name' workspace is allowed to search for, view, create, or edit its items",
    icon: <LockIcon />,
    isSelected: true,
    onSelect: (type) => alert(`Selected: ${type} access`),
    ariaLabel: "Select private access",
  },
};

export const RadioButtonGroup: Story = {
  render: () => {
    const [selectedType, setSelectedType] = useState<"private" | "open">(
      "private",
    );
    return (
      <div
        role="radiogroup"
        aria-label="Project Access Type"
        className="space-y-4"
      >
        <h3 className="mb-4 text-lg font-semibold">
          Select Project Access Type:
        </h3>
        <div className="w-[650px] space-y-4">
          <ProjectAccess
            type="private"
            title="Private"
            description="Anyone with access to the 'Tenant name' workspace is allowed to search for, view, create, or edit its items"
            icon={<LockIcon />}
            isSelected={selectedType === "private"}
            onSelect={() => setSelectedType("private")}
            ariaLabel="Select private access"
          />
          <ProjectAccess
            type="open"
            title="Open"
            description="Only administrator and users you assign are allowed to search for, view, create, or edit its items."
            icon={<LockOpenIcon />}
            isSelected={selectedType === "open"}
            onSelect={() => setSelectedType("open")}
            ariaLabel="Select open access"
          />
        </div>
        <p className="text-secondary-text mt-4 text-sm">
          Selected: <strong>{selectedType}</strong>
        </p>
      </div>
    );
  },
};

export const CustomContent: Story = {
  args: {
    type: "private",
    title: "Custom Access Type",
    description:
      "This is a custom description that overrides the default text for demonstration purposes.",
    icon: <LockIcon className="text-blue-500" />,
    onSelect: (type) => alert(`Selected: ${type} access`),
    ariaLabel: "Select custom access type",
  },
};

export const WithCustomClass: Story = {
  args: {
    type: "private",
    title: "Private",
    description:
      "Anyone with access to the 'Tenant name' workspace is allowed to search for, view, create, or edit its items",
    icon: <LockIcon />,
    className: "shadow-lg",
    onSelect: (type) => alert(`Selected: ${type} access`),
    ariaLabel: "Select private access",
  },
};
