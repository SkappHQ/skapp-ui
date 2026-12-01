import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import LowPriorityIcon from "../../../icons/LowPriorityIcon";
import MediumPriorityIcon from "../../../icons/MediumPriorityIcon";
import HighPriorityIcon from "../../../icons/HighPriorityIcon";
import BugIcon from "../../../icons/BugIcon";
import BulbIcon from "../../../icons/BulbIcon";
import SwimLaneTaskList from "./SwimLaneTaskList";
import type { SwimLaneTaskListProps } from "./SwimLaneTaskList";
import type { PriorityConfig, Task } from "../TaskCard";
import { storyAvatars } from "../../../assets/stories";

const priorityConfig: Record<string, PriorityConfig> = {
  high: {
    id: 1,
    name: "High",
    color: "var(--color-semantic-red)",
    icon: <HighPriorityIcon />,
    level: 1,
  },
  medium: {
    id: 2,
    name: "Medium",
    color: "var(--color-semantic-yellow)",
    icon: <MediumPriorityIcon />,
    level: 2,
  },
  low: {
    id: 3,
    name: "Low",
    color: "var(--color-semantic-green)",
    icon: <LowPriorityIcon />,
    level: 3,
  },
};

const colorClasses = {
  blue: "bg-[var(--color-status-sky)]",
  orange: "bg-[var(--color-status-sunshine)]",
  green: "bg-[var(--color-status-slate)]",
  red: "bg-[var(--color-status-rosewood)]",
  purple: "bg-[var(--color-status-gold)]",
  yellow: "bg-[var(--color-status-apricot)]",
};

const meta: Meta<SwimLaneTaskListProps> = {
  title: "Components/Molecules/SwimLaneTaskList",
  component: SwimLaneTaskList,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "SwimLaneTaskList is a comprehensive kanban-style task list component with an integrated add button. Features include scrollable task lists, drag-and-drop support, keyboard navigation, and an inline add button positioned at the end of the task list for better user experience.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    maxHeight: {
      control: { type: "text" },
    },
    addItemText: {
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<SwimLaneTaskListProps>;

const sampleTasks: Task[] = [
  {
    id: "SKP #1",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et",
    priority: "high",
    assignees: [
      {
        id: "1",
        src: storyAvatars[6],
        firstName: "Arjun",
        lastName: "Patel",
      },
      {
        id: "2",
        src: storyAvatars[6],
        firstName: "Andrew",
        lastName: "Smith",
      },
      {
        id: "3",
        src: storyAvatars[6],
        firstName: "Lily",
        lastName: "Johnson",
      },
      {
        id: "4",
        src: storyAvatars[6],
        firstName: "Nawoda",
        lastName: "Fernando",
      },
      {
        id: "5",
        src: storyAvatars[6],
        firstName: "Charlotte",
        lastName: "Wilson",
      },
    ],
    labels: [
      {
        id: "auth",
        children: "Authentication oauth",
        backgroundColor: "bg-[var(--color-label-bg-purple)]",
        textColor: "text-[var(--color-label-text-purple)]",
      },
    ],
    points: "5 pts",
    itemIcon: <BugIcon />,
  },
  {
    id: "SKP #2",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et",
    priority: "low",
    assignees: [
      {
        id: "1",
        src: storyAvatars[6],
        firstName: "Arjun",
        lastName: "Patel",
      },
      {
        id: "2",
        src: storyAvatars[6],
        firstName: "Andrew",
        lastName: "Smith",
      },
      {
        id: "3",
        src: storyAvatars[6],
        firstName: "Lily",
        lastName: "Johnson",
      },
      {
        id: "4",
        src: storyAvatars[6],
        firstName: "Nawoda",
        lastName: "Fernando",
      },
      {
        id: "5",
        src: storyAvatars[6],
        firstName: "Charlotte",
        lastName: "Wilson",
      },
    ],
    labels: [
      {
        id: "auth",
        children: "Auth",
        backgroundColor: "bg-[var(--color-label-bg-purple)]",
        textColor: "text-[var(--color-label-text-purple)]",
      },
    ],
    points: "5 pts",
    itemIcon: <BugIcon />,
  },
  {
    id: "SKP #3",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna.",
    priority: "medium",
    assignees: [
      {
        id: "1",
        src: storyAvatars[6],
        firstName: "Arjun",
        lastName: "Patel",
      },
      {
        id: "2",
        src: storyAvatars[6],
        firstName: "Andrew",
        lastName: "Smith",
      },
      {
        id: "3",
        src: storyAvatars[6],
        firstName: "Lily",
        lastName: "Johnson",
      },
      {
        id: "4",
        src: storyAvatars[6],
        firstName: "Nawoda",
        lastName: "Fernando",
      },
      {
        id: "5",
        src: storyAvatars[6],
        firstName: "Charlotte",
        lastName: "Wilson",
      },
      {
        id: "6",
        src: storyAvatars[6],
        firstName: "Joshua",
        lastName: "Davis",
      },
      {
        id: "7",
        src: storyAvatars[6],
        firstName: "Samuel",
        lastName: "Miller",
      },
      {
        id: "8",
        src: storyAvatars[6],
        firstName: "Gaveen",
        lastName: "Silva",
      },
    ],
    itemIcon: <BugIcon />,
  },
  {
    id: "SKP #4",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna.",
    priority: "low",
    assignees: [
      {
        id: "1",
        src: storyAvatars[6],
        firstName: "Arjun",
        lastName: "Patel",
      },
      {
        id: "2",
        src: storyAvatars[6],
        firstName: "Andrew",
        lastName: "Smith",
      },
      {
        id: "3",
        src: storyAvatars[6],
        firstName: "Lily",
        lastName: "Johnson",
      },
      {
        id: "8",
        src: storyAvatars[6],
        firstName: "Gaveen",
        lastName: "Silva",
      },
    ],
    itemIcon: <BugIcon />,
  },
  {
    id: "SKP #5",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et",
    priority: "low",
    assignees: [
      {
        id: "1",
        src: storyAvatars[6],
        firstName: "Arjun",
        lastName: "Patel",
      },
      {
        id: "2",
        src: storyAvatars[6],
        firstName: "Andrew",
        lastName: "Smith",
      },
      {
        id: "3",
        src: storyAvatars[6],
        firstName: "Lily",
        lastName: "Johnson",
      },
      {
        id: "4",
        src: storyAvatars[6],
        firstName: "Nawoda",
        lastName: "Fernando",
      },
      {
        id: "5",
        src: storyAvatars[6],
        firstName: "Charlotte",
        lastName: "Wilson",
      },
    ],
    itemIcon: <BugIcon />,
  },
];

export const Default: Story = {
  args: {
    title: "Backlog",
    color: "blue",
    colorClasses,
    tasks: sampleTasks,
    maxHeight: "499px",
    priorityConfig,
    accessibilityLabels: {
      taskCount: "3 tasks in Backlog column",
      taskList: "Tasks in Backlog column",
      addButton: "Add new task to Backlog column",
      labelledBy: "swimlane-title-backlog",
    },
    onAddTask: () => {
      alert("Add task button clicked!");
    },
  },
};

export const InProgress: Story = {
  args: {
    title: "In Progress",
    color: "orange",
    colorClasses,
    tasks: sampleTasks.slice(0, 3),
    maxHeight: "499px",
    priorityConfig,
    accessibilityLabels: {
      taskCount: "3 tasks in In Progress column",
      taskList: "Tasks in In Progress column",
      addButton: "Add new task to In Progress column",
      labelledBy: "swimlane-title-in-progress",
    },
    onAddTask: () => {
      alert("Add task to In Progress clicked!");
    },
  },
};

export const Done: Story = {
  args: {
    title: "Done",
    color: "green",
    colorClasses,
    tasks: sampleTasks.slice(0, 2),
    maxHeight: "499px",
    priorityConfig,
    accessibilityLabels: {
      taskCount: "2 tasks in Done column",
      taskList: "Tasks in Done column",
      addButton: "Add new task to Done column",
      labelledBy: "swimlane-title-done",
    },
    onAddTask: () => {
      alert("Add task to Done clicked!");
    },
  },
};

export const WithCallbacks: Story = {
  args: {
    title: "Backlog",
    color: "blue",
    colorClasses,
    tasks: sampleTasks,
    maxHeight: "499px",
    priorityConfig,
    accessibilityLabels: {
      taskList: "Tasks in Backlog column",
      addButton: "Add new task to Backlog column",
    },
    onAddTask: () => {
      alert("Add task clicked from WithCallbacks story!");
    },
    onTaskClick: (task) => {
      alert(`Task clicked: ${task.id} - ${task.description}`);
    },
  },
};

export const NotScrollable: Story = {
  args: {
    title: "Testing",
    color: "purple",
    colorClasses,
    tasks: sampleTasks.slice(0, 3),
    addItemText: "Add new task",
    priorityConfig,
    accessibilityLabels: {
      taskList: "Tasks in Testing column",
      addButton: "Add new task to Testing column",
    },
    onAddTask: () => {
      alert("Add new task clicked!");
    },
  },
};

export const EmptyState: Story = {
  args: {
    title: "To Do",
    color: "blue",
    colorClasses,
    tasks: [],
    maxHeight: "499px",
    addItemText: "Add first task",
    priorityConfig,
    accessibilityLabels: {
      taskList: "Tasks in To Do column",
      addButton: "Add new task to To Do column",
    },
    onAddTask: () => {
      alert("Add first task clicked!");
    },
  },
};

export const KeyboardNavigation: Story = {
  args: {
    title: "Keyboard Demo",
    color: "blue",
    colorClasses,
    tasks: sampleTasks.slice(0, 4),
    maxHeight: "499px",
    priorityConfig,
    accessibilityLabels: {
      taskCount: "4 tasks in Keyboard Demo list",
      taskList: "Tasks in Keyboard Demo list",
      addButton: "Add new task to Keyboard Demo list",
      labelledBy: "swimlane-title-keyboard-demo",
    },
    onAddTask: () => {
      alert("Add task clicked!");
    },
    onTaskClick: (task) => {
      alert(`Task focused and activated: ${task.id} - ${task.description}`);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "TaskCard-by-TaskCard Navigation: 1) Tab to focus the entire task list (shows focus ring) 2) Tab to focus title 3) Tab to focus count 4) Tab or Enter to focus first TaskCard 5) Use Arrow Up/Down keys to navigate between TaskCards one by one 6) Use Enter or Space to activate a TaskCard 7) Use Home/End to jump to first/last TaskCard 8) Tab continues to inline Add Button positioned at the end of task list. Each TaskCard is individually focusable and shows visual focus indicators.",
      },
    },
  },
};

export const ExtensiveLabels: Story = {
  args: {
    title: "Development Sprint",
    color: "purple",
    colorClasses,
    tasks: [
      {
        id: "SKP-789",
        description:
          "Implement comprehensive user authentication system with OAuth2, social login, and multi-factor authentication",
        priority: "high",
        assignees: [
          {
            id: "1",
            src: storyAvatars[6],
            firstName: "Sarah",
            lastName: "Chen",
          },
          {
            id: "2",
            src: storyAvatars[6],
            firstName: "Marcus",
            lastName: "Rodriguez",
          },
          {
            id: "3",
            src: storyAvatars[6],
            firstName: "Priya",
            lastName: "Sharma",
          },
        ],
        labels: [
          {
            id: "frontend",
            children: "Frontend",
            backgroundColor: "bg-[var(--color-label-bg-aqua)]",
            textColor: "text-[var(--color-label-text-aqua)]",
          },
          {
            id: "backend",
            children: "Backend",
            backgroundColor: "bg-[var(--color-label-bg-mint)]",
            textColor: "text-[var(--color-label-text-mint)]",
          },
          {
            id: "security",
            children: "Security",
            backgroundColor: "bg-[var(--color-label-bg-peach)]",
            textColor: "text-[var(--color-label-text-peach)]",
          },
          {
            id: "oauth",
            children: "OAuth2",
            backgroundColor: "bg-[var(--color-label-bg-purple)]",
            textColor: "text-[var(--color-label-text-purple)]",
          },
          {
            id: "testing",
            children: "Testing",
            backgroundColor: "bg-[var(--color-label-bg-lemon)]",
            textColor: "text-[var(--color-label-text-lemon)]",
          },
          {
            id: "mobile",
            children: "Mobile",
            backgroundColor: "bg-[var(--color-label-bg-slate)]",
            textColor: "text-[var(--color-label-text-slate)]",
          },
        ],
        points: "21 story points",
        itemIcon: <BulbIcon />,
      },
      {
        id: "SKP-790",
        description:
          "Build real-time notification system with WebSocket connections, push notifications, and email alerts",
        priority: "medium",
        assignees: [
          {
            id: "4",
            src: storyAvatars[6],
            firstName: "Alex",
            lastName: "Thompson",
          },
          {
            id: "5",
            src: storyAvatars[6],
            firstName: "Emma",
            lastName: "Davis",
          },
        ],
        labels: [
          {
            id: "realtime",
            children: "Real-time",
            backgroundColor: "bg-[var(--color-label-bg-peach)]",
            textColor: "text-[var(--color-label-text-peach)]",
          },
          {
            id: "push",
            children: "Push Notifications",
            backgroundColor: "bg-[var(--color-label-bg-mint)]",
            textColor: "text-[var(--color-label-text-mint)]",
          },
          {
            id: "infrastructure",
            children: "Infrastructure",
            backgroundColor: "bg-[var(--color-label-bg-aqua)]",
            textColor: "text-[var(--color-label-text-aqua)]",
          },
          {
            id: "scalability",
            children: "Scalable",
            backgroundColor: "bg-[var(--color-label-bg-peach)]",
            textColor: "text-[var(--color-label-text-peach)]",
          },
        ],
        points: "13 story points",
        itemIcon: <BugIcon />,
      },
      {
        id: "SKP-791",
        description:
          "Create advanced analytics dashboard with data visualization, custom reports, and export functionality",
        priority: "low",
        assignees: [
          {
            id: "6",
            src: storyAvatars[6],
            firstName: "Jordan",
            lastName: "Kim",
          },
          {
            id: "7",
            src: storyAvatars[6],
            firstName: "Taylor",
            lastName: "Brown",
          },
          {
            id: "8",
            src: storyAvatars[6],
            firstName: "Casey",
            lastName: "Wilson",
          },
          {
            id: "9",
            src: storyAvatars[6],
            firstName: "Riley",
            lastName: "Johnson",
          },
        ],
        labels: [
          {
            id: "analytics",
            children: "Analytics",
            backgroundColor: "bg-[var(--color-label-bg-purple)]",
            textColor: "text-[var(--color-label-text-purple)]",
          },
          {
            id: "dashboard",
            children: "Dashboard",
            backgroundColor: "bg-[var(--color-label-bg-lemon)]",
            textColor: "text-[var(--color-label-text-lemon)]",
          },
          {
            id: "visualization",
            children: "Data Viz",
            backgroundColor: "bg-[var(--color-label-bg-slate)]",
            textColor: "text-[var(--color-label-text-slate)]",
          },
          {
            id: "responsive",
            children: "Responsive",
            backgroundColor: "bg-[var(--color-label-bg-mint)]",
            textColor: "text-[var(--color-label-text-mint)]",
          },
        ],
        points: "8 story points",
        itemIcon: <BulbIcon />,
      },
    ],
    maxHeight: "600px",
    addItemText: "Add complex task",
    priorityConfig,
    accessibilityLabels: {
      taskCount: "3 complex tasks in Development Sprint",
      taskList: "Tasks with extensive labels in Development Sprint column",
      addButton: "Add new complex task to Development Sprint column",
      labelledBy: "swimlane-title-development-sprint",
    },
    onAddTask: () => {
      alert("Add complex task clicked!");
    },
    onTaskClick: (task) => {
      alert(`Complex task clicked: ${task.id} - ${task.description}`);
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "SwimLaneTaskList showcasing tasks with extensive labels and tags. This demonstrates how the component handles complex tasks with multiple technical domains, various priority levels, and numerous categorization labels while maintaining good layout and readability.",
      },
    },
  },
};
