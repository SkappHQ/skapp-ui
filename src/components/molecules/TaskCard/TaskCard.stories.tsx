import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import LowPriorityIcon from "../../../icons/LowPriorityIcon";
import MediumPriorityIcon from "../../../icons/MediumPriorityIcon";
import HighPriorityIcon from "../../../icons/HighPriorityIcon";
import TaskCard from "./TaskCard";
import type { TaskCardProps, Task, PriorityConfig } from "./TaskCard";
import { BugIcon } from "../../../icons";
import { storyAvatars, storyPhotos } from "../../../assets/stories";

const meta: Meta<TaskCardProps> = {
  title: "Components/Molecules/TaskCard",
  component: TaskCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "TaskCard is a versatile component for displaying task information including description, priority, assignees, tags, and story points. It supports both interactive and non-interactive modes with full accessibility features.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    task: {
      description: "The task object containing all task information",
      control: { type: "object" },
    },
    isInteractive: {
      control: { type: "boolean" },
      description:
        "Whether the card is clickable and supports keyboard navigation",
      defaultValue: true,
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes to apply to the card",
    },
    priorityConfig: {
      description: "Configuration object for priority icons and colors",
      control: { type: "object" },
    },
    ariaLabel: {
      control: { type: "text" },
      description: "Accessibility label for the entire task card",
    },
    assigneesAriaLabel: {
      control: { type: "text" },
      description: "Accessibility label for the assignees section",
    },
    onClick: {
      description: "Callback function called when the task is clicked",
      action: "clicked",
    },
  },
};

export default meta;
type Story = StoryObj<TaskCardProps>;

const defaultPriorityConfig: PriorityConfig[] = [
  {
    id: 1,
    name: "High",
    color: "bg-[var(--color-semantic-red-background)]",
    icon: <HighPriorityIcon />,
    level: 1,
  },
  {
    id: 2,
    name: "Medium",
    color: "bg-[var(--color-semantic-amber-background)]",
    icon: <MediumPriorityIcon />,
    level: 2,
  },
  {
    id: 3,
    name: "Low",
    color: "bg-[var(--color-semantic-green-background)]",
    icon: <LowPriorityIcon />,
    level: 3,
  },
];
const getPriorityConfig = (priority: string): PriorityConfig => {
  const match = defaultPriorityConfig.find(
    (p) => p.name.toLowerCase() === priority.toLowerCase(),
  );
  return (
    match || {
      id: 2,
      name: "Medium",
      color: "bg-[var(--color-semantic-amber-background)]",
      icon: <MediumPriorityIcon />,
      level: 2,
    }
  );
};
const sampleTask: Task = {
  projectKey: "SKP",
  id: "123",
  description:
    "Implement OAuth2 authentication with Google and GitHub providers including proper error handling and user session management",
  priority: "high",
  assignees: [
    {
      id: "1",
      firstName: "John",
      lastName: "Doe",
      src: storyAvatars[7],
    },
    {
      id: "2",
      firstName: "Jane",
      lastName: "Smith",
      src: storyAvatars[7],
    },
    {
      id: "3",
      firstName: "Bob",
      lastName: "Johnson",
      src: storyAvatars[7],
    },
  ],
  labels: [
    {
      children: "Authentication",
      backgroundColor: "bg-[var(--color-label-bg-purple)]",
      textColor: "text-[var(--color-label-text-purple)]",
    },
    {
      children: "Security",
      backgroundColor: "bg-[var(--color-label-bg-peach)]",
      textColor: "text-[var(--color-label-text-peach)]",
    },
  ],
  points: "8 story points",
  itemIcon: (
    <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-semantic-red-accent)] text-white">
      <BugIcon />
    </span>
  ),
};

export const Default: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: sampleTask,
    isInteractive: true,
    priorityConfig: getPriorityConfig("high"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, High priority, Assigned to John Doe, Jane Smith, Bob Johnson, Tags: Authentication, Security, 8 story points",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default TaskCard with all features enabled - priority, assignees, tags, and story points.",
      },
    },
  },
};

export const MediumPriority: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("medium"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, Medium priority, Assigned to John Doe, Jane Smith, Bob Johnson, Tags: Authentication, Security, 8 story points",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story: "TaskCard with medium priority styling and icon.",
      },
    },
  },
};

export const LowPriority: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("low"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, Low priority, Assigned to John Doe, Jane Smith, Bob Johnson, Tags: Authentication, Security, 8 story points",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story: "TaskCard with low priority styling and icon.",
      },
    },
  },
};

export const WithoutPoints: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      points: undefined,
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("high"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, High priority, Assigned to John Doe, Jane Smith, Bob Johnson, Tags: Authentication, Security",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard without story points - useful for tasks that haven't been estimated yet.",
      },
    },
  },
};

export const WithoutTags: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      labels: undefined,
      points: undefined,
      assignees: [],
      description: "Implement OAuth2 authentication with Google",
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("high"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, High priority, Assigned to John Doe, Jane Smith, Bob Johnson, 8 story points",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard without tags - clean layout when categorization isn't needed.",
      },
    },
  },
};

export const ManyTags: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      labels: [
        {
          children: "Frontend",
          backgroundColor: "bg-[var(--color-label-bg-aqua)]",
          textColor: "text-[var(--color-label-text-aqua)]",
        },
        {
          children: "Backend",
          backgroundColor: "bg-[var(--color-label-bg-mint)]",
          textColor: "text-[var(--color-label-text-mint)]",
        },
        {
          children: "Urgent",
          backgroundColor: "bg-[var(--color-label-bg-peach)]",
          textColor: "text-[var(--color-label-text-peach)]",
        },
        {
          children: "Needs Review",
          backgroundColor: "bg-[var(--color-label-bg-lemon)]",
          textColor: "text-[var(--color-label-text-lemon)]",
        },
        {
          children: "Testing",
          backgroundColor: "bg-[var(--color-label-bg-purple)]",
          textColor: "text-[var(--color-label-text-purple)]",
        },
      ],
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("high"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, High priority, Assigned to John Doe, Jane Smith, Bob Johnson, Tags: Frontend, Backend, Urgent, Needs Review, Testing, 8 story points",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with multiple tags showing how they wrap and display in a compact layout.",
      },
    },
  },
};

export const NoAssignees: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      assignees: [],
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("high"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, High priority, Unassigned, Tags: Authentication, Security, 8 story points",
    assigneesAriaLabel: "No assignees",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with no assignees - useful for backlog items that haven't been assigned yet.",
      },
    },
  },
};

export const ManyAssignees: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      assignees: [
        {
          id: "1",
          firstName: "John",
          lastName: "Doe",
          src: storyAvatars[7],
          alt: "John Doe avatar",
        },
        {
          id: "2",
          firstName: "Jane",
          lastName: "Smith",
          src: storyAvatars[7],
          alt: "Jane Smith avatar",
        },
        {
          id: "3",
          firstName: "Bob",
          lastName: "Johnson",
          src: storyAvatars[7],
          alt: "Bob Johnson avatar",
        },
        {
          id: "4",
          firstName: "Alice",
          lastName: "Wilson",
          src: storyAvatars[7],
          alt: "Alice Wilson avatar",
        },
        {
          id: "5",
          firstName: "Charlie",
          lastName: "Brown",
          src: storyAvatars[7],
          alt: "Charlie Brown avatar",
        },
      ],
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("high"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, High priority, Assigned to John Doe, Jane Smith, Bob Johnson, Alice Wilson, Charlie Brown, Tags: Authentication, Security, 8 story points",
    assigneesAriaLabel:
      "Assigned to John Doe, Jane Smith, Bob Johnson, Alice Wilson, Charlie Brown",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with many assignees showing how the AvatarGroup component handles overflow with a +N indicator.",
      },
    },
  },
};

export const LargeImagePreview: Story = {
  args: {
    task: {
      ...sampleTask,
      description: "Design new login screen with brand guidelines",
      imagePreview: {
        src: storyPhotos[5],
        alt: "Wide dashboard design mockup",
      },
      labels: [
        {
          children: "UI Design",
          backgroundColor: "bg-[var(--color-label-bg-mint)]",
          textColor: "text-[var(--color-label-text-mint)]",
        },
        {
          children: "Branding",
          backgroundColor: "bg-[var(--color-label-bg-lemon)]",
          textColor: "text-[var(--color-label-text-lemon)]",
        },
      ],
      points: "8 story points",
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("high"),
    ariaLabel:
      "Task SKP-123: Design new login screen with brand guidelines, High priority, Assigned to John Doe, Jane Smith, Bob Johnson, Tags: UI Design, Branding, 8 story points, with login screen design mockup preview",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with a larger image preview demonstrating how the component handles bigger images while maintaining the 200px max height constraint. The card is wrapped in a container to visualize width and padding.",
      },
    },
  },
};

export const NarrowTallImage: Story = {
  args: {
    task: {
      ...sampleTask,
      description: "Create mobile app banner design for vertical displays",
      imagePreview: {
        src: storyPhotos[0],
        alt: "Tall narrow mobile banner design",
      },
      labels: [
        {
          children: "Mobile Design",
          backgroundColor: "bg-[var(--color-label-bg-aqua)]",
          textColor: "text-[var(--color-label-text-aqua)]",
        },
        {
          children: "Banner",
          backgroundColor: "bg-[var(--color-label-bg-purple)]",
          textColor: "text-[var(--color-label-text-purple)]",
        },
      ],
      points: "5 story points ",
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("medium"),
    ariaLabel:
      "Task SKP-123: Create mobile app banner design for vertical displays, Medium priority, Assigned to John Doe, Jane Smith, Bob Johnson, Tags: Mobile Design, Banner, 5 story points, with tall narrow mobile banner design preview",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with a narrow but tall image demonstrating how the component handles images with limited width but significant height. The secondary background color fills the empty space around the image.",
      },
    },
  },
};

export const WithSingleRelease: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      releases: ["Sprint 2024.1"],
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("medium"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, Medium priority, Assigned to John Doe, Jane Smith, Bob Johnson, Release: Sprint 2024.1",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
    moreReleaseAriaLabel: "more releases",
    moreReleaseLabel: "more releases",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with a single release showing how releases are displayed as gray chips.",
      },
    },
  },
};

export const WithTwoReleases: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      releases: ["Sprint 2024.1", "Hotfix 2024.1.1"],
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("medium"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, Medium priority, Assigned to John Doe, Jane Smith, Bob Johnson, Releases: Sprint 2024.1, Hotfix 2024.1.1",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
    moreReleaseAriaLabel: "more releases",
    moreReleaseLabel: "more releases",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with two releases showing the maximum number of release chips displayed.",
      },
    },
  },
};

export const WithManyReleases: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      releases: [
        "Sprint 2024.1",
        "Hotfix 2024.1.1",
        "Sprint 2024.2",
        "Hotfix 2024.2.1",
        "Sprint 2024.3",
      ],
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("high"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, High priority, Assigned to John Doe, Jane Smith, Bob Johnson, Releases: Sprint 2024.1, Hotfix 2024.1.1, and 3 more releases",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
    moreReleaseAriaLabel: "more releases",
    moreReleaseLabel: "more releases",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with multiple releases showing how only 2 releases are displayed as chips and remaining count is shown as +N. Hover over the +N chip to see all remaining releases in the tooltip.",
      },
    },
  },
};

export const WithReleasesAndLabels: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      releases: ["Sprint 2024.1", "Hotfix 2024.1.1", "Sprint 2024.2"],
      labels: [
        {
          children: "Authentication",
          backgroundColor: "bg-[var(--color-label-bg-purple)]",
          textColor: "text-[var(--color-label-text-purple)]",
        },
        {
          children: "Security",
          backgroundColor: "bg-[var(--color-label-bg-peach)]",
          textColor: "text-[var(--color-label-text-peach)]",
        },
      ],
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("medium"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, Medium priority, Assigned to John Doe, Jane Smith, Bob Johnson, Releases: Sprint 2024.1, Hotfix 2024.1.1, and 1 more release, Tags: Authentication, Security",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
    moreReleaseAriaLabel: "more releases",
    moreReleaseLabel: "more releases",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard showing how releases and labels work together - releases are shown first followed by regular labels.",
      },
    },
  },
};

export const FinalStatusItem: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: sampleTask,
    isInteractive: true,
    priorityConfig: getPriorityConfig("high"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, High priority, Assigned to John Doe, Jane Smith, Bob Johnson, Tags: Authentication, Security, 8 story points",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
    isStrikethroughId: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard marked as a final status item, displaying the task ID with a strikethrough to indicate completion or finality.",
      },
    },
  },
};

export const WithLongReleaseNames: Story = {
  name: "With Long Release Names",
  render: (args) => (
    <div style={{ maxWidth: "400px", padding: "16px" }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      projectKey: "SKP",
      id: "456",
      description:
        "Improve database query performance by implementing indexing and query optimization strategies.",
      priority: "medium",
      assignees: [
        {
          id: "1",
          firstName: "John",
          lastName: "Doe",
          src: storyAvatars[7],
        },
        {
          id: "2",
          firstName: "Jane",
          lastName: "Smith",
          src: storyAvatars[7],
        },
      ],
      labels: [
        {
          children: "Performance",
          backgroundColor: "bg-[var(--color-label-bg-aqua)]",
          textColor: "text-[var(--color-label-text-aqua)]",
        },
        {
          children: "Database",
          backgroundColor: "bg-[var(--color-label-bg-mint)]",
          textColor: "text-[var(--color-label-text-mint)]",
        },
      ],
      releases: [
        "Spring 2024 Major Release - Performance Enhancement Package v2.5.1",
        "Q3 Enterprise Edition Advanced Features and Security Updates Bundle",
        "Hotfix 2024.1.3",
        "Annual Release 2024",
        "Critical Security Patch",
      ],
      points: "5 story points",
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("medium"),
    ariaLabel:
      "Task SKP-456: Improve database query performance by implementing indexing and query optimization strategies, Medium priority, Assigned to John Doe, Jane Smith, Tags: Performance, Database, 5 story points",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith",
    moreReleaseAriaLabel: "more releases",
    moreReleaseLabel: "more releases",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with very long release names to demonstrate truncation behavior. Shows 2 long release names and displays a +3 count for additional releases.",
      },
    },
  },
};

export const WithSubTasks: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      subTaskCount: 5,
      subTaskTooltip: "3 out of 5 subtasks completed",
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("medium"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, Medium priority, Assigned to John Doe, Jane Smith, Bob Johnson, Tags: Authentication, Security, 8 story points, 5 subtasks",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with subtasks displayed. Shows the subtask count indicator with an adjacent icon when the task has subtasks.",
      },
    },
  },
};

export const WithManySubTasks: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      subTaskCount: 15,
      subTaskTooltip: "10 out of 15 subtasks completed",
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("low"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, Low priority, Assigned to John Doe, Jane Smith, Bob Johnson, Tags: Authentication, Security, 8 story points, 15 subtasks",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with many subtasks (15) to demonstrate how the component handles larger numbers in the subtask count indicator.",
      },
    },
  },
};

export const WithDeletedAssignee: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      assignees: [
        {
          id: "1",
          firstName: "John",
          lastName: "Doe",
          src: storyAvatars[7],
        },
        {
          id: "2",
          isPlaceholder: true,
        },
        {
          id: "3",
          firstName: "Bob",
          lastName: "Johnson",
          src: storyAvatars[7],
        },
      ],
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("medium"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication, Medium priority, one assignee has been deleted",
    assigneesAriaLabel: "Assigned to John Doe, Deleted User, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard where one assignee has been deleted — their slot shows the placeholder avatar instead of a broken or blank image.",
      },
    },
  },
};

export const WithSubTasksNoPoints: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <TaskCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      subTaskCount: 3,
      subTaskTooltip: "2 out of 3 subtasks completed",
      points: undefined,
    },
    isInteractive: true,
    priorityConfig: getPriorityConfig("high"),
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, High priority, Assigned to John Doe, Jane Smith, Bob Johnson, Tags: Authentication, Security, 3 subtasks",
    assigneesAriaLabel: "Assigned to John Doe, Jane Smith, Bob Johnson",
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard with subtasks but without story points to show how the subtask count displays when points are not available.",
      },
    },
  },
};
