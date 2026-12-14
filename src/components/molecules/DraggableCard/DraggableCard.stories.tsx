import React from "react";
import { DndContext } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "storybook/test";
import DraggableCard from "./DraggableCard";

const ariaLabels = {
  dragHandle: "Drag to reorder the card",
  delete: "Delete card",
};

const meta: Meta<typeof DraggableCard> = {
  title: "Components/Molecules/DraggableCard",
  component: DraggableCard,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "A bordered card with a drag handle on the left and a delete button on the right. It must sit inside a dnd-kit `DndContext` and `SortableContext`, which own the order.",
      },
    },
  },
  argTypes: {
    id: { control: "text", description: "Unique id of the card" },
    children: { control: false, description: "Content of the card" },
    isDraggable: {
      control: "boolean",
      description: "Whether the drag handle is shown",
    },
    isDisabled: {
      control: "boolean",
      description: "Disables the drag handle and the delete button",
    },
    onDelete: {
      action: "deleted",
      description:
        "Called when delete is clicked; without it the button is hidden",
    },
    ariaLabels: {
      control: "object",
      description: "ARIA labels of the drag handle and the delete button",
    },
  },
  args: {
    id: "card-1",
    isDraggable: true,
    isDisabled: false,
    onDelete: fn(),
    ariaLabels,
  },
  decorators: [
    (Story, context) => (
      <DndContext>
        <SortableContext
          items={[context.args.id]}
          strategy={verticalListSortingStrategy}
        >
          <Story />
        </SortableContext>
      </DndContext>
    ),
  ],
  render: (args) => (
    <DraggableCard {...args}>
      <div className="body2 px-4 py-6 text-black">Card content</div>
    </DraggableCard>
  ),
};

export default meta;
type Story = StoryObj<typeof DraggableCard>;

export const Default: Story = {};

export const NotDraggable: Story = { args: { isDraggable: false } };

export const WithoutDelete: Story = { args: { onDelete: undefined } };

export const Disabled: Story = { args: { isDisabled: true } };
