import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import ColorSelector, { ColorOption } from "./ColorSelector";

const meta: Meta<typeof ColorSelector> = {
  title: "Components/Molecules/ColorSelector",
  component: ColorSelector,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A color selector component that allows users to choose from a predefined set of colors. Features tooltip support, accessibility, and controlled/uncontrolled modes.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Label text for the color selector",
    },
    caption: {
      control: { type: "text" },
      description: "Caption text displayed below the color options",
    },
    tooltipContent: {
      control: { type: "text" },
      description: "Content to display in the tooltip",
    },
    tooltipPosition: {
      control: { type: "select" },
      options: ["top", "bottom", "left", "right"],
      description: "Position of the tooltip relative to the info icon",
    },
    selectedColorId: {
      control: { type: "text" },
      description: "ID of the selected color (controlled mode)",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the color selector is disabled",
    },
    required: {
      control: { type: "boolean" },
      description: "Whether the color selector is required",
    },
    onColorChange: {
      action: "colorChanged",
      description: "Callback fired when a color is selected",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "Color",
    caption: "Select a color for your project",
    onColorChange: (color: ColorOption) => {
      alert(`Color changed to: ${color.name}`);
    },
    colors: [
      {
        id: "lavender",
        name: "Lavender",
        value: "lavender",
        color: "#de7cff",
      },
      { id: "pink", name: "Pink", value: "pink", color: "#14b8a6" },
      { id: "apricot", name: "Apricot", value: "apricot", color: "#fde047" },
      {
        id: "sunshine",
        name: "Sunshine",
        value: "sunshine",
        color: "#ff9f40",
      },
      { id: "teal", name: "Teal", value: "teal", color: "#ea5da3" },
      { id: "sky", name: "Sky", value: "sky", color: "#60a5fa" },
      { id: "gold", name: "Gold", value: "gold", color: "#9366fd" },
      { id: "coral", name: "Coral", value: "coral", color: "#b55253" },
      { id: "slate", name: "Slate", value: "slate", color: "#84cc16" },
      { id: "lime", name: "Lime", value: "lime", color: "#83a0a0" },
      {
        id: "rosewood",
        name: "Rosewood",
        value: "rosewood",
        color: "#ff3e3e",
      },
      { id: "indigo", name: "Indigo", value: "indigo", color: "#eab308" },
    ],
  },
};

export const WithTooltip: Story = {
  args: {
    label: "Project Color",
    caption: "Choose a color that represents your project",
    tooltipContent:
      "This color will be used throughout your project interface and can be changed later if needed.",
    tooltipPosition: "top",
    onColorChange: (color: ColorOption) => {
      alert(`Color changed to: ${color.name}`);
    },
    colors: [
      {
        id: "lavender",
        name: "Lavender",
        value: "lavender",
        color: "#de7cff",
      },
      { id: "pink", name: "Pink", value: "pink", color: "#14b8a6" },
      { id: "apricot", name: "Apricot", value: "apricot", color: "#fde047" },
      {
        id: "sunshine",
        name: "Sunshine",
        value: "sunshine",
        color: "#ff9f40",
      },
      { id: "teal", name: "Teal", value: "teal", color: "#ea5da3" },
      { id: "sky", name: "Sky", value: "sky", color: "#60a5fa" },
      { id: "gold", name: "Gold", value: "gold", color: "#9366fd" },
      { id: "coral", name: "Coral", value: "coral", color: "#b55253" },
      { id: "slate", name: "Slate", value: "slate", color: "#84cc16" },
      { id: "lime", name: "Lime", value: "lime", color: "#83a0a0" },
      {
        id: "rosewood",
        name: "Rosewood",
        value: "rosewood",
        color: "#ff3e3e",
      },
      { id: "indigo", name: "Indigo", value: "indigo", color: "#eab308" },
    ],
  },
};

export const Required: Story = {
  args: {
    label: "Color",
    caption: "This field is required",
    required: true,
    tooltipContent: "Please select a color to continue",
    onColorChange: (color: ColorOption) => {
      alert(`Color changed to: ${color.name}`);
    },
    colors: [
      {
        id: "lavender",
        name: "Lavender",
        value: "lavender",
        color: "#de7cff",
      },
      { id: "pink", name: "Pink", value: "pink", color: "#14b8a6" },
      { id: "apricot", name: "Apricot", value: "apricot", color: "#fde047" },
      {
        id: "sunshine",
        name: "Sunshine",
        value: "sunshine",
        color: "#ff9f40",
      },
      { id: "teal", name: "Teal", value: "teal", color: "#ea5da3" },
      { id: "sky", name: "Sky", value: "sky", color: "#60a5fa" },
      { id: "gold", name: "Gold", value: "gold", color: "#9366fd" },
      { id: "coral", name: "Coral", value: "coral", color: "#b55253" },
      { id: "slate", name: "Slate", value: "slate", color: "#84cc16" },
      { id: "lime", name: "Lime", value: "lime", color: "#83a0a0" },
      {
        id: "rosewood",
        name: "Rosewood",
        value: "rosewood",
        color: "#ff3e3e",
      },
      { id: "indigo", name: "Indigo", value: "indigo", color: "#eab308" },
    ],
  },
};

export const Disabled: Story = {
  args: {
    label: "Color",
    caption: "Color selection is currently disabled",
    disabled: true,
    selectedColorId: "lavender",
    onColorChange: (color: ColorOption) => {
      alert(`Color changed to: ${color.name}`);
    },
    colors: [
      {
        id: "lavender",
        name: "Lavender",
        value: "lavender",
        color: "#de7cff",
      },
      { id: "pink", name: "Pink", value: "pink", color: "#14b8a6" },
      { id: "apricot", name: "Apricot", value: "apricot", color: "#fde047" },
      {
        id: "sunshine",
        name: "Sunshine",
        value: "sunshine",
        color: "#ff9f40",
      },
      { id: "teal", name: "Teal", value: "teal", color: "#ea5da3" },
      { id: "sky", name: "Sky", value: "sky", color: "#60a5fa" },
      { id: "gold", name: "Gold", value: "gold", color: "#9366fd" },
      { id: "coral", name: "Coral", value: "coral", color: "#b55253" },
      { id: "slate", name: "Slate", value: "slate", color: "#84cc16" },
      { id: "lime", name: "Lime", value: "lime", color: "#83a0a0" },
      {
        id: "rosewood",
        name: "Rosewood",
        value: "rosewood",
        color: "#ff3e3e",
      },
      { id: "indigo", name: "Indigo", value: "indigo", color: "#eab308" },
    ],
  },
};

export const ControlledMode: Story = {
  render: (args) => {
    const [selectedColorId, setSelectedColorId] = useState<string>("teal");

    const handleColorChange = (color: ColorOption) => {
      setSelectedColorId(color.id);
      alert(`Color changed to: ${color.name}`);
    };

    return (
      <div className="space-y-4">
        <ColorSelector
          {...args}
          selectedColorId={selectedColorId}
          onColorChange={handleColorChange}
        />
        <div className="text-secondary-text text-sm">
          Selected color ID: <strong>{selectedColorId}</strong>
        </div>
      </div>
    );
  },
  args: {
    label: "Controlled Color Selector",
    caption: "This color selector is controlled by external state",
    tooltipContent: "The selected color is managed by the parent component",
    colors: [
      {
        id: "lavender",
        name: "Lavender",
        value: "lavender",
        color: "#de7cff",
      },
      { id: "pink", name: "Pink", value: "pink", color: "#14b8a6" },
      { id: "apricot", name: "Apricot", value: "apricot", color: "#fde047" },
      {
        id: "sunshine",
        name: "Sunshine",
        value: "sunshine",
        color: "#ff9f40",
      },
      { id: "teal", name: "Teal", value: "teal", color: "#ea5da3" },
      { id: "sky", name: "Sky", value: "sky", color: "#60a5fa" },
      { id: "gold", name: "Gold", value: "gold", color: "#9366fd" },
      { id: "coral", name: "Coral", value: "coral", color: "#b55253" },
      { id: "slate", name: "Slate", value: "slate", color: "#84cc16" },
      { id: "lime", name: "Lime", value: "lime", color: "#83a0a0" },
      {
        id: "rosewood",
        name: "Rosewood",
        value: "rosewood",
        color: "#ff3e3e",
      },
      { id: "indigo", name: "Indigo", value: "indigo", color: "#eab308" },
    ],
  },
};

export const CustomColors: Story = {
  args: {
    label: "Custom Colors",
    caption: "Using a custom set of colors",
    colors: [
      { id: "red", name: "Red", value: "#ef4444", color: "#ef4444" },
      {
        id: "orange",
        name: "Orange",
        value: "#f97316",
        color: "#f97316",
      },
      {
        id: "yellow",
        name: "Yellow",
        value: "#eab308",
        color: "#eab308",
      },
      { id: "green", name: "Green", value: "#22c55e", color: "#22c55e" },
      { id: "blue", name: "Blue", value: "#3b82f6", color: "#3b82f6" },
      {
        id: "purple",
        name: "Purple",
        value: "#a855f7",
        color: "#a855f7",
      },
    ],
    onColorChange: (color: ColorOption) => {
      alert(`Color changed to: ${color.name}`);
    },
  },
};
