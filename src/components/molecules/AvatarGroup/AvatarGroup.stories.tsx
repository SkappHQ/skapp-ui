import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "storybook/test";
import AvatarGroup from "./AvatarGroup";
import { AvatarProps } from "../../atoms/Avatar";
import { storyAvatars } from "../../../assets/stories";

// --- Mocks and Constants ---

const sampleImages = {
  user1: storyAvatars[0],
  user2: storyAvatars[1],
  user3: storyAvatars[2],
  user4: storyAvatars[3],
  user5: storyAvatars[4],
};

const sampleAvatars: AvatarProps[] = [
  {
    id: "1",
    src: sampleImages.user1,
    firstName: "John",
    lastName: "Doe",
    alt: "John Doe",
    isBorder: true,
  },
  {
    id: "2",
    src: sampleImages.user2,
    firstName: "Jane",
    lastName: "Smith",
    alt: "Jane Smith",
  },
  {
    id: "3",
    src: sampleImages.user3,
    firstName: "Mike",
    lastName: "Johnson",
    alt: "Mike Johnson",
  },
  {
    id: "4",
    src: sampleImages.user4,
    firstName: "Sarah",
    lastName: "Wilson",
    alt: "Sarah Wilson",
  },
  {
    id: "5",
    src: sampleImages.user5,
    firstName: "Alex",
    lastName: "Brown",
    alt: "Alex Brown",
  },
  {
    id: "6",
    firstName: "Emma",
    lastName: "Davis",
    alt: "Emma Davis",
  },
  {
    id: "7",
    firstName: "Chris",
    lastName: "Taylor",
    alt: "Chris Taylor",
  },
  {
    id: "8",
    firstName: "Maria",
    lastName: "Garcia",
    alt: "Maria Garcia",
  },
];

// --- Storybook Meta Configuration ---

const meta: Meta<typeof AvatarGroup> = {
  title: "Components/Molecules/AvatarGroup",
  component: AvatarGroup,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A group of overlapping avatars with configurable visibility limit and remaining count display. Perfect for showing team members, participants, or collaborators.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    avatars: {
      control: { type: "object" },
      description: "Array of avatar data objects.",
    },
    maxVisible: {
      control: { type: "number", min: 1, max: 10, step: 1 },
      description: "Maximum number of avatars to show before grouping.",
    },
    showRemainingCount: {
      control: { type: "boolean" },
      description: "Whether to show the count of remaining avatars.",
    },
    className: {
      control: { type: "text" },
      description: "Additional CSS classes.",
    },
    onAvatarClick: {
      action: "avatar-clicked",
      description: "Callback when an avatar is clicked.",
    },
  },
  args: {
    onAvatarClick: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// --- Individual Stories with Interaction Tests ---

export const Default: Story = {
  args: {
    avatars: sampleAvatars.slice(0, 5),
    maxVisible: 5,
    showRemainingCount: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // All 5 avatars should be visible.
    const visibleAvatars = canvas.getAllByRole("button");
    await expect(visibleAvatars.length).toBe(args.avatars.length);
    // The count of remaining avatars should not be displayed.
    const countElement = canvas.queryByText(/\+/);
    await expect(countElement).not.toBeInTheDocument();
  },
};

export const SmallGroup: Story = {
  args: {
    avatars: sampleAvatars.slice(0, 3),
    maxVisible: 5,
    showRemainingCount: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // All 3 avatars should be visible.
    const visibleAvatars = canvas.getAllByRole("button");
    await expect(visibleAvatars.length).toBe(args.avatars.length);
    // The count should not be displayed as total is less than maxVisible.
    const countElement = canvas.queryByText(/\+/);
    await expect(countElement).not.toBeInTheDocument();
  },
};

export const LargeGroup: Story = {
  args: {
    avatars: sampleAvatars,
    maxVisible: 4,
    showRemainingCount: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // The number of visible avatars should match maxVisible.
    const visibleAvatars = canvas.getAllByRole("button");
    await expect(visibleAvatars.length).toBe(args.maxVisible);
    // The remaining count should be displayed and correct.
    const remainingCount =
      args.maxVisible !== undefined ? args.avatars.length - args.maxVisible : 0;
    const countElement = canvas.getByText(`+${remainingCount}`);
    await expect(countElement).toBeInTheDocument();
  },
};

export const WithoutRemainingCount: Story = {
  args: {
    avatars: sampleAvatars,
    maxVisible: 3,
    showRemainingCount: false,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // The number of visible avatars should match maxVisible.
    const visibleAvatars = canvas.getAllByRole("button");
    await expect(visibleAvatars.length).toBe(args.maxVisible);
    // The count element should not be in the document.
    const countElement = canvas.queryByText(/\+/);
    await expect(countElement).not.toBeInTheDocument();
  },
};

export const ClickableAvatars: Story = {
  args: {
    avatars: sampleAvatars.slice(0, 5),
    maxVisible: 5,
    showRemainingCount: true,
    onAvatarClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // Find the second avatar by its accessible name (alt text) and click it.
    const avatarButton = canvas.getByRole("button", { name: /Jane Smith/i });
    await userEvent.click(avatarButton);
    // Check if the mock function was called exactly once.
    await expect(args.onAvatarClick).toHaveBeenCalledTimes(1);
    // Check if it was called with the correct avatar's data.
    await expect(args.onAvatarClick).toHaveBeenCalledWith(args.avatars[1]);
  },
};

export const WithBorders: Story = {
  args: {
    avatars: sampleAvatars
      .slice(0, 4)
      .map((avatar) => ({ ...avatar, isBorder: true })),
    maxVisible: 5,
    showRemainingCount: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const visibleAvatars = canvas.getAllByRole("button");
    // Check that all visible avatars have a border.
    // This assumes a 'ring' class is used for the border.
    for (const avatar of visibleAvatars) {
      await expect(avatar).toHaveClass(/ring/);
    }
  },
};

export const InitialsOnly: Story = {
  args: {
    avatars: [
      { id: "1", firstName: "John", lastName: "Doe" },
      { id: "2", firstName: "Jane", lastName: "Smith" },
      { id: "3", firstName: "Mike", lastName: "Johnson" },
      { id: "4", firstName: "Sarah", lastName: "Wilson" },
      { id: "5", firstName: "Alex", lastName: "Brown" },
      { id: "6", firstName: "Emma", lastName: "Davis" },
    ],
    maxVisible: 4,
    showRemainingCount: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // Check for the initials in the first avatar.
    const initials = canvas.getByText("JD");
    await expect(initials).toBeInTheDocument();
    // Check that the correct number of avatars are visible.
    const visibleAvatars = canvas.getAllByText(/^[A-Z]{2}$/); // Match initials format.
    await expect(visibleAvatars.length).toBe(args.maxVisible);
    // Check that the remaining count is correct.
    const remainingCount =
      args.maxVisible !== undefined ? args.avatars.length - args.maxVisible : 0;
    const countElement = canvas.getByText(`+${remainingCount}`);
    await expect(countElement).toBeInTheDocument();
  },
};

// --- Composite Stories for Visual Regression ---

export const DifferentMaxVisible: Story = {
  render: () => (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Max Visible: 2
        </h3>
        <AvatarGroup
          avatars={sampleAvatars}
          maxVisible={2}
          showRemainingCount={true}
          onAvatarClick={fn()}
        />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Max Visible: 3
        </h3>
        <AvatarGroup
          avatars={sampleAvatars}
          maxVisible={3}
          showRemainingCount={true}
          onAvatarClick={fn()}
        />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Max Visible: 5
        </h3>
        <AvatarGroup
          avatars={sampleAvatars}
          maxVisible={5}
          showRemainingCount={true}
          onAvatarClick={fn()}
        />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Max Visible: 7
        </h3>
        <AvatarGroup
          avatars={sampleAvatars}
          maxVisible={7}
          showRemainingCount={true}
          onAvatarClick={fn()}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Different maxVisible configurations showing how the component adapts to various limits.",
      },
    },
  },
};

export const TeamCollaboration: Story = {
  args: {
    avatars: [
      {
        id: "pm1",
        src: sampleImages.user1,
        firstName: "John",
        lastName: "Doe",
        alt: "Project Manager",
      },
      {
        id: "dev1",
        src: sampleImages.user2,
        firstName: "Jane",
        lastName: "Smith",
        alt: "Frontend Developer",
      },
      {
        id: "dev2",
        firstName: "Mike",
        lastName: "Johnson",
        alt: "Backend Developer",
      },
      {
        id: "des1",
        src: sampleImages.user4,
        firstName: "Sarah",
        lastName: "Wilson",
        alt: "UI/UX Designer",
      },
      {
        id: "qa1",
        firstName: "Alex",
        lastName: "Brown",
        alt: "QA Engineer",
      },
      {
        id: "dev3",
        firstName: "Emma",
        lastName: "Davis",
        alt: "Full Stack Developer",
      },
    ],
    maxVisible: 4,
    showRemainingCount: true,
  },
  play: undefined,
  parameters: {
    docs: {
      description: {
        story:
          "A realistic example showing a team collaboration scenario with mixed profile images and initials.",
      },
    },
  },
};

export const DifferentSizes: Story = {
  render: () => (
    <div className="space-y-8 p-4">
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Extra Small Avatars (xs)
        </h3>
        <AvatarGroup
          avatars={sampleAvatars.slice(0, 6).map((avatar) => ({
            ...avatar,
            size: "xs" as const,
          }))}
          maxVisible={4}
          showRemainingCount={true}
          onAvatarClick={fn()}
        />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Small Avatars (sm) - Default
        </h3>
        <AvatarGroup
          avatars={sampleAvatars.slice(0, 6).map((avatar) => ({
            ...avatar,
            size: "sm" as const,
          }))}
          maxVisible={4}
          showRemainingCount={true}
          onAvatarClick={fn()}
        />
      </div>
      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-700">
          Large Avatars (lg)
        </h3>
        <AvatarGroup
          avatars={sampleAvatars.slice(0, 6).map((avatar) => ({
            ...avatar,
            size: "lg" as const,
          }))}
          maxVisible={4}
          showRemainingCount={true}
          onAvatarClick={fn()}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Different avatar sizes (xs, sm, lg) within AvatarGroup. For best visual consistency, use the same size for all avatars in a group.",
      },
    },
  },
};

export const WithPlaceholderAvatars: Story = {
  args: {
    avatars: [
      {
        id: "1",
        src: sampleImages.user1,
        firstName: "John",
        lastName: "Doe",
        alt: "John Doe",
      },
      {
        id: "2",
        isPlaceholder: true,
      },
      {
        id: "3",
        firstName: "Mike",
        lastName: "Johnson",
        alt: "Mike Johnson",
      },
      {
        id: "4",
        isPlaceholder: true,
      },
    ],
    maxVisible: 5,
    showRemainingCount: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "AvatarGroup where some members have been deleted. Their slots render the placeholder avatar rather than a blank or broken image.",
      },
    },
  },
};

export const SizeComparison: Story = {
  args: {
    avatars: sampleAvatars.slice(0, 4).map((avatar) => ({
      ...avatar,
      size: "lg" as const,
    })),
    maxVisible: 3,
    showRemainingCount: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const avatarElements = canvas.getAllByRole("button");
    const maxVisible = args.maxVisible || 5;
    await expect(avatarElements.length).toBe(maxVisible);

    // Check for large size class presence
    for (let i = 0; i < maxVisible; i++) {
      await expect(avatarElements[i]).toHaveClass(/w-12/);
    }

    // Check that remaining count is displayed
    const remainingCount = args.avatars.length - maxVisible;
    const countElement = canvas.getByText(`+${remainingCount}`);
    await expect(countElement).toBeInTheDocument();
  },
  parameters: {
    docs: {
      description: {
        story:
          "Test story for avatar size functionality with interaction testing to verify correct size classes are applied.",
      },
    },
  },
};
