import React from "react";
import { Meta, StoryFn } from "@storybook/react";
import Spinner from "./Spinner";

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
        "CSS colour of the spinner. Uses the theme accent colour when not set.",
    },
  },
} as Meta;

const Template: StoryFn<{ size?: number; color?: string }> = (args) => (
  <Spinner {...args} />
);

export const Default = Template.bind({});
Default.args = {
  size: 20,
};
