import React from "react";
import { Meta, StoryFn } from "@storybook/react";
import Spinner, { SpinnerProps } from "./Spinner";

export default {
  title: "Components/Atoms/Spinner",
  component: Spinner,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A simple spinner component for loading states.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: {
        type: "number",
      },
      description: "Size of the spinner in pixels.",
      defaultValue: 20,
    },
    color: {
      control: {
        type: "color",
      },
      description:
        "CSS colour of the spinner arc. Uses --color-primary-accent when not set.",
    },
  },
} as Meta;

const Template: StoryFn<SpinnerProps> = (args) => <Spinner {...args} />;

export const Default = Template.bind({});
Default.args = {
  size: 20,
};

export const CustomColor = Template.bind({});
CustomColor.args = {
  size: 20,
  color: "var(--color-blue-mid)",
};
