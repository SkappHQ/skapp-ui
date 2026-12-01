import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import MultiSelectSearch, { OptionType } from "./MultiSelectSearch";

const meta: Meta<typeof MultiSelectSearch> = {
  title: "Components/Molecules/MultiSelectSearch",
  component: MultiSelectSearch,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "MultiSelectSearch is a flexible search component that supports both single and multi-select functionality. It includes dropdown options, custom chip rendering, search filtering, and comprehensive keyboard navigation. The component can be controlled or uncontrolled and supports external option management.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    options: {
      description: "Array of selectable options with id and label properties",
      control: { type: "object" },
    },
    selectedOptions: {
      description: "Controlled selected options array (for external state management)",
      control: { type: "object" },
    },
    placeholder: {
      description: "Placeholder text shown when no options are selected",
      control: { type: "text" },
    },
    isMultiSelect: {
      description: "Enable multi-select mode (true) or single-select mode (false)",
      control: { type: "boolean" },
    },
    showDropdown: {
      description: "Show dropdown with options when typing",
      control: { type: "boolean" },
    },
    clearSearchOnSelect: {
      description: "Clear search text after selecting an option",
      control: { type: "boolean" },
    },
    emptyResultsMessage: {
      description: "Message shown when no search results are found",
      control: { type: "text" },
    },
    onOptionSelect: {
      description: "Callback fired when options are selected/deselected",
      action: "optionSelected",
    },
    onSearchChange: {
      description: "Callback fired when search text changes",
      action: "searchChanged",
    },
  },
};

export default meta;
type Story = StoryObj<typeof MultiSelectSearch>;

const sampleOptions: OptionType[] = [
  { id: "apple", label: "Apple" },
  { id: "banana", label: "Banana" },
  { id: "cherry", label: "Cherry" },
  { id: "date", label: "Date" },
  { id: "elderberry", label: "Elderberry" },
  { id: "fig", label: "Fig" },
  { id: "grape", label: "Grape" },
];

export const Default: Story = {
  args: {
    options: sampleOptions,
    placeholder: "Search and select options...",
    isMultiSelect: true,
    showDropdown: true,
    clearSearchOnSelect: true,
    emptyResultsMessage: "No options found",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default MultiSelectSearch with dropdown enabled. Type to filter options and click to select multiple items. Selected items appear as chips.",
      },
    },
  },
};

export const SingleSelect: Story = {
  args: {
    options: sampleOptions,
    placeholder: "Search and select one option...",
    isMultiSelect: false,
    showDropdown: true,
    clearSearchOnSelect: true,
    emptyResultsMessage: "No options found",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Single-select mode where only one option can be selected at a time. Previous selection is replaced when a new option is chosen.",
      },
    },
  },
};

export const WithoutDropdown: Story = {
  args: {
    options: [],
    placeholder: "Search without dropdown options...",
    isMultiSelect: true,
    showDropdown: false,
    clearSearchOnSelect: false,
    emptyResultsMessage: "No options found",
  },
  parameters: {
    docs: {
      description: {
        story:
          "MultiSelectSearch without dropdown functionality. Useful when options are handled externally (like search results displayed elsewhere).",
      },
    },
  },
};

export const ControlledState: Story = {
  render: (args) => {
    const [selectedOptions, setSelectedOptions] = useState<OptionType[]>([
      { id: "apple", label: "Apple" },
      { id: "cherry", label: "Cherry" },
    ]);
    const [searchText, setSearchText] = useState<string>("");

    return (
      <div className="space-y-4">
        <div className="rounded border p-4 bg-gray-50">
          <h3 className="text-sm font-medium text-gray-700 mb-2">
            Current State:
          </h3>
          <p className="text-sm text-gray-600">
            Selected: {selectedOptions.map(opt => opt.label).join(", ") || "None"}
          </p>
          <p className="text-sm text-gray-600">
            Search: "{searchText}"
          </p>
        </div>
        <MultiSelectSearch
          {...args}
          selectedOptions={selectedOptions}
          onOptionSelect={setSelectedOptions}
          onSearchChange={setSearchText}
        />
      </div>
    );
  },
  args: {
    options: sampleOptions,
    placeholder: "Controlled component example...",
    isMultiSelect: true,
    showDropdown: true,
    clearSearchOnSelect: false,
    emptyResultsMessage: "No options found",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Controlled component example where selected options and search text are managed externally. Shows how to use selectedOptions, onOptionSelect, and onSearchChange props.",
      },
    },
  },
};

export const CustomChipRendering: Story = {
  render: (args) => {
    const [selectedOptions, setSelectedOptions] = useState<OptionType[]>([]);

    return (
      <MultiSelectSearch
        {...args}
        selectedOptions={selectedOptions}
        onOptionSelect={setSelectedOptions}
        renderCustomChip={(option, onRemove) => (
          <div className="flex items-center gap-1 rounded-lg bg-blue-100 border border-blue-200 px-3 py-1 text-sm">
            <span className="text-blue-800 font-medium">🍎 {option.label}</span>
            <button
              type="button"
              onClick={onRemove}
              className="flex h-4 w-4 items-center justify-center rounded-full text-blue-600 hover:bg-blue-200"
              aria-label={`Remove ${option.label}`}
            >
              ×
            </button>
          </div>
        )}
      />
    );
  },
  args: {
    options: sampleOptions,
    placeholder: "Custom chip styling...",
    isMultiSelect: true,
    showDropdown: true,
    clearSearchOnSelect: true,
    emptyResultsMessage: "No options found",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Custom chip rendering using the renderCustomChip prop. Allows complete control over how selected options are displayed as chips.",
      },
    },
  },
};

export const WithEmptyState: Story = {
  args: {
    options: [],
    placeholder: "Search with no available options...",
    isMultiSelect: true,
    showDropdown: true,
    clearSearchOnSelect: true,
    emptyResultsMessage: "No matching items found. Try a different search term.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Shows empty state behavior when no options are provided or when search returns no results. The emptyResultsMessage prop controls the displayed message.",
      },
    },
  },
};

export const AccessibilityFeatures: Story = {
  args: {
    options: sampleOptions,
    placeholder: "Accessible search component...",
    isMultiSelect: true,
    showDropdown: true,
    clearSearchOnSelect: true,
    emptyResultsMessage: "No options found",
    ariaLabel: "Fruit selection search",
    searchInputId: "fruit-search",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates accessibility features including ariaLabel, searchInputId, and built-in keyboard navigation. Supports arrow keys, Enter, Escape, and Backspace for chip removal.",
      },
    },
  },
};

export const KeyboardNavigation: Story = {
  args: {
    options: sampleOptions,
    placeholder: "Try keyboard navigation (Arrow keys, Enter, Escape, Backspace)...",
    isMultiSelect: true,
    showDropdown: true,
    clearSearchOnSelect: false,
    emptyResultsMessage: "No options found",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Test keyboard navigation features: Use Arrow Up/Down to navigate dropdown options, Enter/Space to select, Escape to clear, and Backspace to remove the last selected chip.",
      },
    },
  },
};
