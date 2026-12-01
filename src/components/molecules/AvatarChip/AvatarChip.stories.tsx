import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "storybook/test";
import { AvatarChip } from "./index";
import { CheckIconFill, CloseIcon } from "../../../icons";
import { storyAvatars } from "../../../assets/stories";

const sampleImages = {
  user1: storyAvatars[0],
  user2: storyAvatars[1],
  user3: storyAvatars[2],
  user4: storyAvatars[3],
  user5: storyAvatars[4],
};

const meta = {
  title: "Components/Molecules/AvatarChip",
  component: AvatarChip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "The text label displayed next to the avatar.",
    },
    userStatus: {
      control: { type: "text" },
      description:
        "Optional user status string appended to the label (e.g. '(Removed)', 'Deleted User').",
    },
    avatarProps: {
      control: { type: "object" },
      description: "Props to pass to the internal Avatar component.",
    },
    backgroundColor: {
      control: { type: "text" },
      description: "CSS class for background color.",
    },
    textColor: {
      control: { type: "text" },
      description: "CSS class for text color.",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes for the outer container.",
    },
    showAvatar: {
      control: { type: "boolean" },
      description: "Whether to display the avatar.",
    },
    showActionButton: {
      control: { type: "boolean" },
      description: "Whether to display an action button.",
    },
    actionIcon: {
      control: false,
      description: "Custom React node to display as the action button icon.",
    },
    actionButtonAriaLabel: {
      control: { type: "text" },
      description: "Accessibility label for the action button.",
    },
    statusIcon: {
      control: false,
      description:
        "Non-interactive icon shown after the label, such as an approval state.",
    },
    statusIconAriaLabel: {
      control: { type: "text" },
      description: "Accessible text for the status icon.",
    },
    onActionClick: {
      action: "action-clicked",
      description: "Click handler for the action button.",
    },
    tabIndex: {
      control: { type: "number" },
      description:
        "Tab order of the chip container; pass -1 to remove it from the tab sequence.",
    },
  },
  // Provide a default mock function for the onActionClick prop.
  args: {
    onActionClick: fn(),
  },
} satisfies Meta<typeof AvatarChip>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default story with image
export const Default: Story = {
  args: {
    label: "Jane Doe",
    avatarProps: {
      id: "avatar-jane-doe",
      src: sampleImages.user1,
      alt: "Jane Doe",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Check if the label and avatar image are visible.
    await expect(canvas.getByText("Jane Doe")).toBeInTheDocument();
    await expect(
      canvas.getByRole("img", { name: "Jane Doe" }),
    ).toBeInTheDocument();
    // Check that the action button is not present.
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

// With initials
export const WithInitials: Story = {
  args: {
    label: "John Smith",
    avatarProps: {
      id: "avatar-john-smith",
      firstName: "John",
      lastName: "Smith",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Check if the label and initials are visible.
    await expect(canvas.getByText("John Smith")).toBeInTheDocument();
    await expect(canvas.getByText("JS")).toBeInTheDocument();
  },
};

// Clickable chip story
export const Clickable: Story = {
  args: {
    label: "Mike Davis",
    avatarProps: {
      id: "avatar-mike-davis",
      src: sampleImages.user5,
      alt: "Mike Davis",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Test that the chip content is rendered correctly.
    await expect(canvas.getByText("Mike Davis")).toBeInTheDocument();
    await expect(
      canvas.getByRole("img", { name: "Mike Davis" }),
    ).toBeInTheDocument();
  },
};

// Without avatar image (fallback to icon)
export const FallbackIcon: Story = {
  args: {
    label: "Unknown User",
    avatarProps: {
      id: "avatar-unknown",
      alt: "Unknown User",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Check for the label.
    await expect(canvas.getByText("Unknown User")).toBeInTheDocument();
    // Check for the avatar, which should have an accessible name derived from the label.
    await expect(
      canvas.getByRole("img", { name: "Unknown User" }),
    ).toBeInTheDocument();
  },
};

// With action button
export const WithActionButton: Story = {
  args: {
    label: "Emma Wilson",
    avatarProps: {
      id: "avatar-emma-wilson",
      src: sampleImages.user4,
      alt: "Emma Wilson",
    },
    showActionButton: true,
    actionIcon: <CloseIcon />,
    actionButtonAriaLabel: "Remove Emma Wilson",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // Find the action button by its accessible name.
    const actionButton = canvas.getByRole("button", {
      name: /Remove Emma Wilson/i,
    });
    // Check that the button is in the document.
    await expect(actionButton).toBeInTheDocument();
    // Simulate a user click on the button.
    await userEvent.click(actionButton);
    // Check that the mock function was called.
    await expect(args.onActionClick).toHaveBeenCalledTimes(1);
  },
};

// Interactive example with multiple chips
export const InteractiveGroup: Story = {
  render: (args) => (
    <div className="space-y-3 rounded-lg bg-gray-50 p-4">
      <h3 className="mb-3 text-lg font-semibold">Team Members</h3>
      <div className="flex flex-wrap gap-2">
        <AvatarChip
          avatarProps={{
            id: "avatar-jane-doe",
            src: sampleImages.user1,
            alt: "Jane Doe",
          }}
          {...args}
        />
        <AvatarChip
          avatarProps={{
            id: "avatar-john-smith",
            firstName: "John",
            lastName: "Smith",
          }}
          {...args}
        />
        <AvatarChip
          avatarProps={{
            id: "avatar-emma-wilson",
            src: sampleImages.user4,
            alt: "Emma Wilson",
          }}
          showActionButton
          actionIcon={<CloseIcon />}
          actionButtonAriaLabel="Remove Emma Wilson"
          onActionClick={args.onActionClick}
          {...args}
        />
        <AvatarChip
          avatarProps={{
            id: "avatar-mike-davis",
            src: sampleImages.user5,
            alt: "Mike Davis",
          }}
          backgroundColor="bg-green-100"
          textColor="text-green-800"
          {...args}
        />
      </div>
    </div>
  ),
  args: {
    label: "Default Label",
    onActionClick: fn(),
  },
};

export const DifferentSizes: Story = {
  args: {
    label: "Demo User",
  },
  render: () => (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Extra Small Avatars (xs)
        </h3>
        <div className="flex flex-wrap gap-2">
          <AvatarChip
            label="Jane Doe"
            avatarProps={{
              id: "avatar-jane-xs",
              src: sampleImages.user1,
              alt: "Jane Doe",
              size: "xs",
            }}
          />
          <AvatarChip
            label="John Smith"
            avatarProps={{
              id: "avatar-john-xs",
              firstName: "John",
              lastName: "Smith",
              size: "xs",
            }}
          />
          <AvatarChip
            label="Mike Davis"
            avatarProps={{
              id: "avatar-mike-xs",
              src: sampleImages.user5,
              alt: "Mike Davis",
              size: "xs",
            }}
            showActionButton
            actionIcon={<CloseIcon />}
            actionButtonAriaLabel="Remove Mike Davis"
          />
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Small Avatars (sm) - Default
        </h3>
        <div className="flex flex-wrap gap-2">
          <AvatarChip
            label="Jane Doe"
            avatarProps={{
              id: "avatar-jane-sm",
              src: sampleImages.user1,
              alt: "Jane Doe",
              size: "sm",
            }}
          />
          <AvatarChip
            label="John Smith"
            avatarProps={{
              id: "avatar-john-sm",
              firstName: "John",
              lastName: "Smith",
              size: "sm",
            }}
          />
          <AvatarChip
            label="Mike Davis"
            avatarProps={{
              id: "avatar-mike-sm",
              src: sampleImages.user5,
              alt: "Mike Davis",
              size: "sm",
            }}
            showActionButton
            actionIcon={<CloseIcon />}
            actionButtonAriaLabel="Remove Mike Davis"
          />
        </div>
      </div>
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Large Avatars (lg)
        </h3>
        <div className="flex flex-wrap gap-2">
          <AvatarChip
            label="Jane Doe"
            avatarProps={{
              id: "avatar-jane-lg",
              src: sampleImages.user1,
              alt: "Jane Doe",
              size: "lg",
            }}
          />
          <AvatarChip
            label="John Smith"
            avatarProps={{
              id: "avatar-john-lg",
              firstName: "John",
              lastName: "Smith",
              size: "lg",
            }}
          />
          <AvatarChip
            label="Mike Davis"
            avatarProps={{
              id: "avatar-mike-lg",
              src: sampleImages.user5,
              alt: "Mike Davis",
              size: "lg",
            }}
            showActionButton
            actionIcon={<CloseIcon />}
            actionButtonAriaLabel="Remove Mike Davis"
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Different avatar sizes (xs, sm, lg) within AvatarChip. The chip layout automatically adjusts to accommodate different avatar sizes while maintaining consistent spacing and typography.",
      },
    },
  },
};

export const SizeComparison: Story = {
  args: {
    label: "Emma Wilson",
    avatarProps: {
      id: "avatar-emma-lg",
      src: sampleImages.user4,
      alt: "Emma Wilson",
      size: "lg",
    },
    showActionButton: true,
    actionIcon: <CloseIcon />,
    actionButtonAriaLabel: "Remove Emma Wilson",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // Check that the label is visible
    await expect(canvas.getByText("Emma Wilson")).toBeInTheDocument();

    // Check that the avatar image is present
    await expect(
      canvas.getByRole("img", { name: "Emma Wilson" }),
    ).toBeInTheDocument();

    // Check that the action button is present and functional
    const actionButton = canvas.getByRole("button", {
      name: /Remove Emma Wilson/i,
    });
    await expect(actionButton).toBeInTheDocument();

    // Test button click
    await userEvent.click(actionButton);
    await expect(args.onActionClick).toHaveBeenCalledTimes(1);
  },
  parameters: {
    docs: {
      description: {
        story:
          "Test story for avatar size functionality with large avatar and interaction testing to verify the chip works correctly with different avatar sizes.",
      },
    },
  },
};

export const CompactSizes: Story = {
  args: {
    label: "Team Member",
  },
  render: () => (
    <div className="rounded-lg bg-gray-100 p-4">
      <h3 className="mb-4 text-lg font-medium">Compact Team Tags</h3>
      <div className="flex flex-wrap gap-1">
        <AvatarChip
          label="PM"
          avatarProps={{
            id: "avatar-pm-xs",
            firstName: "Jane",
            lastName: "Doe",
            size: "xs",
          }}
          backgroundColor="bg-blue-100"
          textColor="text-blue-800"
          className="text-xs"
        />
        <AvatarChip
          label="Dev"
          avatarProps={{
            id: "avatar-dev-xs",
            firstName: "John",
            lastName: "Smith",
            size: "xs",
          }}
          backgroundColor="bg-green-100"
          textColor="text-green-800"
          className="text-xs"
        />
        <AvatarChip
          label="Designer"
          avatarProps={{
            id: "avatar-des-xs",
            firstName: "Mike",
            lastName: "Davis",
            size: "xs",
          }}
          backgroundColor="bg-purple-100"
          textColor="text-purple-800"
          className="text-xs"
        />
        <AvatarChip
          label="QA"
          avatarProps={{
            id: "avatar-qa-xs",
            firstName: "Emma",
            lastName: "Wilson",
            size: "xs",
          }}
          backgroundColor="bg-orange-100"
          textColor="text-orange-800"
          className="text-xs"
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Example of using extra small avatars for compact team role tags with different color themes.",
      },
    },
  },
};

export const WithRemovedStatus: Story = {
  args: {
    label: "John Smith",
    userStatus: "(Removed)",
    avatarProps: {
      id: "avatar-john-smith-removed",
      firstName: "John",
      lastName: "Smith",
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText(/John Smith/)).toBeInTheDocument();
    await expect(canvas.getByText(/\(Removed\)/)).toBeInTheDocument();
  },
  parameters: {
    docs: {
      description: {
        story:
          "Chip for a user whose account has been removed. The status is appended in muted secondary text after the name.",
      },
    },
  },
};

export const WithDeletedStatus: Story = {
  args: {
    label: "",
    userStatus: "Deleted User",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Chip for a fully deleted user. Only userStatus is passed to indicate the deleted state.",
      },
    },
  },
};

export const TruncatedLabel: Story = {
  args: {
    label: "This is a very long label that should be truncated",
    avatarProps: {
      id: "avatar-long-label",
      src: sampleImages.user3,
      alt: "Long Label",
    },
  },
  render: (args) => (
    <div className="w-52 rounded-md bg-gray-200 p-1 pb-0">
      <AvatarChip {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates text truncation for long labels within a constrained width container.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Check if the label is rendered and truncated
    const labelElement = canvas.getByText(
      "This is a very long label that should be truncated",
    );
    await expect(labelElement).toBeInTheDocument();
    // Ensure truncation by checking for ellipsis or overflow styles
    const computedStyle = window.getComputedStyle(labelElement);
    await expect(computedStyle.textOverflow).toBe("ellipsis");
  },
};

export const WithStatusIcon: Story = {
  args: {
    label: "Emma",
    avatarProps: {
      id: "avatar-emma-status",
      firstName: "Emma",
      lastName: "Wilson",
    },
    statusIcon: <CheckIconFill />,
    statusIconAriaLabel: "Emma Wilson approved",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Chip with a non-interactive status icon after the label. Unlike the action button, it is not focusable and has no click handler.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The label still renders alongside the status icon.
    await expect(canvas.getByText("Emma")).toBeInTheDocument();
    // The status icon is exposed as a labelled image.
    await expect(
      canvas.getByRole("img", { name: "Emma Wilson approved" }),
    ).toBeInTheDocument();
    // The status icon is not interactive.
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const WithDecorativeStatusIcon: Story = {
  args: {
    label: "Emma",
    avatarProps: {
      id: "avatar-emma-decorative-status",
      firstName: "Emma",
      lastName: "Wilson",
    },
    statusIcon: <CheckIconFill />,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Status icon without `statusIconAriaLabel`. The icon is treated as decorative and hidden from assistive technology.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Only the avatar is exposed as an image; the unlabelled status icon is hidden.
    await expect(canvas.getAllByRole("img")).toHaveLength(1);
  },
};

export const WithStatusIconAndActionButton: Story = {
  args: {
    label: "Emma",
    avatarProps: {
      id: "avatar-emma-status-action",
      firstName: "Emma",
      lastName: "Wilson",
    },
    statusIcon: <CheckIconFill />,
    statusIconAriaLabel: "Emma Wilson approved",
    showActionButton: true,
    actionIcon: <CloseIcon />,
    actionButtonAriaLabel: "Remove Emma",
    onActionClick: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "Status icon combined with the action button. Only the action button is interactive.",
      },
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // Exactly one interactive control: the action button.
    await expect(canvas.getAllByRole("button")).toHaveLength(1);
    await expect(
      canvas.getByRole("button", { name: "Remove Emma" }),
    ).toBeInTheDocument();
    // The status icon is a single labelled image.
    await expect(
      canvas.getAllByRole("img", { name: "Emma Wilson approved" }),
    ).toHaveLength(1);
  },
};
