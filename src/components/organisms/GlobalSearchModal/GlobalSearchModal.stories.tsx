import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { BugIcon } from "../../../icons";
import { SearchItemCardProps } from "../../molecules/SearchItemCard";
import GlobalSearchModal from "./GlobalSearchModal";

const meta: Meta<typeof GlobalSearchModal> = {
  title: "Components/Organisms/GlobalSearchModal",
  component: GlobalSearchModal,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "GlobalSearchModal is a comprehensive search interface that combines MultiSelectSearch with SearchItemCard results. It supports both loading states and interactive selection of search results.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    showSkeleton: {
      control: { type: "boolean" },
      description: "Show loading skeleton instead of actual content",
      defaultValue: false,
    },
    onSearchItemClick: {
      description: "Callback function called when a search item is clicked",
      action: "searchItemClicked",
    },
    searchResultsAriaLabel: {
      control: { type: "text" },
      description:
        "Accessible name for the results listbox. Required — pass a localized string.",
    },
    dialogAriaLabel: {
      control: { type: "text" },
      description:
        "Accessible name for the search dialog. Required — pass a localized string.",
    },
  },
  args: {
    searchResultsAriaLabel: "Search results",
    dialogAriaLabel: "Global search",
  },
};

export default meta;
type Story = StoryObj<typeof GlobalSearchModal>;

const sampleSearchItems: SearchItemCardProps[] = [
  {
    id: "SKP-123",
    projectKey: "SKP",
    description:
      "Implement OAuth2 authentication with Google and GitHub providers",
    labels: [
      {
        children: "Authentication",
        backgroundColor: "bg-[var(--color-label-bg-purple)]",
        textColor: "text-[var(--color-label-text-purple)]",
      },
      {
        children: "Security",
        backgroundColor: "bg-[var(--color-label-bg-peach)]",
        textColor: "text-[var(--color-label-text-peach)]",
      },
    ],
    itemIcon: (
      <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-semantic-red-accent)] text-white">
        <BugIcon />
      </span>
    ),
    footer: {
      leftText: "Authentication, Security",
      rightText: "8 story points",
    },
  },
  {
    id: "SKP-124",
    projectKey: "SKP",
    description: "Create responsive dashboard layout for mobile devices",
    labels: [
      {
        children: "Frontend",
        backgroundColor: "bg-[var(--color-label-bg-aqua)]",
        textColor: "text-[var(--color-label-text-aqua)]",
      },
      {
        children: "Mobile",
        backgroundColor: "bg-[var(--color-label-bg-mint)]",
        textColor: "text-[var(--color-label-text-mint)]",
      },
    ],
    itemIcon: (
      <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-semantic-blue-accent)] text-white">
        <BugIcon />
      </span>
    ),
    footer: {
      leftText: "Frontend, Mobile",
      rightText: "5 story points",
    },
  },
  {
    id: "SKP-125",
    projectKey: "SKP",
    description: "Fix performance issues in data processing pipeline",
    labels: [
      {
        children: "Backend",
        backgroundColor: "bg-[var(--color-label-bg-lemon)]",
        textColor: "text-[var(--color-label-text-lemon)]",
      },
      {
        children: "Performance",
        backgroundColor: "bg-[var(--color-label-bg-peach)]",
        textColor: "text-[var(--color-label-text-peach)]",
      },
    ],
    itemIcon: (
      <span className="flex size-4 items-center justify-center rounded-xl bg-[var(--color-semantic-green-accent)] text-white">
        <BugIcon />
      </span>
    ),
    footer: {
      leftText: "Backend, Performance",
      rightText: "13 story points",
    },
  },
];

export const Default: Story = {
  args: {
    modalProps: {
      id: "global-search-modal",
      isOpen: true,
      onClose: () => console.log("Modal closed"),
      backdropBlur: true,
      closeOnBackdropClick: true,
      children: <div />,
    },
    searchItemCardProps: sampleSearchItems,
    showSkeleton: false,
    searchItemCardComponentProps: {
      showSkeleton: false,
    },
    multiSelectSearchProps: {
      placeholder: "Search tasks, projects, or people...",
      showDropdown: false,
      options: [],
    },
  },
};

export const WithSkeleton: Story = {
  args: {
    modalProps: {
      id: "global-search-modal",
      isOpen: true,
      onClose: () => console.log("Modal closed"),
      backdropBlur: true,
      closeOnBackdropClick: true,
      children: <div />, // This will be overridden by the component's content
    },
    searchItemCardProps: Array.from({ length: 5 }, () => sampleSearchItems[0]),
    showSkeleton: true,
    searchItemCardComponentProps: {
      // task: sampleSearchItems[0],
      showSkeleton: true,
    },
    multiSelectSearchProps: {
      placeholder: "Search tasks, projects, or people...",
      showDropdown: false,
      options: [],
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "GlobalSearchModal showing loading skeleton state while search results are being fetched.",
      },
    },
  },
};

export const WithLiveSearch: Story = {
  render: (args) => {
    const [searchText, setSearchText] = React.useState<string>("");

    // Filter search items based on search text
    const filteredSearchItems = React.useMemo(() => {
      if (!searchText.trim()) {
        return sampleSearchItems;
      }

      return sampleSearchItems.filter(
        (item) =>
          item.description.toLowerCase().includes(searchText.toLowerCase()) ||
          item.projectKey?.toLowerCase().includes(searchText.toLowerCase()) ||
          item.id.toLowerCase().includes(searchText.toLowerCase()) ||
          item.labels?.some(
            (label) =>
              typeof label.children === "string" &&
              label.children.toLowerCase().includes(searchText.toLowerCase()),
          ),
      );
    }, [searchText]);

    // Handle search input changes
    const handleSearchChange = (value: string) => {
      setSearchText(value);
    };

    return (
      <GlobalSearchModal
        {...args}
        searchItemCardProps={filteredSearchItems}
        searchItemCardComponentProps={{
          // task: filteredSearchItems[0] || sampleSearchItems[0],
          showSkeleton: false,
        }}
        multiSelectSearchProps={{
          ...args.multiSelectSearchProps,
          isMultiSelect: false,
          showDropdown: false,
          onSearchChange: handleSearchChange,
          options: [],
        }}
      />
    );
  },
  args: {
    modalProps: {
      id: "global-search-modal",
      isOpen: true,
      onClose: () => console.log("Modal closed"),
      backdropBlur: true,
      closeOnBackdropClick: true,
      children: <div />, // This will be overridden by the component's content
    },
    searchItemCardProps: sampleSearchItems,
    showSkeleton: false,
    multiSelectSearchProps: {
      placeholder: "Search tasks, projects, or people...",
      showDropdown: false,
      isMultiSelect: false,
      options: [],
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "GlobalSearchModal with live search filtering. Type in the search input to filter the results below. The search filters results by description, project key, ID, and labels in real-time.",
      },
    },
  },
};

export const WithMultiSelectIntegration: Story = {
  render: (args) => {
    const [selectedOptions, setSelectedOptions] = React.useState<
      { id: string | number; label: string }[]
    >([]);
    const [searchText, setSearchText] = React.useState<string>("");

    // Filter search items based on search text
    const filteredSearchItems = React.useMemo(() => {
      if (!searchText.trim()) {
        return sampleSearchItems;
      }

      return sampleSearchItems.filter(
        (item) =>
          item.description.toLowerCase().includes(searchText.toLowerCase()) ||
          item.projectKey?.toLowerCase().includes(searchText.toLowerCase()) ||
          item.id.toLowerCase().includes(searchText.toLowerCase()) ||
          item.labels?.some(
            (label) =>
              typeof label.children === "string" &&
              label.children.toLowerCase().includes(searchText.toLowerCase()),
          ),
      );
    }, [searchText]);

    const handleSearchItemClick = (item: SearchItemCardProps) => {
      console.log("Search item clicked:", item);
      // Create a chip option from the clicked search item
      const newOption = {
        id: item.id,
        label: `${item.projectKey}-${item.id}`,
      };

      // Add to selected options if not already selected
      if (!selectedOptions.find((opt) => opt.id === newOption.id)) {
        setSelectedOptions((prev) => [...prev, newOption]);
      }
    };

    const handleOptionSelect = (
      options: { id: string | number; label: string }[],
    ) => {
      console.log("Options selected:", options);
      setSelectedOptions(options);
    };

    // Handle search input changes
    const handleSearchChange = (value: string) => {
      console.log("Search changed:", value);
      setSearchText(value);
    };

    return (
      <div>
        <div className="mb-4 rounded-lg bg-gray-100 p-4">
          <h3 className="mb-2 text-sm font-medium text-gray-700">
            Instructions:
          </h3>
          <p className="text-sm text-gray-600">
            1. Click on any search result card below to add it as a chip
            <br />
            2. Use the search input to filter results
            <br />
            3. Remove chips by clicking the × button
            <br />
            4. Selected items: {selectedOptions.length}
          </p>
        </div>

        <GlobalSearchModal
          {...args}
          searchItemCardProps={filteredSearchItems}
          onSearchItemClick={handleSearchItemClick}
          searchItemCardComponentProps={{
            // task: filteredSearchItems[0] || sampleSearchItems[0],
            showSkeleton: false,
            showCursorPointer: true,
            isInteractive: true,
          }}
          multiSelectSearchProps={{
            ...args.multiSelectSearchProps,
            isMultiSelect: true,
            showDropdown: false, // We don't need dropdown for search, just filtering
            selectedOptions: selectedOptions, // Pass the selectedOptions to the component
            onOptionSelect: handleOptionSelect,
            onSearchChange: handleSearchChange,
            clearSearchOnSelect: false, // Keep search text visible
            renderCustomChip: (option, onRemove) => (
              <div className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm">
                <span className="text-blue-800">{option.label}</span>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onRemove();
                  }}
                  className="flex h-4 w-4 items-center justify-center rounded-full text-blue-600 hover:bg-blue-200"
                  aria-label={`Remove ${option.label}`}
                >
                  ×
                </button>
              </div>
            ),
          }}
        />
      </div>
    );
  },
  args: {
    modalProps: {
      id: "global-search-modal",
      isOpen: true,
      onClose: () => console.log("Modal closed"),
      backdropBlur: true,
      closeOnBackdropClick: true,
      children: <div />,
    },
    searchItemCardProps: sampleSearchItems,
    showSkeleton: false,
    multiSelectSearchProps: {
      placeholder: "Search and select tasks...",
      showDropdown: false, // Dropdown disabled - search filters results below
      isMultiSelect: true,
      options: [], // Empty since we're not using the dropdown
      selectedOptions: [], // Initial empty state
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "GlobalSearchModal with live search filtering and MultiSelectSearch integration. Type in the search input to filter the results below. Click on search result cards to add them as chips to the search input. The search filters results by description, project key, ID, and labels.",
      },
    },
  },
};

export const CustomSearchItemProps: Story = {
  args: {
    modalProps: {
      id: "global-search-modal",
      isOpen: true,
      onClose: () => console.log("Modal closed"),
      backdropBlur: true,
      closeOnBackdropClick: true,
      children: <div />,
    },
    searchItemCardProps: [
      {
        id: "CUSTOM-001",
        projectKey: "CUST",
        description: "Custom search item with different styling and content",
        labels: [
          {
            children: "Custom",
            backgroundColor: "bg-[var(--color-label-bg-purple)]",
            textColor: "text-[var(--color-label-text-purple)]",
          },
        ],
        itemIcon: (
          <span className="flex size-4 items-center justify-center rounded-xl bg-purple-500 text-white">
            ★
          </span>
        ),
        footer: {
          leftText: "Custom Category",
          rightText: "Custom Info",
        },
      },
    ],
    searchItemCardComponentProps: {
      showSkeleton: false,
    },
    showSkeleton: false,
    multiSelectSearchProps: {
      placeholder: "Search with custom items...",
      showDropdown: false,
      options: [],
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "GlobalSearchModal using custom SearchItemCard props to override the default appearance and content.",
      },
    },
  },
};

export const WithCustomButtons: Story = {
  args: {
    modalProps: {
      id: "global-search-modal",
      isOpen: true,
      onClose: () => console.log("Modal closed"),
      backdropBlur: true,
      closeOnBackdropClick: true,
      children: <div />,
    },
    searchItemCardProps: sampleSearchItems,
    searchItemCardComponentProps: {
      showSkeleton: false,
    },
    showSkeleton: false,
    multiSelectSearchProps: {
      placeholder: "Search tasks, projects, or people...",
      showDropdown: false,
      isMultiSelect: true,
      options: [],
    },
    customButtons: [
      {
        label: "Apply Filters",
        onClick: () => alert("Apply Filters clicked!"),
        variant: "primary",
        size: "sm",
      },
      {
        label: "Clear All",
        onClick: () => alert("Clear All clicked!"),
        variant: "secondary",
        size: "sm",
      },
      {
        label: "Export",
        onClick: () => alert("Export clicked!"),
        variant: "tertiary",
        size: "sm",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "GlobalSearchModal with custom buttons at the bottom. The buttons use the skapp-ui Button component and can be positioned at top, bottom, or both locations.",
      },
    },
  },
};

export const WithCustomButtonsAndMultiSelect: Story = {
  render: (args) => {
    const [selectedOptions, setSelectedOptions] = React.useState<
      { id: string | number; label: string }[]
    >([]);
    const [searchText, setSearchText] = React.useState<string>("");

    // Filter search items based on search text
    const filteredSearchItems = React.useMemo(() => {
      if (!searchText.trim()) {
        return sampleSearchItems;
      }

      return sampleSearchItems.filter(
        (item) =>
          item.description.toLowerCase().includes(searchText.toLowerCase()) ||
          item.projectKey?.toLowerCase().includes(searchText.toLowerCase()) ||
          item.id.toLowerCase().includes(searchText.toLowerCase()) ||
          item.labels?.some(
            (label) =>
              typeof label.children === "string" &&
              label.children.toLowerCase().includes(searchText.toLowerCase()),
          ),
      );
    }, [searchText]);

    const handleSearchItemClick = (item: SearchItemCardProps) => {
      console.log("Card clicked for multi-select:", item);

      const newOption = {
        id: item.id,
        label: `${item.projectKey}-${item.id}`,
      };

      if (!selectedOptions.find((opt) => opt.id === newOption.id)) {
        setSelectedOptions((prev) => [...prev, newOption]);
      }

      // Clear search text when an item is clicked
      setSearchText("");
    };

    const handleOptionSelect = (
      options: { id: string | number; label: string }[],
    ) => {
      setSelectedOptions(options);
      // Let the component handle search clearing and focus
    };

    // Handle search input changes
    const handleSearchChange = (value: string) => {
      setSearchText(value);
    };

    // Custom button handlers
    const handleApplyFilters = () => {
      alert(
        `Applied filters to ${selectedOptions.length} selected items: ${selectedOptions.map((opt) => opt.label).join(", ")}`,
      );
    };

    const handleClearAll = () => {
      setSelectedOptions([]);
      setSearchText("");
    };

    const handleExport = () => {
      const dataToExport = {
        selectedItems: selectedOptions,
        searchText,
        filteredResults: filteredSearchItems.length,
      };
      alert(`Exporting data: ${JSON.stringify(dataToExport, null, 2)}`);
    };

    return (
      <GlobalSearchModal
        {...args}
        searchItemCardProps={filteredSearchItems}
        onSearchItemClick={handleSearchItemClick}
        searchItemCardComponentProps={{
          showSkeleton: false,
          showCursorPointer: true,
          isInteractive: true,
        }}
        multiSelectSearchProps={{
          ...args.multiSelectSearchProps,
          isMultiSelect: true,
          showDropdown: false,
          selectedOptions: selectedOptions,
          onOptionSelect: handleOptionSelect,
          onSearchChange: handleSearchChange,
          options: sampleSearchItems.map((item) => ({
            id: item.id,
            label: `${item.projectKey}-${item.id}`,
          })),
          renderCustomChip: (option, onRemove) => (
            <div className="flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-sm">
              <span className="text-blue-800">{option.label}</span>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onRemove();
                }}
                className="flex h-4 w-4 items-center justify-center rounded-full text-blue-600 hover:bg-blue-200"
                aria-label={`Remove ${option.label}`}
              >
                ×
              </button>
            </div>
          ),
        }}
        customButtons={[
          {
            label: "Apply Filters",
            onClick: handleApplyFilters,
            variant: "primary",
            size: "sm",
            disabled: selectedOptions.length === 0,
            className: "w-full",
          },
          {
            label: "Clear All",
            onClick: handleClearAll,
            variant: "secondary",
            size: "sm",
            disabled: selectedOptions.length === 0 && !searchText.trim(),
          },
          {
            label: "Export Results",
            onClick: handleExport,
            variant: "tertiary",
            size: "sm",
          },
        ]}
      />
    );
  },
  args: {
    modalProps: {
      id: "global-search-modal",
      isOpen: true,
      onClose: () => console.log("Modal closed"),
      backdropBlur: true,
      closeOnBackdropClick: true,
      children: <div />,
    },
    searchItemCardProps: sampleSearchItems,
    showSkeleton: false,
    multiSelectSearchProps: {
      placeholder: "Search and select tasks...",
      showDropdown: false,
      isMultiSelect: true,
      options: sampleSearchItems.map((item) => ({
        id: item.id,
        label: `${item.projectKey}-${item.id}`,
      })),
      selectedOptions: [],
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Complete GlobalSearchModal with multi-select functionality, live search filtering, and custom action buttons. The buttons are dynamically enabled/disabled based on the current state. Search clears automatically when items are selected as chips.",
      },
    },
  },
};

export const WithNoResults: Story = {
  args: {
    modalProps: {
      id: "global-search-modal",
      isOpen: true,
      onClose: () => console.log("Modal closed"),
      backdropBlur: true,
      closeOnBackdropClick: true,
      children: <div />,
    },
    searchItemCardProps: [],
    showSkeleton: false,
    searchItemCardComponentProps: {
      showSkeleton: false,
    },
    multiSelectSearchProps: {
      placeholder: "Search tasks, projects, or people...",
      showDropdown: false,
      options: [],
    },
    noResultsView: {
      title: "No results found",
      description:
        "We couldn't find any items matching your search criteria. Try adjusting your search terms or filters.",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "GlobalSearchModal showing a custom empty state when no search results are found. The empty state includes an icon and message to help users understand what to do next.",
      },
    },
  },
};

export const WithNoResultsAndLiveSearch: Story = {
  render: (args) => {
    const [searchText, setSearchText] = React.useState<string>(
      "nonexistent search term",
    );

    // Filter search items based on search text
    const filteredSearchItems = React.useMemo(() => {
      if (!searchText.trim()) {
        return sampleSearchItems;
      }

      return sampleSearchItems.filter(
        (item) =>
          item.description.toLowerCase().includes(searchText.toLowerCase()) ||
          item.projectKey?.toLowerCase().includes(searchText.toLowerCase()) ||
          item.id.toLowerCase().includes(searchText.toLowerCase()) ||
          item.labels?.some(
            (label) =>
              typeof label.children === "string" &&
              label.children.toLowerCase().includes(searchText.toLowerCase()),
          ),
      );
    }, [searchText]);

    // Handle search input changes
    const handleSearchChange = (value: string) => {
      setSearchText(value);
    };

    const handleClearSearch = () => {
      setSearchText("");
    };

    return (
      <GlobalSearchModal
        {...args}
        searchItemCardProps={filteredSearchItems}
        searchItemCardComponentProps={{
          showSkeleton: false,
        }}
        multiSelectSearchProps={{
          ...args.multiSelectSearchProps,
          isMultiSelect: false,
          showDropdown: false,
          onSearchChange: handleSearchChange,
          options: [],
        }}
        noResultsView={{
          title: `No results found for "${searchText}"`,
          description:
            "We couldn't find any items matching your search. Try different keywords or clear your search to see all items.",
          icon: <div className="text-6xl text-gray-300">🔍</div>,
        }}
      />
    );
  },
  args: {
    modalProps: {
      id: "global-search-modal",
      isOpen: true,
      onClose: () => console.log("Modal closed"),
      backdropBlur: true,
      closeOnBackdropClick: true,
      children: <div />,
    },
    searchItemCardProps: sampleSearchItems,
    showSkeleton: false,
    multiSelectSearchProps: {
      placeholder: "Search tasks, projects, or people...",
      showDropdown: false,
      isMultiSelect: false,
      options: [],
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "GlobalSearchModal with live search that shows no results. Start with a search term that doesn't match any items. The empty state shows the search term and a message. You can use the search input to clear the search or try different terms.",
      },
    },
  },
};

export const KeyboardNavigationDemo: Story = {
  render: (args) => {
    const [searchText, setSearchText] = React.useState<string>("");

    // Filter search items based on search text
    const filteredSearchItems = React.useMemo(() => {
      if (!searchText.trim()) {
        return sampleSearchItems;
      }

      return sampleSearchItems.filter(
        (item) =>
          item.description.toLowerCase().includes(searchText.toLowerCase()) ||
          item.projectKey?.toLowerCase().includes(searchText.toLowerCase()) ||
          item.id.toLowerCase().includes(searchText.toLowerCase()) ||
          item.labels?.some(
            (label) =>
              typeof label.children === "string" &&
              label.children.toLowerCase().includes(searchText.toLowerCase()),
          ),
      );
    }, [searchText]);

    const handleSearchChange = (value: string) => {
      setSearchText(value);
    };

    const handleSearchItemClick = (item: SearchItemCardProps) => {
      alert(`🎯 Selected: ${item.id} - ${item.description}`);
    };

    return (
      <GlobalSearchModal
        {...args}
        searchItemCardProps={filteredSearchItems}
        onSearchItemClick={handleSearchItemClick}
        searchItemCardComponentProps={{
          showSkeleton: false,
          showCursorPointer: true,
          isInteractive: true,
        }}
        multiSelectSearchProps={{
          ...args.multiSelectSearchProps,
          isMultiSelect: false,
          showDropdown: false,
          onSearchChange: handleSearchChange,
          options: [],
        }}
        enableKeyboardNavigation={true}
        customButtons={[
          {
            label: "🔍 Advanced Search",
            onClick: () => alert("🔍 Advanced Search activated!"),
            variant: "primary",
            size: "sm",
          },
          {
            label: "📊 Export Results",
            onClick: () => alert("📊 Export Results triggered!"),
            variant: "secondary",
            size: "sm",
          },
          {
            label: "⚙️ Settings",
            onClick: () => alert("⚙️ Settings opened!"),
            variant: "tertiary",
            size: "sm",
          },
        ]}
      />
    );
  },
  args: {
    modalProps: {
      id: "keyboard-demo-modal",
      isOpen: true,
      onClose: () => console.log("Modal closed"),
      backdropBlur: true,
      closeOnBackdropClick: true,
      children: <div />,
    },
    searchItemCardProps: sampleSearchItems,
    showSkeleton: false,
    searchItemCardComponentProps: {
      showSkeleton: false,
      showCursorPointer: true,
      isInteractive: true,
    },
    multiSelectSearchProps: {
      placeholder: "♿ Accessible navigation! Focus starts here...",
      showDropdown: false,
      isMultiSelect: false,
      options: [],
    },
    enableKeyboardNavigation: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "♿ **Accessible Keyboard Navigation** - This story demonstrates proper accessibility patterns where Tab moves between major sections (Search → Results → Buttons) and Arrow keys navigate within each section. Follows WCAG guidelines for composite widget navigation patterns.",
      },
    },
  },
};
