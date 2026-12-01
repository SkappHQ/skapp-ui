import React, { useState, useRef } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import AdvancedFilterStructure from "./AdvancedFilterStructure";
import SelectableList from "../SelectableList/SelectableList";
import SelectableItemList from "../SelectableItemList/SelectableItemList";
import SelectedFiltersDisplay from "../SelectedFiltersDisplay/SelectedFiltersDisplay";

const meta: Meta<typeof AdvancedFilterStructure> = {
  title: "Components/Molecules/AdvancedFilterStructure",
  component: AdvancedFilterStructure,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "An advanced three-column filter structure with a header and action buttons. The left column typically contains a category selector, the center column shows filter options for the selected category, and the right column displays selected filters. Each column scrolls independently.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Title displayed at the top of the filter",
    },
    leftColumn: {
      description: "Content for the left column (typically category selector)",
    },
    centerColumn: {
      description: "Content for the center column (typically filter options)",
    },
    rightColumn: {
      description:
        "Content for the right column (typically selected filters display)",
    },
    resetButtonProps: {
      control: { type: "object" },
      description: "Props for the reset button (tertiary variant)",
    },
    applyButtonProps: {
      control: { type: "object" },
      description: "Props for the apply button (primary variant)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof AdvancedFilterStructure>;

const ComprehensiveFilterWrapper = () => {
  // Left column - category selection
  const [selectedCategory, setSelectedCategory] = useState("status");

  // Center column - filter items by category
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([
    "active",
  ]);
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([
    "high",
  ]);
  const [selectedAssignees, setSelectedAssignees] = useState<string[]>([]);

  // Ref for center column items
  const centerItemsRef = useRef<{ [key: string]: HTMLDivElement | null }>({});

  // Category items for left column
  const categories = [
    { label: "Status", value: "status" },
    { label: "Priority", value: "priority" },
    { label: "Assignee", value: "assignee" },
  ];

  // Filter items for center column based on selected category
  const filterItems = {
    status: [
      { label: "Active", value: "active" },
      { label: "Pending", value: "pending" },
      { label: "Completed", value: "completed" },
      { label: "On Hold", value: "onhold" },
      { label: "Archived", value: "archived" },
    ],
    priority: [
      { label: "Critical", value: "critical" },
      { label: "High", value: "high" },
      { label: "Medium", value: "medium" },
      { label: "Low", value: "low" },
      { label: "None", value: "none" },
    ],
    assignee: [
      { label: "John Doe", value: "john" },
      { label: "Jane Smith", value: "jane" },
      { label: "Bob Wilson", value: "bob" },
      { label: "Alice Brown", value: "alice" },
      { label: "Charlie Davis", value: "charlie" },
      { label: "Diana Evans", value: "diana" },
    ],
  };

  // Handle chip clicks in center column
  const handleChipClick = (value: string) => {
    if (selectedCategory === "status") {
      setSelectedStatuses((prev) =>
        prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value],
      );
    } else if (selectedCategory === "priority") {
      setSelectedPriorities((prev) =>
        prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value],
      );
    } else if (selectedCategory === "assignee") {
      setSelectedAssignees((prev) =>
        prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value],
      );
    }
  };

  // Get current selected values based on category
  const getCurrentSelectedValues = () => {
    if (selectedCategory === "status") return selectedStatuses;
    if (selectedCategory === "priority") return selectedPriorities;
    if (selectedCategory === "assignee") return selectedAssignees;
    return [];
  };

  // Prepare filter sections for right column
  const filterSections = [
    {
      title: "Status",
      items: selectedStatuses.map(
        (val) =>
          filterItems.status.find((item) => item.value === val)?.label || val,
      ),
    },
    {
      title: "Priority",
      items: selectedPriorities.map(
        (val) =>
          filterItems.priority.find((item) => item.value === val)?.label || val,
      ),
    },
    {
      title: "Assignee",
      items: selectedAssignees.map(
        (val) =>
          filterItems.assignee.find((item) => item.value === val)?.label || val,
      ),
    },
  ];

  // Handle category selection change and focus first item in center column
  const handleCategoryChange = (category: string) => {
    requestAnimationFrame(() => {
      const categoryLabel = categories.find(
        (cat) => cat.value === category,
      )?.label;
      if (categoryLabel && centerItemsRef.current) {
        // Focus first item in center column
        const firstItemKey = `${categoryLabel}0`;
        const firstItem = centerItemsRef.current[firstItemKey];
        if (firstItem) {
          firstItem.focus();
        }
      }
    });
  };

  return (
    <AdvancedFilterStructure
      title="Advanced Task Filters"
      leftColumn={
        <SelectableList
          options={categories}
          selected={selectedCategory}
          setSelected={setSelectedCategory}
          onSelectionChange={handleCategoryChange}
        />
      }
      centerColumn={
        <SelectableItemList
          title={
            categories.find((cat) => cat.value === selectedCategory)?.label
          }
          items={filterItems[selectedCategory as keyof typeof filterItems]}
          selectedValues={getCurrentSelectedValues()}
          onChipClick={handleChipClick}
          chipRefs={centerItemsRef}
        />
      }
      rightColumn={
        <SelectedFiltersDisplay
          filterSections={filterSections}
          noFiltersText="No filters applied"
        />
      }
      resetButtonProps={{
        children: "Reset",
        onClick: () => {
          setSelectedStatuses([]);
          setSelectedPriorities([]);
          setSelectedAssignees([]);
          console.log("Reset clicked");
        },
      }}
      applyButtonProps={{
        children: "Apply Filters",
        onClick: () => {
          console.log("Apply clicked", {
            statuses: selectedStatuses,
            priorities: selectedPriorities,
            assignees: selectedAssignees,
          });
        },
      }}
    />
  );
};

export const Default: Story = {
  render: () => <ComprehensiveFilterWrapper />,
  parameters: {
    docs: {
      description: {
        story:
          "Complete filtering interface with three columns. Left: category selection, Center: filter options for selected category, Right: summary of all selected filters. Each column scrolls independently.",
      },
    },
  },
};
