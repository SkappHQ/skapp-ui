import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { BugIcon } from "../../../icons";
import SearchItemCard, { SearchItemCardProps } from "./SearchItemCard";
import { storyPhotos } from "../../../assets/stories";

const meta: Meta<typeof SearchItemCard> = {
  title: "Components/Molecules/SearchItemCard",
  component: SearchItemCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "SearchItemCard is a versatile component for displaying search results including description, priority, labels, and other metadata. It supports both interactive and non-interactive modes with full accessibility features.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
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

    ariaLabel: {
      control: { type: "text" },
      description: "Accessibility label for the entire search item card",
    },
    onClick: {
      description: "Callback function called when the search item is clicked",
      action: "clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof SearchItemCard>;

const sampleTask: SearchItemCardProps = {
  id: "123",
  projectKey: "SKP",
  description:
    "Implement OAuth2 authentication with Google and GitHub providers including proper error handling and user session management",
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
  itemIcon: (
    <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-semantic-red-accent)] text-white">
      <BugIcon />
    </span>
  ),
  footer: {
    leftText: "Authentication, Security",
    rightText: "8 story points",
  },
};

export const Default: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <SearchItemCard {...args} />
    </div>
  ),
  args: {
    task: sampleTask,
    isInteractive: true,
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google and GitHub providers, High priority, Tags: Authentication, Security",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default SearchItemCard with all features enabled - priority icon, tags, and metadata.",
      },
    },
  },
};

export const WithoutLeftText: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <SearchItemCard {...args} />
    </div>
  ),
  args: {
    task: {
      ...sampleTask,
      labels: undefined,
      description: "Implement OAuth2 authentication with Google",
      footer: {
        rightText: "8 story points",
      },
    },
    isInteractive: true,
    ariaLabel:
      "Task SKP-123: Implement OAuth2 authentication with Google, High priority",
  },
  parameters: {
    docs: {
      description: {
        story:
          "SearchItemCard without tags - clean layout when categorization isn't needed.",
      },
    },
  },
};

export const LargeImagePreview: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <SearchItemCard {...args} />
    </div>
  ),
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
      footer: {
        leftText: "UI Design, Branding",
        rightText: "8 story points",
      },
    },
    isInteractive: true,
    ariaLabel:
      "Task SKP-123: Design new login screen with brand guidelines, High priority, with login screen design mockup preview",
  },
  parameters: {
    docs: {
      description: {
        story:
          "SearchItemCard with a larger image preview demonstrating how the component handles bigger images while maintaining the 200px max height constraint. The card is wrapped in a container to visualize width and padding.",
      },
    },
  },
};

export const NarrowTallImage: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <SearchItemCard {...args} />
    </div>
  ),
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
      footer: {
        leftText: "Mobile Design, Banner",
        rightText: "Last viewed 30 days ago ",
      },
    },
    isInteractive: true,
    ariaLabel:
      "Task SKP-123: Create mobile app banner design for vertical displays, with tall narrow mobile banner design preview",
  },
  parameters: {
    docs: {
      description: {
        story:
          "SearchItemCard with a narrow but tall image demonstrating how the component handles images with limited width but significant height. The secondary background color fills the empty space around the image.",
      },
    },
  },
};
