import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import TruncatedText from "./TruncatedText";

const meta: Meta<typeof TruncatedText> = {
  title: "Components/Atoms/TruncatedText",
  component: TruncatedText,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    text: {
      description: "The text content to display",
      control: { type: "text" },
    },
    uniqueKey: {
      description: "Unique key for managing expanded state",
      control: { type: "text" },
    },
    maxLines: {
      description: "Maximum number of lines before truncation",
      control: { type: "number" },
    },
    className: {
      description: "Custom class name for the text",
      control: { type: "text" },
    },
    readMoreText: {
      description: "Custom text for read more button",
      control: { type: "text" },
    },
    readLessText: {
      description: "Custom text for read less button",
      control: { type: "text" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const longText =
  "This is a very long text that contains multiple sentences and should span several lines when displayed in the component. The text is intentionally verbose to demonstrate the three-line truncation functionality that has been implemented. This should trigger the read more button to appear when the content exceeds three lines of text in the user interface. The truncation will occur after exactly three lines, providing a clean and consistent user experience.";

export const Default: Story = {
  args: {
    text: longText,
    uniqueKey: "default-text",
  },
  render: (args) => (
    <div style={{ width: "400px" }}>
      <TruncatedText {...args} />
    </div>
  ),
};

export const ShortText: Story = {
  args: {
    text: "This is a short text that won't trigger truncation.",
    uniqueKey: "short-text",
  },
  render: (args) => (
    <div style={{ width: "400px" }}>
      <TruncatedText {...args} />
    </div>
  ),
};

export const CustomMaxLines: Story = {
  args: {
    text: longText,
    uniqueKey: "custom-max-lines",
    maxLines: 2,
  },
  render: (args) => (
    <div style={{ width: "400px" }}>
      <TruncatedText {...args} />
    </div>
  ),
};

export const CustomButtonText: Story = {
  args: {
    text: longText,
    uniqueKey: "custom-button-text",
    readMoreText: "Show more",
    readLessText: "Show less",
  },
  render: (args) => (
    <div style={{ width: "400px" }}>
      <TruncatedText {...args} />
    </div>
  ),
};
