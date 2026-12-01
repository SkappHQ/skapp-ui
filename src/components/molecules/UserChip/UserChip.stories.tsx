import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import UserChip from "./UserChip";
import { storyAvatars } from "../../../assets/stories";

const meta: Meta<typeof UserChip> = {
  title: "Components/Molecules/UserChip",
  component: UserChip,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `A reusable chip component that displays a user avatar along with primary and optional secondary text.`,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    avatarProps: {
      description: "Props passed to the Avatar component",
      control: false,
    },
    primaryText: {
      description: "Main label text (e.g., first and last name)",
      control: "text",
    },
    secondaryText: {
      description: "Optional secondary label text (e.g., timestamp, role)",
      control: "text",
    },
    primaryTextClassName: {
      description: "Custom class names for primary text",
      control: "text",
    },
    secondaryTextClassName: {
      description: "Custom class names for secondary text",
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    avatarProps: {
      id: "user-1",
      src: storyAvatars[0],
      alt: "John Doe",
      firstName: "John",
      lastName: "Doe",
      size: "sm",
    },
    primaryText: "John Doe",
    secondaryText: "5 minutes ago",
  },
};

export const WithCustomStyles: Story = {
  args: {
    avatarProps: {
      id: "user-2",
      src: storyAvatars[1],
      alt: "Jane Smith",
      firstName: "Jane",
      lastName: "Smith",
      size: "sm",
    },
    primaryText: "Jane Smith",
    secondaryText: "Online",
    primaryTextClassName: "font-bold text-blue-600",
    secondaryTextClassName: "text-xs",
  },
};

export const WithInitialsOnly: Story = {
  args: {
    avatarProps: {
      id: "user-3",
      alt: "Michael Johnson",
      firstName: "Michael",
      lastName: "Johnson",
      size: "sm",
    },
    primaryText: "Michael Johnson",
    secondaryText: "2 hours ago",
  },
};

export const WithPlaceholderAvatar: Story = {
  args: {
    avatarProps: {
      id: "user-deleted",
      size: "sm",
      isPlaceholder: true,
    },
    primaryText: "Deleted User",
    secondaryText: "3 days ago",
  },
  parameters: {
    docs: {
      description: {
        story:
          "UserChip for a deleted user. The placeholder avatar is shown via isPlaceholder and the name reflects the deleted user state.",
      },
    },
  },
};
