import React from "react";
import { Meta, StoryFn } from "@storybook/react";
import Badge, { BadgeProps } from "./Badge";
import PlusIcon from "../../../icons/PlusIcon";

export default {
  title: "Components/Atoms/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A reusable Badge component with size variants (large/small/extra small).",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      description: "The content to display inside the badge",
    },
    size: {
      control: "select",
      options: ["lg", "sm", "xs"],
      description: "Size variant",
      defaultValue: "lg",
    },
    backgroundColor: {
      control: "text",
      description: "Background class (colour or gradient)",
    },
    textColor: {
      control: "text",
      description: "Text color class",
    },
    className: {
      control: "text",
      description: "Additional CSS classes for custom styling",
    },
  },
} as Meta<BadgeProps>;

const Template: StoryFn<BadgeProps> = (args) => <Badge {...args} />;

export const LargeDefault = Template.bind({});
LargeDefault.args = {
  size: "lg",
  backgroundColor: "bg-label-bg-purple",
  textColor: "text-label-text-purple",
  children: (
    <>
      <PlusIcon /> Badge
    </>
  ),
};

export const SmallDefault = Template.bind({});
SmallDefault.args = {
  size: "sm",
  backgroundColor: "bg-label-bg-purple",
  textColor: "text-label-text-purple",
  children: (
    <>
      <PlusIcon /> Badge
    </>
  ),
};

export const ExtraSmallGradient = Template.bind({});
ExtraSmallGradient.args = {
  size: "xs",
  backgroundColor: "bg-linear-to-b from-primary-text to-primary",
  textColor: "text-white",
  children: "New",
};

const AllVariantsTemplate: StoryFn = () => (
  <div className="flex flex-col gap-8">
    <div className="flex items-center gap-8">
      <span className="w-24 font-semibold">Large</span>
      <Badge
        size="lg"
        backgroundColor="bg-label-bg-purple"
        textColor="text-label-text-purple"
      >
        <PlusIcon /> Badge
      </Badge>
    </div>
    <div className="flex items-center gap-8">
      <span className="w-24 font-semibold">Small</span>
      <Badge
        size="sm"
        backgroundColor="bg-label-bg-purple"
        textColor="text-label-text-purple"
      >
        <PlusIcon /> Badge
      </Badge>
    </div>
    <div className="flex items-center gap-8">
      <span className="w-24 font-semibold">Extra small</span>
      <Badge
        size="xs"
        backgroundColor="bg-linear-to-b from-primary-text to-primary"
        textColor="text-white"
      >
        New
      </Badge>
    </div>
  </div>
);

export const AllVariants = AllVariantsTemplate.bind({});
