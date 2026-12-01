import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import SwimLaneSortCard from "./SwimLaneSortCard";
import type { SwimLaneSortCardProps } from "./SwimLaneSortCard";
import { storyAvatars } from "../../../assets/stories";

const meta: Meta<SwimLaneSortCardProps> = {
  title: "Components/Molecules/SwimLaneSortCard",
  component: SwimLaneSortCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    count: {
      control: { type: "number" },
      description: "Number to display in the count badge",
    },
    ariaLabel: {
      control: { type: "text" },
      description: "Accessibility label for the entire card",
    },
  },
};

export default meta;
type Story = StoryObj<SwimLaneSortCardProps>;

const sampleUser = {
  id: "1",
  name: "John Simmons",
  avatar: storyAvatars[5],
  alt: "John Simmons profile picture",
};

const withOnClick = (args) => ({
  ...args,
  onClick: (user) => alert(`Clicked on card for user: ${user.name}`),
});

export const Default: Story = {
  args: withOnClick({
    user: sampleUser,
    count: 24,
    ariaLabel: "Swim lane sort card for John Simmons with 24 tasks",
  }),
};

export const WithClickHandler: Story = {
  args: withOnClick({
    user: sampleUser,
    count: 24,
    ariaLabel:
      "Swim lane sort card for John Simmons with 24 tasks and click handler",
  }),
};

export const HighCount: Story = {
  args: withOnClick({
    user: {
      id: "2",
      name: "Sarah Wilson",
      avatar: storyAvatars[5],
      alt: "Sarah Wilson profile picture",
    },
    count: 99,
    ariaLabel: "Swim lane sort card for Sarah Wilson with 99 items",
  }),
};

export const LongName: Story = {
  args: withOnClick({
    user: {
      id: "3",
      name: "Alexander Christopher Johnson",
      avatar: storyAvatars[5],
      alt: "Alexander Christopher Johnson profile picture",
    },
    count: 7,
    ariaLabel:
      "Swim lane sort card for Alexander Christopher Johnson with 7 projects",
  }),
};

export const NoAvatar: Story = {
  args: withOnClick({
    user: {
      id: "4",
      name: "Jane Doe",
      alt: "Jane Doe profile picture",
    },
    count: 12,
    ariaLabel: "Swim lane sort card for Jane Doe with 12 tickets",
  }),
};

export const ZeroCount: Story = {
  args: withOnClick({
    user: {
      id: "5",
      name: "Michael Brown",
      avatar: storyAvatars[5],
      alt: "Michael Brown profile picture",
    },
    count: 0,
    ariaLabel: "Swim lane sort card for Michael Brown with 0 tasks",
  }),
};

export const Width960px: Story = {
  args: withOnClick({
    user: sampleUser,
    count: 24,
    ariaLabel:
      "Swim lane sort card for John Simmons with 24 tasks (960px width)",
  }),
  render: (args) => (
    <div style={{ width: 960, padding: 24 }}>
      <SwimLaneSortCard {...args} />
    </div>
  ),
};

export const EpicCircle: Story = {
  args: withOnClick({
    user: sampleUser,
    count: 5,
    isEpic: true,
    epicColor: "#FF6B6B",
    ariaLabel: "Swim lane sort card for epic group with 5 epics",
  }),
};
