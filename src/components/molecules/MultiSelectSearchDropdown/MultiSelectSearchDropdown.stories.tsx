import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { SearchIcon } from "../../../icons";
import MultiSelectSearchDropdown, {
  MultiSelectSearchDropdownOption,
  MultiSelectSearchDropdownProps,
} from "./MultiSelectSearchDropdown";

/**
 * The parent owns the singular/plural wording. These stories keep the plural form in
 * `texts.selectedCount` and the singular form alongside it, picking between them by count —
 * standing in for the plural rules an app would get from its i18n library
 */
type StoryProps = MultiSelectSearchDropdownProps & {
  selectedCountOne: string;
};

const makeItems = (count: number): MultiSelectSearchDropdownOption[] =>
  Array.from({ length: count }, (_, index) => ({
    value: `item-${index + 1}`,
    label: `Item ${index + 1}`,
  }));

const ControlledDropdown = ({
  selectedValues: initialSelectedValues = [],
  options,
  onChange,
  onSearchChange,
  texts,
  selectedCountOne,
  ...rest
}: StoryProps) => {
  const [selectedValues, setSelectedValues] = useState<string[]>(
    initialSelectedValues,
  );
  const [searchText, setSearchText] = useState("");
  /** Snapshotted each time the menu opens, so checking a box does not reshuffle the open list */
  const [pinnedValues, setPinnedValues] = useState<string[]>(
    initialSelectedValues,
  );

  /** The dropdown renders what it is given, so this parent does the ordering and the matching */
  const pinnedSet = new Set(pinnedValues);
  const orderedOptions = pinnedValues.length
    ? [
        ...options.filter((option) => pinnedSet.has(option.value)),
        ...options.filter((option) => !pinnedSet.has(option.value)),
      ]
    : options;

  const term = searchText.trim().toLowerCase();
  const visibleOptions = term
    ? orderedOptions.filter((option) =>
        String(option.label).toLowerCase().includes(term),
      )
    : orderedOptions;

  return (
    <MultiSelectSearchDropdown
      isSearchVisible={options.length > 5}
      {...rest}
      options={visibleOptions}
      texts={{
        ...texts,
        selectedCount:
          selectedValues.length === 1 ? selectedCountOne : texts.selectedCount,
      }}
      selectedValues={selectedValues}
      onChange={(nextValues) => {
        setSelectedValues(nextValues);
        onChange(nextValues);
      }}
      onOpen={() => setPinnedValues(selectedValues)}
      onSearchChange={(nextSearchText) => {
        setSearchText(nextSearchText);
        onSearchChange?.(nextSearchText);
      }}
    />
  );
};

const meta: Meta<StoryProps> = {
  title: "Components/Molecules/MultiSelectSearchDropdown",
  component: MultiSelectSearchDropdown,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "A multi select dropdown whose popup holds a scrollable checkbox list. The trigger collapses the selection into a single pill, a search field appears once there are more than five options, and the parent can float the already-selected options to the top by reordering on `onOpen`, as these stories do. Selection is fully controlled by the parent, which also does the searching — the dropdown reports the typed text through `onSearchChange` and renders whatever `options` come back, in the order given — and owns the singular/plural wording it passes as `texts.selectedCount`.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    options: {
      control: { type: "object" },
      description:
        "Options to render, in the order given; while a search is active the parent passes only the matching ones",
    },
    selectedValues: {
      control: { type: "object" },
      description: "Currently selected option values, owned by the parent",
    },
    label: {
      control: { type: "text" },
      description: "Label above the trigger",
    },
    texts: {
      control: { type: "object" },
      description:
        "User-facing copy: trigger placeholder, selected-count template, and empty-list message. These stories put the plural wording here",
    },
    selectedCountOne: {
      control: { type: "text" },
      description:
        "Story-only: the wording this parent swaps into `texts.selectedCount` when exactly one option is selected",
    },
    isSearchVisible: {
      control: { type: "boolean" },
      description:
        "Whether the in-list search field is shown. These stories derive it from the unfiltered option count, so the field stays put while a search narrows the list",
    },
    searchInputProps: {
      control: { type: "object" },
      description:
        "Props for the in-list search field, including its placeholder; only value and change handler stay with the dropdown",
    },
    disabled: { control: { type: "boolean" } },
    className: {
      control: { type: "text" },
      description: "Class names for the root element, e.g. to set the width",
    },
    ariaLabel: { control: { type: "text" } },
    ariaRequired: {
      control: { type: "boolean" },
      description: "Whether the dropdown is required",
    },
    isError: {
      control: { type: "boolean" },
      description:
        "Shows the trigger in the error style and sets aria-invalid; the parent renders the error message",
    },
    onChange: { action: "selection changed" },
    onSearchChange: { action: "search changed" },
    onOpen: { action: "menu opened" },
  },
  args: {
    label: "Label",
    selectedValues: [],
    searchInputProps: { placeholder: "Search By Item Name" },
    selectedCountOne: "{count} Item selected",
    texts: {
      placeholder: "Select",
      selectedCount: "{count} Items selected",
      noOptions: "No options available",
    },
  },
  render: (args) => <ControlledDropdown {...args} />,
  decorators: [
    (Story) => (
      <div style={{ width: 320, minHeight: 420 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<StoryProps>;

/** More than five options, so the search field is shown. */
export const Default: Story = {
  args: {
    options: makeItems(12),
  },
};

/** Exactly five options — below the count this parent searches on, so no search field appears. */
export const WithoutSearch: Story = {
  args: {
    options: makeItems(5),
    selectedValues: ["item-1", "item-2", "item-3"],
  },
};

/** The trigger collapses the selection into one line of text. */
export const WithSelection: Story = {
  args: {
    options: makeItems(12),
    selectedValues: ["item-1", "item-2", "item-3", "item-4"],
  },
};

/** One option selected, so the parent passes the singular wording: "1 Item selected". */
export const SingleSelection: Story = {
  args: {
    options: makeItems(12),
    selectedValues: ["item-1"],
  },
};

export const SelectedFloatToTopOnReopen: Story = {
  args: {
    label: "Assignees",
    options: makeItems(20),
    selectedValues: ["item-9", "item-14", "item-18"],
    searchInputProps: { placeholder: "Search By Name" },
    selectedCountOne: "{count} Assignee selected",
    texts: {
      placeholder: "Select assignees",
      selectedCount: "{count} Assignees selected",
      noOptions: "No assignees available",
    },
  },
};

/** The in-list search field takes extra `InputField` props through `searchInputProps`. */
export const CustomSearchField: Story = {
  args: {
    options: makeItems(12),
    searchInputProps: {
      placeholder: "Find an item",
      variant: "sm",
      leftIcon: <SearchIcon />,
      rightIcon: undefined,
    },
  },
};

export const Disabled: Story = {
  args: {
    options: makeItems(8),
    selectedValues: ["item-1", "item-2"],
    disabled: true,
  },
};

export const Error: Story = {
  args: {
    options: makeItems(8),
    ariaRequired: true,
    isError: true,
  },
};

export const EmptyOptions: Story = {
  args: {
    options: [],
    texts: {
      placeholder: "Select",
      selectedCount: "{count} Items selected",
      noOptions: "No items to show",
    },
  },
};
