import type { Meta, StoryObj } from "@storybook/react";
import React, { useRef, useState } from "react";
import { SubTaskChip } from "../..";

const meta: Meta<typeof SubTaskChip> = {
  title: "Components/Atoms/SubTaskChip",
  component: SubTaskChip,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "SubTaskChip displays the count of subtasks with an icon. It automatically hides when the count is 0 or less. Used to show subtask information in task cards and other task-related components.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    count: {
      control: { type: "number", min: 0, max: 99 },
      description: "Number of subtasks. Component returns null if count <= 0",
      table: {
        type: { summary: "number" },
      },
    },
    tooltipProps: {
      control: "object",
      description:
        "Props forwarded to the Tooltip shown on hover (e.g. content, position, delay). When omitted, no tooltip is rendered.",
      table: {
        type: { summary: 'Omit<TooltipProps, "children">' },
      },
    },
    isLoading: {
      control: "boolean",
      description:
        "When true, the tooltip content is replaced with a skeleton placeholder (e.g. while the completed-subtask count is loading).",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    iconColor: {
      control: "color",
      description: "Color of the subtask icon (CSS color value or variable)",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "var(--color-secondary-icon)" },
      },
    },
    backgroundColor: {
      control: "text",
      description: "Tailwind background color class for the label",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "bg-gray-100" },
      },
    },
    textColor: {
      control: "text",
      description: "Tailwind text color class for the label",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "text-gray-500" },
      },
    },
    className: {
      control: "text",
      description: "Additional CSS classes for the wrapper div",
      table: {
        type: { summary: "string" },
      },
    },
    iconSize: {
      control: { type: "number", min: 8, max: 32 },
      description: "Size of the icon in pixels (both width and height)",
      table: {
        type: { summary: "number" },
        defaultValue: { summary: "14" },
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof SubTaskChip>;

export const Default: Story = {
  args: {
    count: 3,
    tooltipProps: { content: "3 subtasks" },
  },
  parameters: {
    docs: {
      description: {
        story: "Default SubTaskChip with 3 subtasks and a simple tooltip.",
      },
    },
  },
};

export const WithCustomTooltip: Story = {
  args: {
    count: 5,
    tooltipProps: { content: "5 out of 10 subtasks completed" },
  },
  parameters: {
    docs: {
      description: {
        story:
          "SubTaskChip with a more descriptive tooltip showing progress information.",
      },
    },
  },
};

export const SingleSubTask: Story = {
  args: {
    count: 1,
    tooltipProps: { content: "1 subtask" },
  },
  parameters: {
    docs: {
      description: {
        story: "SubTaskChip displaying a single subtask.",
      },
    },
  },
};

export const ManySubTasks: Story = {
  args: {
    count: 25,
    tooltipProps: { content: "25 subtasks" },
  },
  parameters: {
    docs: {
      description: {
        story:
          "SubTaskChip with a large number of subtasks to demonstrate how it handles double-digit numbers.",
      },
    },
  },
};

export const CustomColors: Story = {
  args: {
    count: 7,
    tooltipProps: { content: "7 subtasks" },
    backgroundColor: "bg-blue-100",
    textColor: "text-blue-700",
    iconColor: "#3b82f6",
  },
  parameters: {
    docs: {
      description: {
        story:
          "SubTaskChip with custom blue color scheme for both the background, text, and icon.",
      },
    },
  },
};

export const NoCount: Story = {
  args: {
    count: 0,
    tooltipProps: { content: "No subtasks" },
  },
  parameters: {
    docs: {
      description: {
        story:
          "When count is 0 or less, the component returns null and nothing is rendered. This story will appear empty.",
      },
    },
  },
};

export const Accessibility: Story = {
  args: {
    count: 5,
    tooltipProps: { content: "5 subtasks - Press Enter to view details" },
    subTaskChipTabIndex: 1,
  },
  parameters: {
    docs: {
      description: {
        story:
          "SubTaskChip with tabIndex set to 1, making it focusable and accessible via keyboard navigation. Users can tab to this element and interact with it using keyboard controls.",
      },
    },
  },
};

export const Loading: Story = {
  args: {
    count: 5,
    tooltipProps: { content: "3 out of 5 completed" },
    isLoading: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "When `isLoading` is true, the tooltip content is replaced with a skeleton placeholder while the completed-subtask count is being fetched. Hover the chip to see the skeleton.",
      },
    },
  },
};

export const LoadingThenContent: Story = {
  args: {
    count: 5,
  },
  render: (args) => {
    const [isLoading, setIsLoading] = useState(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleHover = () => {
      setIsLoading(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setIsLoading(false), 2000);
    };

    const handleHoverEnd = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setIsLoading(false);
    };

    return (
      <SubTaskChip
        {...args}
        isLoading={isLoading}
        tooltipProps={{ content: "3 out of 5 completed" }}
        onHover={handleHover}
        onHoverEnd={handleHoverEnd}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Hover the chip: the tooltip first shows a skeleton while the count is 'loading', then reveals '3 out of 5 completed' after ~2 seconds. Re-hover to replay.",
      },
    },
  },
};
