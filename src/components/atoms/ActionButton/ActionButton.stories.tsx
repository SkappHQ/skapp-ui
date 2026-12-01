import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import ActionButton from "./ActionButton";
import { EnterIcon } from "../../../icons";

const meta: Meta<typeof ActionButton> = {
  title: "Components/Atoms/ActionButton",
  component: ActionButton,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `A compact action button component designed for submitting actions or triggering events.`,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    icon: {
      control: false,
      description: "Icon element to display in the button",
    },
    onClick: {
      action: "clicked",
      description: "Function called when button is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: <EnterIcon />,
    "aria-label": "Submit action",
    onClick: () => {
      alert("ActionButton clicked!");
      fn()();
    },
  },
};
