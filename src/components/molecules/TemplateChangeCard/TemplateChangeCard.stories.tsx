import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import TemplateChangeCard from "./TemplateChangeCard";
import { storyBanner, storyProjectIcons } from "../../../assets/stories";

const meta: Meta<typeof TemplateChangeCard> = {
  title: "Components/Molecules/TemplateChangeCard",
  component: TemplateChangeCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    templateName: {
      control: "text",
      description: "The name of the template",
    },
    templateIcon: {
      control: "text",
      description: "URL for the template icon",
    },
    description: {
      control: "text",
      description: "Description of the template",
    },
    onChangeTemplate: {
      action: "change-template-clicked",
      description: "Callback when change template button is clicked",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    templateName: "Kanban board",
    templateIcon: storyProjectIcons[0],
    buttonText: "Change template",
    templatePreview: storyBanner,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrer urna. Pellentesque sit amet luna jitun",
    onChangeTemplate: () => console.log("Change template clicked"),
  },
  decorators: [
    (Story) => (
      <div className="w-full">
        <Story />
      </div>
    ),
  ],
};
