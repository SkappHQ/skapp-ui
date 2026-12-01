import React, { useState, useEffect, useRef } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import AutoCompleteDropdown, { SelectableItem } from "./AutoCompleteDropdown";
import { AvatarChip } from "../AvatarChip";

// Mock data to simulate fetching users from an API.
const allUsers = [
  { id: "1", name: "Alice Johnson", email: "alice.j@example.com" },
  { id: "2", name: "Bob Williams", email: "bob.w@example.com" },
  { id: "3", name: "Charlie Brown", email: "charlie.b@example.com" },
  { id: "4", name: "Diana Prince", email: "diana.p@example.com" },
  { id: "5", name: "Ethan Hunt", email: "ethan.h@example.com" },
  { id: "6", name: "Fiona Glenanne", email: "fiona.g@example.com" },
];

// Helper function to map our user data to the `SelectableItem` interface.
const mapUsersToSelectableItems = (
  users: typeof allUsers,
  selectedIds: Set<string>,
): SelectableItem[] => {
  return users.map((user) => ({
    id: user.id,
    content: <AvatarChip label={user.name} />,
    isSelected: selectedIds.has(user.id),
  }));
};

const meta: Meta<typeof AutoCompleteDropdown> = {
  title: "Components/Molecules/AutoCompleteDropdown",
  component: AutoCompleteDropdown,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "An autocomplete dropdown component with support for single and multi-select modes, search, and custom rendering for items. Actions are logged to the browser console.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text", description: "Label for the input field." },
    placeholder: {
      control: "text",
      description: "Placeholder text for the input field.",
    },
    isOpen: {
      control: "boolean",
      description: "Controls the visibility of the dropdown externally.",
    },
    multiSelect: {
      control: "boolean",
      description: "Enables multi-select functionality with checkboxes.",
    },
    selectedItemsLabel: {
      control: "text",
      description:
        "Label for the 'Selected items' section in multi-select mode.",
    },
    accessibilityTexts: {
      control: "object",
      description:
        "Accessibility texts for screen readers including noMoreItemsText, noResultsFoundText, etc.",
    },
    ariaLabels: {
      control: "object",
      description:
        "ARIA labels for accessibility including searchResultsAriaLabel, selectedItemsAriaLabel, etc.",
    },
    onSearch: {
      description:
        "Callback when the user types in the search input. Logs to console.",
    },
    onItemSelect: {
      description:
        "Callback in multi-select mode when an item is selected. Logs to console.",
    },
    onItemDeselect: {
      description:
        "Callback in multi-select mode when an item is deselected. Logs to console.",
    },
    onFocus: {
      description: "Callback when the input is focused. Logs to console.",
    },
    onBlur: {
      description: "Callback when the input is blurred. Logs to console.",
    },
    variant: {
      control: "radio",
      options: ["default", "combined"],
      description:
        "Layout variant: 'default' floats the popper as an overlay; 'combined' places input and results in one shared Card.",
    },
    // Disable controls for props that are managed by the story's render function
    results: { control: false },
    selectedItems: { control: false },
    selectableResults: { control: false },
    className: { control: "text" },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          minHeight: "500px",
          display: "flex",
          alignItems: "flex-start",
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AutoCompleteDropdown>;

export const Default: Story = {
  name: "Default (Single Select)",
  args: {
    label: "Assign User",
    placeholder: "Search for a user...",
    multiSelect: false,
    accessibilityTexts: {
      noResultsFoundText: "No users found",
      resultAvailableText: "result available",
      resultsAvailableText: "results available",
      dropdownClosedText: "Dropdown closed",
      focusReturnedText: "Focus returned to input",
      selectedText: "Selected",
      removedText: "Removed",
      itemText: "item",
    },
    ariaLabels: {
      searchResultsAriaLabel: "Search results",
      availableOptionsAriaLabel: "Available options",
    },
    onSearch: (searchTerm) => console.log("onSearch:", searchTerm),
    onFocus: () => console.log("onFocus"),
    onBlur: () => console.log("onBlur"),
  },
  render: (args) => {
    // This story simulates fetching and displaying simple results.
    const [filteredResults, setFilteredResults] = useState<React.ReactNode[]>(
      [],
    );

    // Initialize with all users when component loads
    useEffect(() => {
      const allUsersAsNodes = allUsers.map((user) => (
        <div className="p-1" key={user.id}>
          <AvatarChip label={user.name} />
        </div>
      ));
      setFilteredResults(allUsersAsNodes);
    }, []);

    const handleSearch = (searchTerm: string) => {
      args.onSearch?.(searchTerm);
      if (!searchTerm) {
        setFilteredResults([]);
        return;
      }
      const filtered = allUsers
        .filter(
          (user) =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()),
        )
        .map((user) => (
          <div className="p-1" key={user.id}>
            <AvatarChip label={user.name} />
          </div>
        ));
      setFilteredResults(filtered);
    };

    return (
      <AutoCompleteDropdown
        {...args}
        results={filteredResults}
        onSearch={handleSearch}
      />
    );
  },
};

export const MultiSelect: Story = {
  name: "Multi Select",
  args: {
    label: "Assign Users",
    placeholder: "Search for users...",
    multiSelect: true,
    selectedItemsLabel: "Selected Users",
    accessibilityTexts: {
      noMoreItemsText: "All users have been selected",
      noResultsFoundText: "No matching users found",
      resultAvailableText: "result available",
      resultsAvailableText: "results available",
      dropdownClosedText: "Dropdown closed",
      focusReturnedText: "Focus returned to input",
      selectedText: "Selected",
      removedText: "Removed",
      itemText: "item",
    },
    ariaLabels: {
      searchResultsAriaLabel: "Search results",
      selectedItemsAriaLabel: "Selected Users",
      selectedItemsRemoveAriaLabel: "Selected items (click to remove)",
      availableOptionsAriaLabel: "Available options",
      removeItemAriaLabel: "Remove",
    },
    onSearch: (searchTerm) => console.log("onSearch:", searchTerm),
    onItemSelect: (item) => console.log("onItemSelect:", item),
    onItemDeselect: (item) => console.log("onItemDeselect:", item),
    onFocus: () => console.log("onFocus"),
    onBlur: () => console.log("onBlur"),
  },
  render: (args) => {
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [filteredResults, setFilteredResults] = useState<SelectableItem[]>(
      [],
    );

    // Initialize with all users when component loads
    useEffect(() => {
      setFilteredResults(mapUsersToSelectableItems(allUsers, selectedIds));
    }, [selectedIds]);

    const handleSearch = (searchTerm: string) => {
      args.onSearch?.(searchTerm);
      if (!searchTerm) {
        // Show all users when search is empty
        setFilteredResults(mapUsersToSelectableItems(allUsers, selectedIds));
        return;
      }
      const filtered = allUsers.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredResults(mapUsersToSelectableItems(filtered, selectedIds));
    };

    const handleItemSelect = (item: SelectableItem) => {
      args.onItemSelect?.(item);
      const newSelectedIds = new Set(selectedIds).add(item.id);
      setSelectedIds(newSelectedIds);
      // Update the filtered results to reflect the new selection state
      setFilteredResults((prev) =>
        prev.map((resultItem) =>
          resultItem.id === item.id
            ? { ...resultItem, isSelected: true }
            : resultItem,
        ),
      );
    };

    const handleItemDeselect = (item: SelectableItem) => {
      args.onItemDeselect?.(item);
      const newSelectedIds = new Set(selectedIds);
      newSelectedIds.delete(item.id);
      setSelectedIds(newSelectedIds);
      // Update the filtered results to reflect the new selection state
      setFilteredResults((prev) =>
        prev.map((resultItem) =>
          resultItem.id === item.id
            ? { ...resultItem, isSelected: false }
            : resultItem,
        ),
      );
    };

    const selectedItems = allUsers
      .filter((user) => selectedIds.has(user.id))
      .map((user) => (
        <div className="p-1" key={user.id}>
          <AvatarChip label={user.name} />
        </div>
      ));

    return (
      <AutoCompleteDropdown
        {...args}
        selectableResults={filteredResults}
        selectedItems={selectedItems}
        onSearch={handleSearch}
        onItemSelect={handleItemSelect}
        onItemDeselect={handleItemDeselect}
      />
    );
  },
};

export const ControlledWithEscape: Story = {
  name: "Controlled With Escape",
  parameters: {
    docs: {
      description: {
        story:
          "The parent controls `isOpen` and passes `onClose`. Pressing Escape anywhere inside the open dropdown (search input, option or selected item) calls `onClose`; the parent closes it and returns focus to its trigger. Because `onClose` is passed, the Escape event does not reach a parent modal.",
      },
    },
  },
  args: {
    ...MultiSelect.args,
    label: "",
    onClose: () => console.log("onClose"),
  },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const triggerRef = useRef<HTMLButtonElement>(null);

    const setSelected = (item: SelectableItem, selected: boolean) => {
      const next = new Set(selectedIds);
      if (selected) {
        next.add(item.id);
      } else {
        next.delete(item.id);
      }
      setSelectedIds(next);
    };

    const handleClose = () => {
      args.onClose?.();
      setIsOpen(false);
      // Wait for the trigger to be back in place before focusing it
      setTimeout(() => triggerRef.current?.focus());
    };

    return (
      <div className="flex flex-col items-start gap-2">
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
          className="border-secondary-accent rounded-lg border px-3 py-2"
        >
          {selectedIds.size} users selected
        </button>
        {isOpen && (
          <AutoCompleteDropdown
            {...args}
            isOpen
            selectableResults={mapUsersToSelectableItems(allUsers, selectedIds)}
            onItemSelect={(item) => setSelected(item, true)}
            onItemDeselect={(item) => setSelected(item, false)}
            onClose={handleClose}
          />
        )}
      </div>
    );
  },
};

export const MultiSelectWithMaxCount: Story = {
  name: "Multi Select with Max Count",
  args: {
    label: "Assign Users",
    placeholder: "Search for users...",
    multiSelect: true,
    selectedItemsLabel: "Selected Users",
    accessibilityTexts: {
      noMoreItemsText: "All users have been selected",
      noResultsFoundText: "No matching users found",
      resultAvailableText: "result available",
      resultsAvailableText: "results available",
      dropdownClosedText: "Dropdown closed",
      focusReturnedText: "Focus returned to input",
      selectedText: "Selected",
      removedText: "Removed",
      itemText: "item",
    },
    ariaLabels: {
      searchResultsAriaLabel: "Search results",
      selectedItemsAriaLabel: "Selected Users",
      selectedItemsRemoveAriaLabel: "Selected items (click to remove)",
      availableOptionsAriaLabel: "Available options",
      removeItemAriaLabel: "Remove",
    },
    onSearch: (searchTerm) => console.log("onSearch:", searchTerm),
    onItemSelect: (item) => console.log("onItemSelect:", item),
    onItemDeselect: (item) => console.log("onItemDeselect:", item),
    onFocus: () => console.log("onFocus"),
    onBlur: () => console.log("onBlur"),
  },
  render: (args) => {
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [filteredResults, setFilteredResults] = useState<SelectableItem[]>(
      [],
    );

    // Initialize with all users when component loads
    useEffect(() => {
      setFilteredResults(mapUsersToSelectableItems(allUsers, selectedIds));
    }, [selectedIds]);

    const handleSearch = (searchTerm: string) => {
      args.onSearch?.(searchTerm);
      if (!searchTerm) {
        // Show all users when search is empty
        setFilteredResults(mapUsersToSelectableItems(allUsers, selectedIds));
        return;
      }
      const filtered = allUsers.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredResults(mapUsersToSelectableItems(filtered, selectedIds));
    };

    const handleItemSelect = (item: SelectableItem) => {
      args.onItemSelect?.(item);
      const newSelectedIds = new Set(selectedIds).add(item.id);
      setSelectedIds(newSelectedIds);
      // Update the filtered results to reflect the new selection state
      setFilteredResults((prev) =>
        prev.map((resultItem) =>
          resultItem.id === item.id
            ? { ...resultItem, isSelected: true }
            : resultItem,
        ),
      );
    };

    const handleItemDeselect = (item: SelectableItem) => {
      args.onItemDeselect?.(item);
      const newSelectedIds = new Set(selectedIds);
      newSelectedIds.delete(item.id);
      setSelectedIds(newSelectedIds);
      // Update the filtered results to reflect the new selection state
      setFilteredResults((prev) =>
        prev.map((resultItem) =>
          resultItem.id === item.id
            ? { ...resultItem, isSelected: false }
            : resultItem,
        ),
      );
    };

    const selectedItems = allUsers
      .filter((user) => selectedIds.has(user.id))
      .map((user) => (
        <div className="p-1" key={user.id}>
          <AvatarChip label={user.name} />
        </div>
      ));

    return (
      <AutoCompleteDropdown
        {...args}
        selectableResults={filteredResults}
        selectedItems={selectedItems}
        onSearch={handleSearch}
        onItemSelect={handleItemSelect}
        onItemDeselect={handleItemDeselect}
        maximumSelectCount={3}
        maximumReachedMessage="You have reached the limit of 3 assignees"
      />
    );
  },
};

export const CombinedSingleSelect: Story = {
  name: "Combined – Single Select",
  args: {
    label: "Assign User",
    placeholder: "Search for a user...",
    variant: "combined",
    multiSelect: false,
    accessibilityTexts: {
      noResultsFoundText: "No users found",
      resultAvailableText: "result available",
      resultsAvailableText: "results available",
      dropdownClosedText: "Dropdown closed",
      focusReturnedText: "Focus returned to input",
      selectedText: "Selected",
      removedText: "Removed",
      itemText: "item",
    },
    ariaLabels: {
      searchResultsAriaLabel: "Search results",
      availableOptionsAriaLabel: "Available options",
    },
    onSearch: (searchTerm) => console.log("onSearch:", searchTerm),
    onFocus: () => console.log("onFocus"),
    onBlur: () => console.log("onBlur"),
  },
  render: (args) => {
    const [filteredResults, setFilteredResults] = useState<React.ReactNode[]>(
      [],
    );

    useEffect(() => {
      setFilteredResults(
        allUsers.map((user) => (
          <div className="p-1" key={user.id}>
            <AvatarChip label={user.name} />
          </div>
        )),
      );
    }, []);

    const handleSearch = (searchTerm: string) => {
      args.onSearch?.(searchTerm);
      if (!searchTerm) {
        setFilteredResults([]);
        return;
      }
      const filtered = allUsers
        .filter(
          (user) =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase()),
        )
        .map((user) => (
          <div className="p-1" key={user.id}>
            <AvatarChip label={user.name} />
          </div>
        ));
      setFilteredResults(filtered);
    };

    return (
      <AutoCompleteDropdown
        {...args}
        results={filteredResults}
        onSearch={handleSearch}
      />
    );
  },
};

export const CombinedMultiSelect: Story = {
  name: "Combined – Multi Select",
  args: {
    label: "Assign Users",
    placeholder: "Search for users...",
    variant: "combined",
    multiSelect: true,
    selectedItemsLabel: "Selected Users",
    accessibilityTexts: {
      noMoreItemsText: "All users have been selected",
      noResultsFoundText: "No matching users found",
      resultAvailableText: "result available",
      resultsAvailableText: "results available",
      dropdownClosedText: "Dropdown closed",
      focusReturnedText: "Focus returned to input",
      selectedText: "Selected",
      removedText: "Removed",
      itemText: "item",
    },
    ariaLabels: {
      searchResultsAriaLabel: "Search results",
      selectedItemsAriaLabel: "Selected Users",
      selectedItemsRemoveAriaLabel: "Selected items (click to remove)",
      availableOptionsAriaLabel: "Available options",
      removeItemAriaLabel: "Remove",
    },
    onSearch: (searchTerm) => console.log("onSearch:", searchTerm),
    onItemSelect: (item) => console.log("onItemSelect:", item),
    onItemDeselect: (item) => console.log("onItemDeselect:", item),
    onFocus: () => console.log("onFocus"),
    onBlur: () => console.log("onBlur"),
  },
  render: (args) => {
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [filteredResults, setFilteredResults] = useState<SelectableItem[]>(
      [],
    );

    useEffect(() => {
      setFilteredResults(mapUsersToSelectableItems(allUsers, selectedIds));
    }, [selectedIds]);

    const handleSearch = (searchTerm: string) => {
      args.onSearch?.(searchTerm);
      if (!searchTerm) {
        setFilteredResults(mapUsersToSelectableItems(allUsers, selectedIds));
        return;
      }
      const filtered = allUsers.filter(
        (user) =>
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setFilteredResults(mapUsersToSelectableItems(filtered, selectedIds));
    };

    const handleItemSelect = (item: SelectableItem) => {
      args.onItemSelect?.(item);
      const newSelectedIds = new Set(selectedIds).add(item.id);
      setSelectedIds(newSelectedIds);
      setFilteredResults((prev) =>
        prev.map((r) =>
          r.id === item.id ? { ...r, isSelected: true } : r,
        ),
      );
    };

    const handleItemDeselect = (item: SelectableItem) => {
      args.onItemDeselect?.(item);
      const newSelectedIds = new Set(selectedIds);
      newSelectedIds.delete(item.id);
      setSelectedIds(newSelectedIds);
      setFilteredResults((prev) =>
        prev.map((r) =>
          r.id === item.id ? { ...r, isSelected: false } : r,
        ),
      );
    };

    return (
      <AutoCompleteDropdown
        {...args}
        selectableResults={filteredResults}
        onSearch={handleSearch}
        onItemSelect={handleItemSelect}
        onItemDeselect={handleItemDeselect}
      />
    );
  },
};
