import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import BacklogGroup from "./BacklogGroup";
import {
  EditIcon,
  PlusIcon,
  BugIcon,
  TaskIcon,
  BulbIcon,
  EnterIcon,
  TransparentEnterIcon,
} from "../../../icons";
import HighPriorityIcon from "../../../icons/HighPriorityIcon";
import { Epic, PriorityIcon } from "../../atoms";
import { AvatarGroup } from "../AvatarGroup";
import { fn } from "storybook/internal/test";
import { storyAvatars } from "../../../assets/stories";

// Sample item type options for stories using theme colors
const itemTypeOptions = [
  {
    id: "bug",
    label: (
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-semantic-red-accent)] text-white">
          <BugIcon />
        </span>
        <span className="font-medium">Bug</span>
      </div>
    ),
    value: "Bug",
    icon: (
      <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-semantic-red-accent)] text-white">
        <BugIcon />
      </span>
    ),
  },
  {
    id: "task",
    label: (
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-primary-accent)] text-white">
          <TaskIcon />
        </span>
        <span className="font-medium">Task</span>
      </div>
    ),
    value: "Task",
    icon: (
      <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-primary-accent)] text-white">
        <TaskIcon />
      </span>
    ),
  },
  {
    id: "feature",
    label: (
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-semantic-amber-accent)] text-white">
          <BulbIcon />
        </span>
        <span className="font-medium">Feature</span>
      </div>
    ),
    value: "Feature",
    icon: (
      <span className="flex size-6 items-center justify-center rounded-xl bg-[var(--color-semantic-amber-accent)] text-white">
        <BulbIcon />
      </span>
    ),
  },
];

// Status Component for Stories
const StatusComponent = ({
  text,
  iconColor,
}: {
  text: string;
  iconColor: string;
}) => (
  <div className="flex h-[32px] min-w-0 items-center gap-2 rounded-[20px] bg-gray-100 px-3">
    <span
      className={`inline-block h-2 w-2 rounded-full ${iconColor} flex-shrink-0`}
    />
    <span className="max-w-full min-w-0 truncate text-sm">{text}</span>
  </div>
);

// Sample backlog items for stories
const backlogItems = [
  {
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
    status: <StatusComponent text="In Progress" iconColor="bg-yellow-300" />,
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
          {
            alt: "Jane Smith",
            firstName: "Jane",
            id: "2",
            lastName: "Smith",
            src: storyAvatars[1],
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
        onAvatarClick={() => {}}
        className="-space-x-6"
      />
    ),
    onRowClick: (id) => alert(`Task item with id: ${id} clicked!`),
    descriptionMaxLength: 255,
  },
  {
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
    status: <StatusComponent text="In Progress" iconColor="bg-yellow-300" />,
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
        onAvatarClick={() => {}}
        className="-space-x-6"
      />
    ),
    onRowClick: (id) => alert(`Task item with id: ${id} clicked!`),
    descriptionMaxLength: 255,
  },
  {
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
    status: <StatusComponent text="Done" iconColor="bg-yellow-300" />,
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
        onAvatarClick={() => {}}
        className="-space-x-6"
      />
    ),
    onRowClick: (id) => alert(`Task item with id: ${id} clicked!`),
    descriptionMaxLength: 255,
  },
];

// --- Storybook Meta Configuration ---

const meta: Meta<typeof BacklogGroup> = {
  title: "Components/Molecules/BacklogGroup",
  component: BacklogGroup,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A BacklogGroup component for organizing and displaying backlog items in a structured format.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    checkbox: {
      control: { type: "object" },
      description: "Checkbox properties for group selection.",
    },
    name: {
      control: { type: "text" },
      description: "The name/title of the backlog group.",
    },
    dateRange: {
      control: { type: "object" },
      description: "Button properties for date range button (optional).",
    },
    dateRangeButtonText: {
      control: { type: "text" },
      description: "Text to display in the date range button.",
    },
    rightButton: {
      control: { type: "object" },
      description: "Configuration for the right action button.",
    },
    rightButtonText: {
      control: { type: "text" },
      description: "Text for the right action button.",
    },
    kebabMenu: {
      control: { type: "object" },
      description: "Configuration for the kebab menu.",
    },
    emptyState: {
      control: { type: "object" },
      description: "Configuration for the empty state display.",
    },
    addItemButton: {
      control: { type: "object" },
      description: "Configuration for the add item button.",
    },
    addItemButtonText: {
      control: { type: "text" },
      description: "Text for the add item button.",
    },
    onSave: {
      action: "itemSaved",
      description: "Callback when a new item is saved.",
    },
    itemAddForm: {
      control: { type: "object" },
      description: "Configuration for the item add form.",
    },
    items: {
      control: { type: "object" },
      description: "Array of BacklogItem props to display in the group.",
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// --- Individual Stories ---

export const Default: Story = {
  render: (args) => {
    const [isChecked, setIsChecked] = React.useState(false);

    const handleCheckboxChange = (checked: boolean) => {
      setIsChecked(checked);
    };

    return (
      <BacklogGroup
        {...args}
        checkbox={{
          ...args.checkbox,
          checked: isChecked,
          onChange: handleCheckboxChange,
        }}
      />
    );
  },
  args: {
    checkbox: {
      checked: false,
      onChange: () => {},
      label: "",
    },
    name: "NX Sprint 01",
    dateRange: {
      onClick: () => {
        alert("Add dates clicked");
      },
      size: "sm",
      type: "button",
      variant: "transparent",
      icon: <EditIcon color="#52525b" />,
      iconPosition: "start",
      isBoxShaped: true,
    },
    dateRangeButtonText: "Add Dates",
    rightButton: {
      onClick: () => {
        alert("Button clicked");
      },
      size: "sm",
      type: "button",
      variant: "tertiary",
    },
    rightButtonText: "Start Sprint",
    kebabMenu: {
      anchorButton: {
        "aria-label": "Open menu options",
      },
      id: "default-kebab",
      menuItems: [
        {
          id: "edit",
          label: "Edit Sprint",
          onClick: () => {},
        },
        {
          id: "delete",
          label: "Delete Sprint",
          onClick: () => {},
        },
      ],
      position: "bottom-right",
    },
    emptyState: {
      title: "No Items added",
      description:
        "No Items have been added yet. Once you add Items, they will be displayed here.",
    },
    addItemButton: {
      onClick: () => {
        alert("Button clicked");
      },
      size: "md",
      type: "button",
      variant: "transparent",
      icon: <PlusIcon />,
      iconPosition: "start",
      isBoxShaped: true,
    },
    addItemButtonText: "Add New Item",
    itemAddForm: {
      itemTypeOptions,
      onSave: (title: string, itemType?: string) => {
        alert(
          `Added item:\nTitle: ${title}\nItem Type: ${itemType || "No type selected"}`,
        );
      },
      inputFieldPlaceholder: "Enter item title",
      actionButton: {
        icon: <TransparentEnterIcon />,
        variant: "outlined",
      },
    },
    onSave: (title: string, itemType?: string) => {
      alert(
        `Added item:\nTitle: ${title}\nItem Type: ${itemType || "No type selected"}`,
      );
    },
  },
};

export const WithBacklogItems: Story = {
  render: (args) => {
    const [isChecked, setIsChecked] = React.useState(false);

    const handleCheckboxChange = (checked: boolean) => {
      setIsChecked(checked);
    };

    return (
      <BacklogGroup
        {...args}
        checkbox={{
          ...args.checkbox,
          checked: isChecked,
          onChange: handleCheckboxChange,
        }}
      />
    );
  },
  args: {
    checkbox: {
      checked: false,
      onChange: () => {},
      label: "",
    },
    name: "Backlog",
    rightButton: {
      onClick: () => {
        alert("Create Sprint clicked");
      },
      size: "sm",
      type: "button",
      variant: "primary",
    },
    rightButtonText: "Create Sprint",
    kebabMenu: {
      anchorButton: {
        "aria-label": "Open menu options",
      },
      id: "with-items-kebab",
      menuItems: [
        {
          id: "edit",
          label: "Edit Sprint",
          onClick: () => {},
        },
        {
          id: "delete",
          label: "Delete Sprint",
          onClick: () => {},
        },
      ],
      position: "bottom-right",
    },
    emptyState: {
      title: "No Items added",
      description:
        "No Items have been added yet. Once you add Items, they will be displayed here.",
    },
    addItemButton: {
      onClick: () => {
        alert("Button clicked");
      },
      size: "md",
      type: "button",
      variant: "transparent",
      icon: <PlusIcon />,
      iconPosition: "start",
      isBoxShaped: true,
    },
    addItemButtonText: "Add New Item",
    itemAddForm: {
      itemTypeOptions,
      onSave: (title: string, itemType?: string) => {
        alert(
          `Added item:\nTitle: ${title}\nItem Type: ${itemType || "No type selected"}`,
        );
      },
      inputFieldPlaceholder: "Enter item title",
      actionButton: {
        icon: <TransparentEnterIcon />,
        variant: "outlined",
      },
    },
    onSave: (title: string, itemType?: string) => {
      alert(
        `Added item:\nTitle: ${title}\nItem Type: ${itemType || "No type selected"}`,
      );
    },
    items: backlogItems,
  },
};

export const WithDateRange: Story = {
  render: (args) => {
    const [isChecked, setIsChecked] = React.useState(false);

    const handleCheckboxChange = (checked: boolean) => {
      setIsChecked(checked);
    };

    return (
      <BacklogGroup
        {...args}
        checkbox={{
          ...args.checkbox,
          checked: isChecked,
          onChange: handleCheckboxChange,
        }}
      />
    );
  },
  args: {
    checkbox: {
      checked: false,
      onChange: () => {},
      label: "",
    },
    name: "NX Sprint 01",
    dateRange: {
      onClick: () => {
        alert("Date range clicked");
      },
      size: "sm",
      type: "button",
      variant: "transparent",
      isBoxShaped: true,
    },
    dateRangeButtonText: "12/04 - 22/04",
    rightButton: {
      onClick: () => {
        alert("Start Sprint clicked");
      },
      size: "sm",
      type: "button",
      variant: "tertiary",
    },
    rightButtonText: "Start Sprint",
    kebabMenu: {
      anchorButton: {
        "aria-label": "Open menu options",
      },
      id: "date-range-kebab",
      menuItems: [
        {
          id: "edit",
          label: "Edit Sprint",
          onClick: () => {},
        },
        {
          id: "extend",
          label: "Extend Sprint",
          onClick: () => {},
        },
        {
          id: "delete",
          label: "Delete Sprint",
          onClick: () => {},
        },
      ],
      position: "bottom-right",
    },
    emptyState: {
      title: "No Items added",
      description:
        "No Items have been added yet. Once you add Items, they will be displayed here.",
    },
    addItemButton: {
      onClick: () => {
        alert("Button clicked");
      },
      size: "md",
      type: "button",
      variant: "transparent",
      icon: <PlusIcon />,
      iconPosition: "start",
      isBoxShaped: true,
    },
    addItemButtonText: "Add New Item",
    itemAddForm: {
      itemTypeOptions,
      onSave: (title: string, itemType?: string) => {
        alert(
          `Added item:\nTitle: ${title}\nItem Type: ${itemType || "No type selected"}`,
        );
      },
      inputFieldPlaceholder: "Enter item title",
      actionButton: {
        icon: <TransparentEnterIcon />,
        variant: "outlined",
      },
    },
    onSave: (title: string, itemType?: string) => {
      alert(
        `Added item:\nTitle: ${title}\nItem Type: ${itemType || "No type selected"}`,
      );
    },
    items: backlogItems,
  },
};
