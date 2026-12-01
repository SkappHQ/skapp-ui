import React from "react";
import { Meta, StoryFn } from "@storybook/react";
import Label, { LabelProps } from "./Label";

export default {
  title: "Components/Atoms/Label",
  component: Label,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A simple reusable Label component with customizable colors for displaying tags, chips, or labels.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      description: "The content to display inside the label",
      defaultValue: "Chip",
    },
    backgroundColor: {
      control: "text",
      description: "Background color class",
      defaultValue: "bg-label-bg-purple",
    },
    textColor: {
      control: "text",
      description: "Text color class",
      defaultValue: "text-label-text-purple",
    },
    className: {
      control: "text",
      description: "Additional CSS classes for custom styling",
    },
  },
} as Meta<LabelProps>;

const Template: StoryFn<LabelProps> = (args) => <Label {...args} />;

export const Default = Template.bind({});
Default.args = {
  id: "default-label",
  tabIndex: 0,
  children: "Chip",
  backgroundColor: "bg-label-bg-purple",
  textColor: "text-label-text-purple",
};

export const Purple = Template.bind({});
Purple.args = {
  children: "Chip",
  backgroundColor: "bg-label-bg-purple",
  textColor: "text-label-text-purple",
};

export const Slate = Template.bind({});
Slate.args = {
  children: "Chip",
  backgroundColor: "bg-label-bg-slate",
  textColor: "text-label-text-slate",
};

export const Mint = Template.bind({});
Mint.args = {
  children: "Chip",
  backgroundColor: "bg-label-bg-mint",
  textColor: "text-label-text-mint",
};

export const Lemon = Template.bind({});
Lemon.args = {
  children: "Chip",
  backgroundColor: "bg-label-bg-lemon",
  textColor: "text-label-text-lemon",
};

export const Sand = Template.bind({});
Sand.args = {
  children: "Chip",
  backgroundColor: "bg-label-bg-sand",
  textColor: "text-label-text-sand",
};

export const Magenta = Template.bind({});
Magenta.args = {
  children: "Chip",
  backgroundColor: "bg-label-bg-magenta",
  textColor: "text-label-text-magenta",
};

export const Indigo = Template.bind({});
Indigo.args = {
  children: "Chip",
  backgroundColor: "bg-label-bg-indigo",
  textColor: "text-label-text-indigo",
};

export const Aqua = Template.bind({});
Aqua.args = {
  children: "Chip",
  backgroundColor: "bg-label-bg-aqua",
  textColor: "text-label-text-aqua",
};

export const Peach = Template.bind({});
Peach.args = {
  children: "Chip",
  backgroundColor: "bg-label-bg-peach",
  textColor: "text-label-text-peach",
};

export const UsingLabelComponent: StoryFn<LabelProps> = () => (
  <div className="relative h-80 w-40 overflow-hidden rounded-[5px] border border-purple-600">
    <Label
      className="absolute top-[20px] left-[20px]"
      backgroundColor="bg-label-bg-purple"
      textColor="text-text-label-text-purple"
    >
      Chip
    </Label>
    <Label
      className="absolute top-[20px] left-[97px]"
      backgroundColor="bg-label-bg-slate"
      textColor="text-text-label-text-slate"
    >
      Chip
    </Label>
    <Label
      className="absolute top-[66px] left-[97px]"
      backgroundColor="bg-label-bg-mint"
      textColor="text-text-label-text-mint"
    >
      Chip
    </Label>
    <Label
      className="absolute top-[112px] left-[97px]"
      backgroundColor="bg-label-bg-lemon"
      textColor="text-text-label-text-lemon"
    >
      Chip
    </Label>
    <Label
      className="absolute top-[158px] left-[97px]"
      backgroundColor="bg-label-bg-sand"
      textColor="text-text-label-text-sand"
    >
      Chip
    </Label>
    <Label
      className="absolute top-[66px] left-[20px]"
      backgroundColor="bg-label-bg-magenta"
      textColor="text-text-label-text-magenta"
    >
      Chip
    </Label>
    <Label
      className="absolute top-[112px] left-[20px]"
      backgroundColor="bg-label-bg-purple"
      textColor="text-text-label-text-indigo"
    >
      Chip
    </Label>
    <Label
      className="absolute top-[158px] left-[20px]"
      backgroundColor="bg-label-bg-aqua"
      textColor="text-text-label-text-aqua"
    >
      Chip
    </Label>
    <Label
      className="absolute top-[204px] left-[20px]"
      backgroundColor="bg-label-bg-peach"
      textColor="text-text-label-text-peach"
    >
      Chip
    </Label>
  </div>
);

UsingLabelComponent.parameters = {
  docs: {
    description: {
      story:
        "Shows the exact same layout as the provided example, but using the Label component with absolute positioning.",
    },
  },
};
