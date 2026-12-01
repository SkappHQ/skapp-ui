import type { Meta, StoryObj } from "@storybook/react";
import BacklogItem from "./BacklogItem";
import React, { useState } from "react";
import { fn } from "storybook/test";
import LowPriorityIcon from "../../../icons/LowPriorityIcon";
import HighPriorityIcon from "../../../icons/HighPriorityIcon";
import MediumPriorityIcon from "../../../icons/HighPriorityIcon";
import { TaskIcon } from "../../../icons";
import {
  PriorityIconProps,
  Label,
  PriorityIcon,
  Epic,
  StatusComponent,
} from "../../atoms";
import { AvatarGroup } from "../AvatarGroup";
import { storyAvatars } from "../../../assets/stories";

// Status Component for Stories

const meta: Meta<typeof BacklogItem> = {
  title: "Components/Molecules/BacklogItem",
  component: BacklogItem,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A responsive backlog task item component that adapts to different screen sizes. Features editable text, priority indicators, status labels, and avatar groups. Optimized for mobile and desktop views.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    checkbox: {
      control: { type: "object" },
      description:
        "Checkbox props including checked state and onChange handler",
    },
    itemReference: {
      control: { type: "text" },
      description:
        "Task title text (usually in SK-XXX format) - used as unique identifier",
    },
    titleDescription: {
      control: { type: "text" },
      description: "Task description text",
    },
    priority: {
      control: { type: "object" },
      description: "Priority React node (usually a PriorityIcon component)",
    },
    taskIcon: {
      control: { type: "object" },
      description: "Task icon React node",
    },
    label: {
      control: { type: "object" },
      description: "Label React node (can be a Label component or any JSX)",
    },
    status: {
      control: { type: "object" },
      description: "Status object with text and icon color",
    },
    avatars: {
      control: { type: "object" },
      description: "Array of avatar objects",
    },
    estimation: {
      control: { type: "object" },
      description: "Estimation Label component with time/effort estimates",
    },
    onEditSave: {
      action: "saved",
      description: "Callback when save button is clicked",
    },
    onEditCancel: {
      action: "cancelled",
      description: "Callback when cancel button is clicked",
    },
    onRowClick: {
      action: "clicked",
      description: "Callback when the task item is clicked",
    },
    ariaLabel: {
      control: { type: "object" },
      description:
        "Aria labels object with component, checkButton, and cancelButton properties",
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

const defaultPriorityConfig: Record<string, PriorityIconProps> = {
  low: {
    icon: <LowPriorityIcon />,
    bgColor: "bg-[#D8F999]",
    ariaLabel: "Low priority task",
  },
  medium: {
    icon: <MediumPriorityIcon />,
    bgColor: "bg-[#FFF3C1]",
    ariaLabel: "Medium priority task",
  },
  high: {
    icon: <HighPriorityIcon />,
    bgColor: "bg-[#FFD6D9]",
    ariaLabel: "High priority task",
  },
};

// DEFAULT STATE
export const Default: Story = {
  render: (args) => {
    const [isChecked, setIsChecked] = useState(args.checkbox?.checked || false);
    const [taskDescription, setTaskDescription] = useState(
      args.titleDescription,
    );

    const handleCheckboxChange = (checked: boolean) => {
      setIsChecked(checked);
      console.log(`Checkbox changed to: ${checked}`);
    };

    const handleEditSave = (title: string, newDescription: string) => {
      setTaskDescription(newDescription);
      console.log(`Task ${title} description updated to: ${newDescription}`);
    };

    return (
      <BacklogItem
        {...args}
        checkbox={{
          checked: isChecked,
          onChange: handleCheckboxChange,
        }}
        titleDescription={taskDescription}
        onEditSave={handleEditSave}
        onEditCancel={() => console.log("Edit cancelled")}
        onRowClick={args.onRowClick}
      />
    );
  },
  args: {
    checkbox: {
      checked: false,
      onChange: fn(),
    },
    itemReference: "SK-002",
    titleDescription: "Create User Management System",
    taskIcon: <TaskIcon />,
    priority: (
      <PriorityIcon
        icon={<HighPriorityIcon />}
        bgColor="bg-red-100"
        ariaLabel="High priority task"
      />
    ),
    label: (
      <Epic
        textColor="text-label-text-purple"
        backgroundColor="bg-label-bg-purple"
        className="h-[32px] truncate px-3 py-1"
      >
        Create User Management
      </Epic>
    ),
    status: (
      <StatusComponent
        text="In Progress"
        iconColor="bg-yellow-300"
        backgroundColor="bg-gray-200"
      />
    ),
    estimation: (
      <Label
        textColor="text-gray-700"
        backgroundColor="bg-gray-100"
        className="h-[32px] truncate px-3 py-1"
      >
        30 days
      </Label>
    ),
    avatars: (
      <AvatarGroup
        avatars={[
          {
            alt: "John Doe",
            firstName: "John",
            id: "1",
            lastName: "Doe",
            src: storyAvatars[0],
          },
          {
            alt: "Jane Smith",
            firstName: "Jane",
            id: "2",
            lastName: "Smith",
            src: storyAvatars[1],
          },
        ]}
        maxVisible={2}
        className="-space-x-6"
      />
    ),
    onRowClick: (id) => alert(`Task item with id: ${id} clicked!`),
    descriptionMaxLength: 255,
  },
};

// Different color example
export const WithDifferentColor: Story = {
  render: (args) => {
    const [isChecked, setIsChecked] = useState(args.checkbox?.checked || false);
    const [taskDescription, setTaskDescription] = useState(
      args.titleDescription,
    );

    const handleCheckboxChange = (checked: boolean) => {
      setIsChecked(checked);
      console.log(`Checkbox changed to: ${checked}`);
    };

    const handleEditSave = (title: string, newDescription: string) => {
      setTaskDescription(newDescription);
      console.log(`Task ${title} description updated to: ${newDescription}`);
    };

    return (
      <BacklogItem
        {...args}
        checkbox={{
          checked: isChecked,
          onChange: handleCheckboxChange,
        }}
        titleDescription={taskDescription}
        onEditSave={handleEditSave}
        onEditCancel={() => console.log("Edit cancelled")}
        onRowClick={args.onRowClick}
      />
    );
  },
  args: {
    checkbox: {
      checked: true,
      onChange: fn(),
    },
    itemReference: "SK-003",
    titleDescription: "Fix Authentication Bug",
    taskIcon: <TaskIcon />,
    priority: (
      <PriorityIcon
        icon={<MediumPriorityIcon />}
        bgColor="bg-yellow-100"
        ariaLabel="Medium priority task"
      />
    ),
    label: (
      <Epic
        textColor="text-blue-700"
        backgroundColor="bg-blue-100"
        className="h-[32px] truncate px-3 py-1"
      >
        Fix Authentication Bug
      </Epic>
    ),
    status: <StatusComponent text="To Do" iconColor="bg-blue-500" />,
    estimation: (
      <Label
        textColor="text-blue-700"
        backgroundColor="bg-blue-50"
        className="h-[32px] truncate px-3 py-1"
      >
        100h
      </Label>
    ),
    avatars: (
      <AvatarGroup
        avatars={[
          {
            alt: "Mike Johnson",
            firstName: "Mike",
            id: "3",
            lastName: "Johnson",
            src: storyAvatars[2],
          },
          {
            alt: "Sarah Wilson",
            firstName: "Sarah",
            id: "4",
            lastName: "Wilson",
            src: storyAvatars[2],
          },
          {
            alt: "Tom Brown",
            firstName: "Tom",
            id: "5",
            lastName: "Brown",
            src: storyAvatars[2],
          },
        ]}
        maxVisible={2}
        className="-space-x-6"
      />
    ),
    onRowClick: (id) => alert(`Task item with id: ${id} clicked!`),
    descriptionMaxLength: 255,
  },
};

// Long title example
export const WithLongTitle: Story = {
  render: (args) => {
    const [isChecked, setIsChecked] = useState(args.checkbox?.checked || false);
    const [taskDescription, setTaskDescription] = useState(
      args.titleDescription,
    );

    const handleCheckboxChange = (checked: boolean) => {
      setIsChecked(checked);
      console.log(`Checkbox changed to: ${checked}`);
    };

    const handleEditSave = (title: string, newDescription: string) => {
      setTaskDescription(newDescription);
      console.log(`Task ${title} description updated to: ${newDescription}`);
    };

    return (
      <BacklogItem
        {...args}
        checkbox={{
          checked: isChecked,
          onChange: handleCheckboxChange,
        }}
        titleDescription={taskDescription}
        onEditSave={handleEditSave}
        onEditCancel={() => console.log("Edit cancelled")}
        onRowClick={args.onRowClick}
      />
    );
  },
  args: {
    checkbox: {
      checked: false,
      onChange: fn(),
    },
    itemReference: "SK-004",
    titleDescription:
      "Implement comprehensive user management system with role-based access control",
    taskIcon: <TaskIcon />,
    priority: (
      <PriorityIcon
        icon={<LowPriorityIcon />}
        bgColor="bg-green-100"
        ariaLabel="Low priority task"
      />
    ),
    label: (
      <Epic
        textColor="text-red-700"
        backgroundColor="bg-red-100"
        className="h-[32px] truncate px-3 py-1"
      >
        Comprehensive User Management
      </Epic>
    ),
    status: <StatusComponent text="Done" iconColor="bg-green-500" />,
    estimation: (
      <Label
        textColor="text-green-700"
        backgroundColor="bg-green-50"
        className="h-[32px] truncate px-3 py-1"
      >
        5 pts
      </Label>
    ),
    avatars: (
      <AvatarGroup
        avatars={[
          {
            alt: "Sarah Wilson",
            firstName: "Sarah",
            id: "4",
            lastName: "Wilson",
            src: storyAvatars[3],
          },
          {
            alt: "Alex Brown",
            firstName: "Alex",
            id: "5",
            lastName: "Brown",
            src: storyAvatars[4],
          },
        ]}
        maxVisible={2}
        className="-space-x-6"
      />
    ),
    descriptionMaxLength: 255,
    onRowClick: (id) => alert(`Task item with id: ${id} clicked!`),
  },
};

// Mobile view showcase
export const MobileView: Story = {
  render: (args) => {
    const [isChecked, setIsChecked] = useState(args.checkbox?.checked || false);
    const [taskDescription, setTaskDescription] = useState(
      args.titleDescription,
    );

    const handleCheckboxChange = (checked: boolean) => {
      setIsChecked(checked);
      console.log(`Checkbox changed to: ${checked}`);
    };

    const handleEditSave = (title: string, newDescription: string) => {
      setTaskDescription(newDescription);
      console.log(`Task ${title} description updated to: ${newDescription}`);
    };

    return (
      <div className="max-w-sm">
        <BacklogItem
          {...args}
          checkbox={{
            checked: isChecked,
            onChange: handleCheckboxChange,
          }}
          titleDescription={taskDescription}
          onEditSave={handleEditSave}
          onEditCancel={() => console.log("Edit cancelled")}
          onRowClick={args.onRowClick}
        />
      </div>
    );
  },
  args: {
    checkbox: {
      checked: true,
      onChange: fn(),
    },
    itemReference: "SK-005",
    titleDescription: "Mobile responsive task item",
    taskIcon: <TaskIcon />,
    priority: (
      <PriorityIcon
        icon={<HighPriorityIcon />}
        bgColor="bg-red-100"
        ariaLabel="High priority task"
      />
    ),
    label: (
      <Epic
        textColor="text-green-700"
        backgroundColor="bg-green-100"
        className="h-[32px] truncate px-3 py-1"
      >
        Mobile Features
      </Epic>
    ),
    status: <StatusComponent text="In Progress" iconColor="bg-yellow-300" />,
    estimation: (
      <Label
        textColor="text-purple-700"
        backgroundColor="bg-purple-50"
        className="h-[32px] truncate px-3 py-1"
      >
        15 days
      </Label>
    ),
    avatars: (
      <AvatarGroup
        avatars={[
          {
            alt: "John Doe",
            firstName: "John",
            id: "1",
            isBorder: true,
            lastName: "Doe",
            src: storyAvatars[0],
          },
        ]}
        maxVisible={2}
        className="-space-x-6"
      />
    ),
    descriptionMaxLength: 255,
    onRowClick: (id) => alert(`Task item with id: ${id} clicked!`),
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
};

// Minimal/Empty props example
export const WithMinimalProps: Story = {
  render: (args) => {
    const [isChecked, setIsChecked] = useState(args.checkbox?.checked || false);
    const [taskDescription, setTaskDescription] = useState(
      args.titleDescription,
    );

    const handleCheckboxChange = (checked: boolean) => {
      setIsChecked(checked);
      console.log(`Checkbox changed to: ${checked}`);
    };

    const handleEditSave = (title: string, newDescription: string) => {
      setTaskDescription(newDescription);
      console.log(`Task ${title} description updated to: ${newDescription}`);
    };

    return (
      <BacklogItem
        {...args}
        checkbox={{
          checked: isChecked,
          onChange: handleCheckboxChange,
        }}
        titleDescription={taskDescription}
        onEditSave={handleEditSave}
        onEditCancel={() => console.log("Edit cancelled")}
        onRowClick={args.onRowClick}
      />
    );
  },
  args: {
    checkbox: {
      checked: false,
      onChange: fn(),
    },
    itemReference: "SK-006",
    titleDescription: "Minimal Task Item",
    taskIcon: <TaskIcon />,
    priority: (
      <PriorityIcon
        icon={<LowPriorityIcon />}
        bgColor="bg-green-100"
        ariaLabel="Low priority task"
      />
    ),
    estimation: (
      <Label
        textColor="text-gray-600"
        backgroundColor="bg-gray-50"
        className="h-[32px] truncate px-3 py-1"
      >
        2h
      </Label>
    ),
    onRowClick: (id) => alert(`Task item with id: ${id} clicked!`),
    descriptionMaxLength: 255,
    // All other props are optional and will be undefined/empty
  },
};

// Empty arrays and minimal data
export const WithEmptyArrays: Story = {
  render: (args) => {
    const [isChecked, setIsChecked] = useState(args.checkbox?.checked || false);
    const [taskDescription, setTaskDescription] = useState(
      args.titleDescription,
    );

    const handleCheckboxChange = (checked: boolean) => {
      setIsChecked(checked);
      console.log(`Checkbox changed to: ${checked}`);
    };

    const handleEditSave = (title: string, newDescription: string) => {
      setTaskDescription(newDescription);
      console.log(`Task ${title} description updated to: ${newDescription}`);
    };

    return (
      <BacklogItem
        {...args}
        checkbox={{
          checked: isChecked,
          onChange: handleCheckboxChange,
        }}
        titleDescription={taskDescription}
        onEditSave={handleEditSave}
        onEditCancel={() => console.log("Edit cancelled")}
        onRowClick={args.onRowClick}
      />
    );
  },
  args: {
    checkbox: {
      checked: false,
      onChange: fn(),
    },
    itemReference: "SK-007",
    titleDescription: "Task with Empty Arrays",
    taskIcon: <TaskIcon />,
    priority: (
      <PriorityIcon
        icon={<MediumPriorityIcon />}
        bgColor="bg-yellow-100"
        ariaLabel="Medium priority task"
      />
    ),
    estimation: (
      <Label
        textColor="text-orange-700"
        backgroundColor="bg-orange-50"
        className="h-[32px] truncate px-3 py-1"
      >
        8h
      </Label>
    ),
    avatars: [], // Empty avatars array
    descriptionMaxLength: 255,
    onRowClick: (id) => alert(`Task item with id: ${id} clicked!`),
    // priority, epic, and status are undefined
  },
};

// Only required props + basic priority
export const OnlyRequiredProps: Story = {
  render: (args) => {
    const [isChecked, setIsChecked] = useState(args.checkbox?.checked || false);
    const [taskDescription, setTaskDescription] = useState(
      args.titleDescription,
    );

    const handleCheckboxChange = (checked: boolean) => {
      setIsChecked(checked);
      console.log(`Checkbox changed to: ${checked}`);
    };

    const handleEditSave = (title: string, newDescription: string) => {
      setTaskDescription(newDescription);
      console.log(`Task ${title} description updated to: ${newDescription}`);
    };

    return (
      <BacklogItem
        {...args}
        checkbox={{
          checked: isChecked,
          onChange: handleCheckboxChange,
        }}
        titleDescription={taskDescription}
        onEditSave={handleEditSave}
        onEditCancel={() => console.log("Edit cancelled")}
        onRowClick={args.onRowClick}
      />
    );
  },
  args: {
    checkbox: {
      checked: false,
      onChange: fn(),
    },
    itemReference: "SK-008",
    titleDescription: "Only Required Props",
    taskIcon: <TaskIcon />,
    priority: (
      <PriorityIcon
        icon={<LowPriorityIcon />}
        bgColor="bg-green-100"
        ariaLabel="Low priority task"
      />
    ),
    estimation: (
      <Label
        textColor="text-indigo-700"
        backgroundColor="bg-indigo-50"
        className="h-[32px] truncate px-3 py-1"
      >
        1 pt
      </Label>
    ),
    descriptionMaxLength: 255,
    onRowClick: (id) => alert(`Task item with id: ${id} clicked!`),
    // epic, status, avatars are undefined
  },
};

// Accessibility Example with comprehensive aria-labels
export const AccessibilityExample: Story = {
  render: (args) => {
    const [isChecked, setIsChecked] = useState(args.checkbox?.checked || false);
    const [taskDescription, setTaskDescription] = useState(
      args.titleDescription,
    );

    const handleCheckboxChange = (checked: boolean) => {
      setIsChecked(checked);
    };

    const handleEditSave = (title: string, newDescription: string) => {
      setTaskDescription(newDescription);
    };

    return (
      <BacklogItem
        {...args}
        checkbox={{
          checked: isChecked,
          onChange: handleCheckboxChange,
        }}
        titleDescription={taskDescription}
        onEditSave={handleEditSave}
        onEditCancel={() => console.log("Edit cancelled")}
        onRowClick={args.onRowClick}
      />
    );
  },
  args: {
    checkbox: {
      checked: false,
      onChange: fn(),
    },
    itemReference: "SK-009",
    titleDescription:
      "Implement comprehensive accessibility features for the user interface",
    taskIcon: <TaskIcon />,
    priority: (
      <PriorityIcon
        icon={<HighPriorityIcon />}
        bgColor="bg-red-100"
        ariaLabel="High priority task - requires immediate attention"
      />
    ),
    label: (
      <Epic
        textColor="text-purple-700"
        backgroundColor="bg-purple-100"
        className="h-[32px] truncate px-3 py-1"
      >
        Accessibility Enhancement
      </Epic>
    ),
    status: <StatusComponent text="In Review" iconColor="bg-orange-400" />,
    estimation: (
      <Label
        textColor="text-emerald-700"
        backgroundColor="bg-emerald-50"
        className="h-[32px] truncate px-3 py-1"
      >
        40h
      </Label>
    ),
    avatars: (
      <AvatarGroup
        avatars={[
          {
            alt: "Accessibility specialist Maria Garcia",
            firstName: "Maria",
            id: "acc1",
            lastName: "Garcia",
            src: storyAvatars[5],
          },
          {
            alt: "UX designer David Kim focusing on inclusive design",
            firstName: "David",
            id: "acc2",
            lastName: "Kay",
            src: storyAvatars[1],
          },
        ]}
        maxVisible={2}
        className="-space-x-6"
      />
    ),
    ariaLabel: {
      component:
        "High priority accessibility enhancement task SK-009. Implement comprehensive accessibility features for the user interface. Currently in review status with 40 hour estimation. Assigned to Maria Garcia and David Kim. Task has purple accessibility enhancement label and can be selected with checkbox.",
      checkButton: "Select or deselect accessibility task SK-009",
      cancelButton: "Cancel editing accessibility task description",
    },
    onRowClick: (id) =>
      alert(`Accessibility task ${id} clicked for detailed view!`),
    descriptionMaxLength: 255,
  },
  parameters: {
    docs: {
      description: {
        story: `
**Accessibility Example**

This story demonstrates comprehensive accessibility features including:

- **Descriptive aria-label.component**: Provides a complete description of the task item including priority, title, status, estimation, and assigned team members
- **Specific checkbox aria-label**: Clear action-oriented label for the selection checkbox  
- **Cancel button aria-label**: Descriptive label for the edit cancel action
- **Enhanced avatar alt text**: Detailed alternative text describing each team member's role
- **Priority aria-label**: Includes urgency context ("requires immediate attention")
- **Screen reader friendly**: All interactive elements have appropriate labels for assistive technology

The aria-label.component provides a comprehensive overview that screen readers can announce, giving users complete context about the task without needing to navigate through individual elements.
        `,
      },
    },
  },
};
