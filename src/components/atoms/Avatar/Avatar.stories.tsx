import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "storybook/test";
import Avatar from "./Avatar";
import { TeamIcon } from "../../../icons";
import { storyAvatars } from "../../../assets/stories";

// --- Mocks and Constants ---

const sampleImages = {
  user1: storyAvatars[0],
  user2: storyAvatars[1],
  user3: storyAvatars[2],
};

// --- Storybook Meta Configuration ---

const meta: Meta<typeof Avatar> = {
  title: "Components/Atoms/Avatar",
  component: Avatar,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Avatar component for displaying user profile pictures or initials. It can be interactive or static.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["xs", "sm", "lg", "xl", "2xl"],
      description: "The size of the avatar.",
    },
    src: {
      control: { type: "text" },
      description: "URL for the avatar image.",
    },
    alt: {
      control: { type: "text" },
      description:
        "Alternative text for the image. If not provided, it defaults to 'Avatar of [firstName] [lastName]'.",
    },
    firstName: {
      control: { type: "text" },
      description: "User's first name, used for initials fallback.",
    },
    lastName: {
      control: { type: "text" },
      description: "User's last name, used for initials fallback.",
    },
    isBorder: {
      control: { type: "boolean" },
      description: "Toggles a border around the avatar.",
    },
    count: {
      control: { type: "number" },
      description:
        "Displays a count (e.g., '+5') instead of an image or initials. This variant is not interactive.",
    },
    isPlaceholder: {
      control: { type: "boolean" },
      description:
        "When true, displays a generic placeholder avatar icon instead of an image or initials.",
    },
    icon: {
      control: false,
      description:
        "Custom icon node rendered inside the avatar. Takes precedence over `isPlaceholder`, `count`, `src` and initials.",
      table: { type: { summary: "React.ReactNode" } },
    },
    onClick: {
      action: "clicked",
      description:
        "Optional click handler. Makes the avatar interactive (renders as a button). If undefined, it's a static element.",
    },
  },
  // Provide a default mock function for the onClick prop for all stories.
  // Individual stories can override this, for example, by setting it to `undefined`.
  args: {
    onClick: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

// --- Individual Stories with Interaction Tests ---

export const ExtraSmall: Story = {
  args: {
    size: "xs",
    src: sampleImages.user3,
    firstName: "Mike",
    lastName: "Johnson",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // Query by the accessible name (aria-label in this case).
    const avatarImage = canvas.getByRole("img", { name: /Mike Johnson/i });

    // Test initial state and accessibility
    await expect(avatarImage).toBeInTheDocument();
    await expect(avatarImage).toBeVisible();
  },
};

export const Small: Story = {
  args: {
    size: "sm",
    src: sampleImages.user2,
    firstName: "Jane",
    lastName: "Smith",
    // No alt text provided, so it should fall back to the default.
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // Query by the accessible name (aria-label in this case).
    const avatarImage = canvas.getByRole("img", { name: /Jane Smith/i });

    // Test initial state and accessibility
    await expect(avatarImage).toBeInTheDocument();
    await expect(avatarImage).toBeVisible();
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    src: sampleImages.user1,
    firstName: "John",
    lastName: "Doe",
    alt: "Profile picture of John Doe",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // Query by the accessible name (alt text in this case).
    const avatarImage = canvas.getByRole("img", {
      name: /Profile picture of John Doe/i,
    });

    // Test initial state and accessibility
    await expect(avatarImage).toBeInTheDocument();
    await expect(avatarImage).toBeVisible();
  },
};

export const ExtraLarge: Story = {
  args: {
    size: "xl",
    src: sampleImages.user3,
    firstName: "Sarah",
    lastName: "Connor",
    alt: "Profile picture of Sarah Connor",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // Query by the accessible name (alt text in this case).
    const avatarImage = canvas.getByRole("img", {
      name: /Profile picture of Sarah Connor/i,
    });

    // Test initial state and accessibility
    await expect(avatarImage).toBeInTheDocument();
    await expect(avatarImage).toBeVisible();
  },
};

export const WithBorder: Story = {
  args: {
    size: "lg",
    firstName: "John",
    lastName: "Doe",
    isBorder: true,
    // No src, so it should display initials.
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // Query by the accessible name (aria-label in this case).
    const avatarImage = canvas.getByRole("img", { name: /John Doe/i });

    // Test for initials when no src is provided.
    const initials = canvas.getByText("JD");
    await expect(initials).toBeInTheDocument();

    // Test for border. Note: The specific class (`ring-2`, `border-2`, etc.)
    // depends on your component's implementation (e.g., Tailwind CSS).
    // This example assumes a 'ring' class is used for the border.
    await expect(avatarImage).toHaveClass(/ring/);
  },
};

export const WithCount: Story = {
  args: {
    size: "lg",
    count: 5,
    // This variant is typically not clickable.
    onClick: undefined,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Test that the count is displayed correctly.
    const countElement = canvas.getByText("+5");
    await expect(countElement).toBeInTheDocument();

    // Test that it is NOT interactive by querying for a button role.
    const button = canvas.queryByRole("button");
    await expect(button).not.toBeInTheDocument();

    // Test that it is not focusable.
    await userEvent.tab();
    await expect(countElement).not.toHaveFocus();
  },
};

// --- Composite Stories for Visual Regression ---

export const AllSizes: Story = {
  render: () => (
    <div className="space-y-6 p-4">
      <div className="flex items-center gap-8">
        <span className="text-secondary-text w-20 text-sm">xs</span>
        <div className="flex gap-1">
          <Avatar
            id="avatar-xs-1"
            size="xs"
            src={sampleImages.user1}
            firstName="John"
            lastName="Doe"
          />
          <Avatar
            id="avatar-xs-2"
            size="xs"
            src={sampleImages.user2}
            firstName="Jane"
            lastName="Smith"
          />
          <Avatar
            id="avatar-xs-3"
            size="xs"
            src={sampleImages.user3}
            firstName="Mike"
            lastName="Johnson"
          />
          <Avatar
            id="avatar-xs-4"
            size="xs"
            firstName="Mary"
            lastName="Wilson"
          />
          <Avatar id="avatar-xs-5" size="xs" firstName="Sam" lastName="Brown" />
          <Avatar id="avatar-xs-6" size="xs" />
          <Avatar id="avatar-xs-7" size="xs" firstName="Alex" />
          <Avatar id="avatar-xs-8" size="xs" firstName="Chris" />
          <Avatar id="avatar-xs-9" size="xs" firstName="MM" />
          <Avatar id="avatar-xs-10" size="xs" count={5} />
          <Avatar id="avatar-xs-11" size="xs" src={sampleImages.user1} />
        </div>
      </div>

      <div className="flex items-center gap-8">
        <span className="text-secondary-text w-20 text-sm">sm</span>
        <div className="flex gap-2">
          <Avatar
            id="avatar-sm-1"
            size="sm"
            src={sampleImages.user1}
            firstName="John"
            lastName="Doe"
          />
          <Avatar
            id="avatar-sm-2"
            size="sm"
            src={sampleImages.user2}
            firstName="Jane"
            lastName="Smith"
          />
          <Avatar
            id="avatar-sm-3"
            size="sm"
            src={sampleImages.user3}
            firstName="Mike"
            lastName="Johnson"
          />
          <Avatar
            id="avatar-sm-4"
            size="sm"
            firstName="Mary"
            lastName="Wilson"
          />
          <Avatar id="avatar-sm-5" size="sm" firstName="Sam" lastName="Brown" />
          <Avatar id="avatar-sm-6" size="sm" />
          <Avatar id="avatar-sm-7" size="sm" firstName="Alex" />
          <Avatar id="avatar-sm-8" size="sm" firstName="Chris" />
          <Avatar id="avatar-sm-9" size="sm" firstName="MM" />
          <Avatar id="avatar-sm-10" size="sm" count={5} />
          <Avatar id="avatar-sm-11" size="sm" src={sampleImages.user1} />
        </div>
      </div>

      <div className="flex items-center gap-8">
        <span className="text-secondary-text w-20 text-sm">lg</span>
        <div className="flex gap-2">
          <Avatar
            id="avatar-lg-1"
            size="lg"
            src={sampleImages.user1}
            firstName="John"
            lastName="Doe"
          />
          <Avatar
            id="avatar-lg-2"
            size="lg"
            src={sampleImages.user2}
            firstName="Jane"
            lastName="Smith"
          />
          <Avatar
            id="avatar-lg-3"
            size="lg"
            src={sampleImages.user3}
            firstName="Mike"
            lastName="Johnson"
          />
          <Avatar
            id="avatar-lg-4"
            size="lg"
            firstName="Mary"
            lastName="Wilson"
          />
          <Avatar id="avatar-lg-5" size="lg" firstName="Sam" lastName="Brown" />
          <Avatar id="avatar-lg-6" size="lg" />
          <Avatar id="avatar-lg-7" size="lg" firstName="Alex" />
          <Avatar id="avatar-lg-8" size="lg" firstName="Chris" />
          <Avatar id="avatar-lg-9" size="lg" isBorder={true} />
          <Avatar id="avatar-lg-10" size="lg" firstName="MM" />
          <Avatar id="avatar-lg-11" size="lg" count={5} />
          <Avatar id="avatar-lg-12" size="lg" src={sampleImages.user1} />
        </div>
      </div>

      <div className="flex items-center gap-8">
        <span className="text-secondary-text w-20 text-sm">xl</span>
        <div className="flex gap-2">
          <Avatar
            id="avatar-xl-1"
            size="xl"
            src={sampleImages.user1}
            firstName="John"
            lastName="Doe"
          />
          <Avatar
            id="avatar-xl-2"
            size="xl"
            src={sampleImages.user2}
            firstName="Jane"
            lastName="Smith"
          />
          <Avatar
            id="avatar-xl-3"
            size="xl"
            src={sampleImages.user3}
            firstName="Mike"
            lastName="Johnson"
          />
          <Avatar
            id="avatar-xl-4"
            size="xl"
            firstName="Mary"
            lastName="Wilson"
          />
          <Avatar id="avatar-xl-5" size="xl" firstName="Sam" lastName="Brown" />
          <Avatar id="avatar-xl-6" size="xl" />
          <Avatar id="avatar-xl-7" size="xl" firstName="Alex" />
          <Avatar id="avatar-xl-8" size="xl" firstName="Chris" />
          <Avatar id="avatar-xl-9" size="xl" isBorder={true} />
          <Avatar id="avatar-xl-10" size="xl" firstName="MM" />
          <Avatar id="avatar-xl-11" size="xl" count={5} />
          <Avatar id="avatar-xl-12" size="xl" src={sampleImages.user1} />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "A showcase of all Avatar component variants across different sizes, including image, initials, and count.",
      },
    },
  },
};

export const Placeholder: Story = {
  args: {
    id: "avatar-placeholder",
    size: "lg",
    isPlaceholder: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const avatar = canvas.getByRole("img");
    await expect(avatar).toBeInTheDocument();
  },
  parameters: {
    docs: {
      description: {
        story:
          "Displays a generic placeholder icon. Useful when no user image or name is available.",
      },
    },
  },
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex items-center gap-4 p-4">
      <Avatar
        id="icon-avatar-xs"
        size="xs"
        icon={<TeamIcon className="h-3 w-3" />}
      />
      <Avatar
        id="icon-avatar-sm"
        size="sm"
        icon={<TeamIcon className="h-4 w-4" />}
      />
      <Avatar
        id="icon-avatar-lg"
        size="lg"
        icon={<TeamIcon className="h-6 w-6" />}
      />
      <Avatar
        id="icon-avatar-xl"
        size="xl"
        isBorder={true}
        icon={<TeamIcon className="h-8 w-8" />}
      />
    </div>
  ),
  parameters: {
    docs: {
      source: { type: "code" },
      description: {
        story:
          "Renders a custom icon inside the avatar via the `icon` prop, shown here with `TeamIcon`. Size the icon to the avatar with a height/width class; its color is inherited from the avatar's `text-secondary-text`.",
      },
    },
  },
};

export const BorderedAvatars: Story = {
  render: () => (
    <div className="flex items-center gap-4 p-4">
      <Avatar
        id="bordered-avatar-xs"
        size="xs"
        firstName="John"
        lastName="Doe"
        isBorder={true}
      />
      <Avatar
        id="bordered-avatar-sm"
        size="sm"
        firstName="Jane"
        lastName="Smith"
        isBorder={true}
      />
      <Avatar
        id="bordered-avatar-lg"
        size="lg"
        src={sampleImages.user1}
        firstName="Mike"
        lastName="Johnson"
        isBorder={true}
      />
      <Avatar
        id="bordered-avatar-xl"
        size="xl"
        src={sampleImages.user3}
        firstName="Sarah"
        lastName="Connor"
        isBorder={true}
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Avatar components with the `isBorder` prop enabled across different sizes.",
      },
    },
  },
};
