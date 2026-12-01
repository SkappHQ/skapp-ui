import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import ColorPickerDropdown, { ColorPickerOption } from "./ColorPickerDropdown";

const meta: Meta<typeof ColorPickerDropdown> = {
  title: "Components/Molecules/ColorPickerDropdown",
  component: ColorPickerDropdown,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A color picker dropdown component that works like a regular dropdown but specifically for selecting colors. Features keyboard navigation, accessibility support, and a clean grid layout.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
      description: "Label text for the color picker",
    },
    placeholder: {
      control: { type: "text" },
      description: "Placeholder text when no color is selected",
    },
    disabled: {
      control: { type: "boolean" },
      description: "Whether the color picker is disabled",
    },
    required: {
      control: { type: "boolean" },
      description: "Whether the color picker is required",
    },
    popupAlignment: {
      control: { type: "select" },
      options: ["left", "right", "center"],
      description: "Alignment of the color picker popup",
    },
    onChange: {
      action: "colorChanged",
      description: "Callback fired when a color is selected",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultColors: ColorPickerOption[] = [
  {
    id: "purple",
    name: "Purple",
    value: "purple",
    color: "#8B5CF6",
  },
  {
    id: "magenta",
    name: "Magenta",
    value: "magenta",
    color: "#EC4899",
  },
  {
    id: "indigo",
    name: "Indigo",
    value: "indigo",
    color: "#6366F1",
  },
  {
    id: "aqua",
    name: "Aqua",
    value: "aqua",
    color: "#06B6D4",
  },
  {
    id: "pink",
    name: "Pink",
    value: "pink",
    color: "#F472B6",
  },
  {
    id: "slate",
    name: "Slate",
    value: "slate",
    color: "#64748B",
  },
  {
    id: "lemon",
    name: "Lemon",
    value: "lemon",
    color: "#EAB308",
  },
  {
    id: "sand",
    name: "Sand",
    value: "sand",
    color: "#D97706",
  },
  {
    id: "mint",
    name: "Mint",
    value: "mint",
    color: "#10B981",
  },
  {
    id: "peach",
    name: "Peach",
    value: "peach",
    color: "#F97316",
  },
];

export const Default: Story = {
  render: (args) => {
    const [selectedColor, setSelectedColor] =
      useState<ColorPickerOption | null>(null);

    return (
      <div className="w-96 p-6">
        <ColorPickerDropdown
          {...args}
          value={selectedColor}
          onChange={setSelectedColor}
        />
        <div className="mt-4 text-sm text-gray-600">
          <p>
            💡 <strong>Try this:</strong> Select a color to see how the
            placeholder gets replaced with the color name and swatch.
          </p>
        </div>
      </div>
    );
  },
  args: {
    label: "Project Color",
    placeholder: "Choose a color",
    colors: defaultColors,
  },
};

export const WithoutLabel: Story = {
  render: (args) => (
    <div className="w-96 p-6">
      <ColorPickerDropdown {...args} />
    </div>
  ),
  args: {
    placeholder: "Choose a color",
    colors: defaultColors,
    onChange: (color: ColorPickerOption | null) => {
      if (color) {
        alert(`Selected: ${color.name}`);
      }
    },
  },
};

export const Required: Story = {
  render: (args) => (
    <div className="w-96 p-6">
      <ColorPickerDropdown {...args} />
    </div>
  ),
  args: {
    label: "Project Color",
    placeholder: "Choose a color",
    required: true,
    colors: defaultColors,
    onChange: (color: ColorPickerOption | null) => {
      if (color) {
        alert(`Selected: ${color.name}`);
      }
    },
  },
};

export const Disabled: Story = {
  render: (args) => (
    <div className="w-96 p-6">
      <ColorPickerDropdown {...args} />
    </div>
  ),
  args: {
    label: "Project Color",
    placeholder: "Choose a color",
    disabled: true,
    colors: defaultColors,
    onChange: (color: ColorPickerOption | null) => {
      if (color) {
        alert(`Selected: ${color.name}`);
      }
    },
  },
};

export const RightAligned: Story = {
  render: (args) => (
    <div className="w-96 p-6">
      <ColorPickerDropdown {...args} />
    </div>
  ),
  args: {
    label: "Project Color",
    placeholder: "Choose a color",
    popupAlignment: "right",
    colors: defaultColors,
    onChange: (color: ColorPickerOption | null) => {
      if (color) {
        alert(`Selected: ${color.name}`);
      }
    },
  },
};

export const CenterAligned: Story = {
  render: (args) => (
    <div className="w-96 p-6">
      <ColorPickerDropdown {...args} />
    </div>
  ),
  args: {
    label: "Project Color",
    placeholder: "Choose a color",
    popupAlignment: "center",
    colors: defaultColors,
    onChange: (color: ColorPickerOption | null) => {
      if (color) {
        alert(`Selected: ${color.name}`);
      }
    },
  },
};

export const FewColors: Story = {
  render: (args) => (
    <div className="w-96 p-6">
      <ColorPickerDropdown {...args} />
    </div>
  ),
  args: {
    label: "Simple Colors",
    placeholder: "Choose a color",
    colors: defaultColors.slice(0, 3),
    onChange: (color: ColorPickerOption | null) => {
      if (color) {
        alert(`Selected: ${color.name}`);
      }
    },
  },
};

export const NoColors: Story = {
  render: (args) => (
    <div className="w-96 p-6">
      <ColorPickerDropdown {...args} />
    </div>
  ),
  args: {
    label: "No Colors",
    placeholder: "Choose a color",
    colors: [],
    onChange: (color: ColorPickerOption | null) => {
      if (color) {
        alert(`Selected: ${color.name}`);
      }
    },
  },
};

export const WithPreselectedColor: Story = {
  render: (args) => {
    const [selectedColor, setSelectedColor] =
      useState<ColorPickerOption | null>(defaultColors[2]); // Pre-select Indigo

    return (
      <div className="w-96 p-6">
        <ColorPickerDropdown
          {...args}
          value={selectedColor}
          onChange={setSelectedColor}
        />
        <div className="mt-4 text-sm text-gray-600">
          <p>
            This example starts with a pre-selected color. Notice how the
            placeholder is hidden and the selected color is displayed instead.
          </p>
        </div>
      </div>
    );
  },
  args: {
    label: "Project Color",
    placeholder: "Choose a color",
    colors: defaultColors,
  },
};

export const PlaceholderVsSelected: Story = {
  render: () => {
    return (
      <div className="max-w-2xl space-y-8 p-6">
        <div>
          <h3 className="mb-3 text-lg font-semibold">
            Placeholder vs Selected State
          </h3>
          <p className="mb-6 text-sm text-gray-600">
            Compare the appearance when no color is selected (placeholder
            visible) vs when a color is selected (placeholder hidden, color
            displayed).
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <h4 className="font-medium text-gray-700">
              Before Selection (Placeholder)
            </h4>
            <ColorPickerDropdown
              label="Project Color"
              placeholder="Choose a color"
              colors={defaultColors}
              value={null}
              onChange={() => {}}
            />
            <p className="text-xs text-gray-500">
              Shows placeholder text when no color is selected
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-gray-700">
              After Selection (Color Display)
            </h4>
            <ColorPickerDropdown
              label="Project Color"
              placeholder="Choose a color"
              colors={defaultColors}
              value={defaultColors[0]} // Pre-select purple
              onChange={() => {}}
            />
            <p className="text-xs text-gray-500">
              Shows selected color name and swatch, hiding placeholder
            </p>
          </div>
        </div>
      </div>
    );
  },
};

export const Interactive: Story = {
  render: () => {
    const [selectedColor, setSelectedColor] =
      useState<ColorPickerOption | null>(null);

    return (
      <div className="w-96 space-y-6 p-6">
        <div>
          <h3 className="mb-3 text-lg font-semibold">
            Interactive Color Picker Demo
          </h3>
          <p className="mb-4 text-sm text-gray-600">
            Notice how the placeholder "Choose a color" is replaced with the
            selected color and its name when you make a selection.
          </p>
        </div>

        <ColorPickerDropdown
          label="Project Color"
          placeholder="Choose a color"
          colors={defaultColors}
          value={selectedColor}
          onChange={setSelectedColor}
        />

        <div className="rounded-lg border bg-gray-50 p-4">
          <h4 className="mb-2 font-medium">Current State:</h4>
          {selectedColor ? (
            <div className="flex items-center gap-3">
              <div
                className="size-6 rounded-full border"
                style={{ backgroundColor: selectedColor.color }}
              />
              <div>
                <span className="font-medium">{selectedColor.name}</span>
                <span className="ml-2 text-gray-500">
                  ({selectedColor.color})
                </span>
              </div>
            </div>
          ) : (
            <span className="text-gray-500 italic">
              No color selected - placeholder is visible
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSelectedColor(null)}
          className="rounded bg-gray-100 px-4 py-2 text-sm transition-colors hover:bg-gray-200"
        >
          Clear Selection (Show Placeholder Again)
        </button>
      </div>
    );
  },
};

export const CustomStyling: Story = {
  render: (args) => (
    <div className="w-96 p-6">
      <ColorPickerDropdown {...args} />
    </div>
  ),
  args: {
    label: "Custom Styled",
    placeholder: "Choose a color",
    colors: defaultColors,
    className: "max-w-sm",
    triggerClassName: "border-2 border-blue-300",
    dropdownClassName: "border-2 border-blue-200",
    colorClassName: "hover:scale-125",
    onChange: (color: ColorPickerOption | null) => {
      if (color) {
        alert(`Selected: ${color.name}`);
      }
    },
  },
};

export const AccessibilityFeatures: Story = {
  render: (args) => (
    <div className="w-96 p-6">
      <ColorPickerDropdown {...args} />
    </div>
  ),
  args: {
    label: "Accessible Color Picker",
    placeholder: "Choose a color",
    colors: defaultColors,
    ariaLabel: "Select project color",
    required: true,
    screenReaderTexts: {
      dropdownButton: "Open color picker",
      dropdownButtonExpanded: "Color picker expanded",
      dropdownButtonCollapsed: "Color picker collapsed",
      colorSelected: "color selected",
      useArrowKeys: "Use arrow keys to navigate colors",
      pressEnterToSelect: "Press Enter to select",
      pressEscapeToClose: "Press Escape to close",
    },
    onChange: (color: ColorPickerOption | null) => {
      if (color) {
        alert(`Selected: ${color.name}`);
      }
    },
  },
};
