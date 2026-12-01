import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import AdvancedAccordion, {
  AdvancedAccordionContentItem,
} from "./AdvancedAccordion";
import { Label } from "../../atoms";
import { InputField } from "../InputField";
import { SearchIcon } from "../../../icons";

const meta: Meta<typeof AdvancedAccordion> = {
  title: "Components/Molecules/AdvancedAccordion",
  component: AdvancedAccordion,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# Accordion Component

A fully accessible and reusable accordion component that supports multiple expansion modes, keyboard navigation, search functionality, and screen reader compatibility.

## Features

- **Accessibility**: Full keyboard navigation support with arrow keys, Enter, and Space
- **Screen Reader Compatible**: Proper ARIA attributes and semantic HTML
- **Flexible Content**: Accepts any React nodes for headers and content
- **Multiple Modes**: Single or multiple panel expansion
- **Search Functionality**: Optional search/filter capability
- **Customizable**: Custom icons, styling, and badges
- **Controlled/Uncontrolled**: Works in both controlled and uncontrolled modes
- **Overflowing Content**: \`contentOverflowVisible\` on an item lets its custom content (a popover or menu) overflow the panel; an ancestor that clips or scrolls still clips it

## Keyboard Navigation

- **Tab**: Navigate to accordion buttons
- **Enter/Space**: Toggle accordion panel
- **Arrow Up/Down**: Navigate between accordion buttons
- **Tab**: Move to search input (when searchable)

## Accessibility Features

- Uses proper ARIA attributes (\`aria-expanded\`, \`aria-controls\`, \`aria-labelledby\`)
- Screen reader announcements for state changes
- Keyboard navigation support
- Focus management
- Semantic HTML structure

## Basic Usage

\`\`\`tsx
import { Accordion } from '@components/molecules';

const items = [
  {
    id: '1',
    header: 'Panel 1',
    content: <div>Content for panel 1</div>
  },
  {
    id: '2', 
    header: 'Panel 2',
    content: <div>Content for panel 2</div>
  }
];

<Accordion items={items} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    items: {
      control: false,
      description:
        "Array of accordion items with id, header, content, and optional properties (`contentOverflowVisible` lets custom content overflow the panel)",
    },
    allowMultiple: {
      control: "boolean",
      description: "Whether multiple panels can be open simultaneously",
    },
    defaultExpandedIds: {
      control: false,
      description: "Initially expanded panel IDs (uncontrolled mode)",
    },
    expandedIds: {
      control: false,
      description: "Controlled expanded panel IDs",
    },
    searchable: {
      control: "boolean",
      description: "Enable search/filter functionality",
    },
    searchPlaceholder: {
      control: "text",
      description: "Placeholder text for search input",
    },
    className: {
      control: "text",
      description: "Additional CSS classes for the accordion container",
    },
    ariaLabel: {
      control: "text",
      description: "Accessibility label for the accordion",
    },
    selectedContentItemClassName: {
      control: "text",
      description:
        "Custom class name to override the background color of a selected content item. When an item is selected, its hover background no longer changes.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof AdvancedAccordion>;

// Sample items with different content types
const sampleItems = [
  {
    id: "panel-1",
    header: (
      <div className="flex items-center gap-2">
        <span className="font-medium">User Management</span>
      </div>
    ),
    content: (
      <div className="space-y-3">
        <p>Manage user accounts, permissions, and roles within the system.</p>
        <div className="flex gap-2">
          <button className="rounded bg-blue-500 px-3 py-1 text-white">
            Add User
          </button>
          <button className="rounded bg-gray-200 px-3 py-1 text-gray-700">
            View All
          </button>
        </div>
      </div>
    ),
    badge: (
      <Label className="rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-800">
        5 users
      </Label>
    ),
  },
  {
    id: "panel-2",
    header: "System Settings",
    content: (
      <div className="space-y-3">
        <p>Configure system-wide settings and preferences.</p>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="theme-select"
              className="mb-1 block text-sm font-medium"
            >
              Theme
            </label>
            <select id="theme-select" className="w-full rounded border p-2">
              <option>Light</option>
              <option>Dark</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="language-select"
              className="mb-1 block text-sm font-medium"
            >
              Language
            </label>
            <select id="language-select" className="w-full rounded border p-2">
              <option>English</option>
              <option>Spanish</option>
            </select>
          </div>
        </div>
      </div>
    ),
    badge: (
      <Label className="rounded-full bg-green-100 px-2 py-1 text-xs text-green-800">
        Active
      </Label>
    ),
  },
  {
    id: "panel-3",
    header: "Reports & Analytics",
    content: (
      <div className="space-y-3">
        <p>View detailed reports and analytics for your organization.</p>
        <div className="rounded bg-gray-50 p-4">
          <h4 className="mb-2 font-medium">Quick Stats</h4>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">1,247</div>
              <div className="text-sm text-gray-600">Total Users</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">98.5%</div>
              <div className="text-sm text-gray-600">Uptime</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">2.1M</div>
              <div className="text-sm text-gray-600">API Calls</div>
            </div>
          </div>
        </div>
      </div>
    ),
    badge: (
      <Label className="rounded-full bg-purple-100 px-2 py-1 text-xs text-purple-800">
        Updated
      </Label>
    ),
  },
  {
    id: "panel-4",
    header: "Security & Compliance",
    content: (
      <div className="space-y-3">
        <p>Configure security settings and compliance requirements.</p>
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded bg-gray-50 p-2">
            <span>Two-Factor Authentication</span>
            <span className="font-medium text-green-600">Enabled</span>
          </div>
          <div className="flex items-center justify-between rounded bg-gray-50 p-2">
            <span>SSL Certificate</span>
            <span className="font-medium text-green-600">Valid</span>
          </div>
          <div className="flex items-center justify-between rounded bg-gray-50 p-2">
            <span>GDPR Compliance</span>
            <span className="font-medium text-yellow-600">Pending</span>
          </div>
        </div>
      </div>
    ),
    badge: (
      <Label className="rounded-full bg-yellow-100 px-2 py-1 text-xs text-yellow-800">
        Review
      </Label>
    ),
  },
  {
    id: "panel-5",
    header: "Disabled Panel",
    content: <div>This content should not be accessible.</div>,
    disabled: true,
    badge: (
      <Label className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-500">
        Disabled
      </Label>
    ),
  },
];

export const Default: Story = {
  args: {
    items: sampleItems,
    ariaLabel: "Main application settings accordion",
  },
};

export const MultipleExpansion: Story = {
  args: {
    items: sampleItems,
    allowMultiple: true,
    defaultExpandedIds: ["panel-1", "panel-2"],
    ariaLabel: "Settings accordion with multiple panels open",
  },
};

export const WithSearch: Story = {
  args: {
    items: sampleItems,
    searchable: true,
    searchPlaceholder: "Search settings...",
    allowMultiple: true,
    ariaLabel: "Searchable settings accordion",
  },
};

export const SingleExpansion: Story = {
  args: {
    items: sampleItems,
    allowMultiple: false,
    defaultExpandedIds: ["panel-1"],
    ariaLabel: "Settings accordion with single panel expansion",
  },
};

export const CustomStyling: Story = {
  args: {
    items: sampleItems,
    allowMultiple: true,
    className: "max-w-2xl",
    itemClassName: "custom-item",
    ariaLabel: "Custom styled accordion",
  },
};

export const OverflowVisibleContent: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "The second item sets `contentOverflowVisible`, so its popover is not clipped by the panel; the first item uses the default clipping. A panel with the option opens and closes without the height animation.",
      },
    },
  },
  args: {
    items: [
      {
        id: "overflow-hidden",
        header: "Content overflow hidden (default)",
        content: (
          <div className="relative h-10">
            <div className="border-secondary-accent absolute top-6 left-0 z-10 w-64 rounded-lg border bg-white p-3 shadow">
              This popover is clipped by the panel.
            </div>
          </div>
        ),
      },
      {
        id: "overflow-visible",
        header: "Content overflow visible",
        contentOverflowVisible: true,
        content: (
          <div className="relative h-10">
            <div className="border-secondary-accent absolute top-6 left-0 z-10 w-64 rounded-lg border bg-white p-3 shadow">
              This popover extends below the panel and is not clipped.
            </div>
          </div>
        ),
      },
    ],
    allowMultiple: true,
    defaultExpandedIds: ["overflow-hidden", "overflow-visible"],
    ariaLabel: "Accordion with overflowing content",
  },
};

export const MinimalExample: Story = {
  args: {
    items: [
      {
        id: "simple-1",
        header: "Simple Header 1",
        content: "Simple content for the first panel.",
      },
      {
        id: "simple-2",
        header: "Simple Header 2",
        content: "Simple content for the second panel.",
      },
      {
        id: "simple-3",
        header: "Simple Header 3",
        content: "Simple content for the third panel.",
      },
    ],
    ariaLabel: "Simple accordion example",
  },
};

export const ControlledMode: Story = {
  render: function Render() {
    const [expandedIds, setExpandedIds] = React.useState<string[]>(["panel-1"]);

    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          <button
            onClick={() => setExpandedIds(["panel-1"])}
            className="rounded bg-blue-500 px-3 py-1 text-sm text-white"
          >
            Expand Panel 1
          </button>
          <button
            onClick={() => setExpandedIds(["panel-2"])}
            className="rounded bg-blue-500 px-3 py-1 text-sm text-white"
          >
            Expand Panel 2
          </button>
          <button
            onClick={() => setExpandedIds([])}
            className="rounded bg-red-500 px-3 py-1 text-sm text-white"
          >
            Collapse All
          </button>
        </div>
        <AdvancedAccordion
          items={sampleItems.slice(0, 3)}
          expandedIds={expandedIds}
          onExpandedChange={setExpandedIds}
          ariaLabel="Controlled accordion example"
        />
      </div>
    );
  },
};

export const FilterExample: Story = {
  render: function Render() {
    const [expandedIds, setExpandedIds] = React.useState<string[]>([
      "assignee",
    ]);

    const filterItems = [
      {
        id: "assignee",
        header: "Assignee",
        content: (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-xs text-purple-800">
                John Smith
              </span>
              <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-xs text-purple-800">
                Sarah Johnson
              </span>
              <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-xs text-purple-800">
                Mike Chen
              </span>
            </div>
          </div>
        ),
      },
      {
        id: "label",
        header: (
          <div className="flex items-center gap-3">
            <span>Label</span>
            <span className="inline-flex items-center rounded-full bg-neutral-50 px-2 py-1 text-xs text-gray-600">
              7
            </span>
          </div>
        ),
        content: (
          <div className="space-y-3">
            <InputField
              placeholder="Search labels..."
              rightIcon={<SearchIcon />}
              type="search"
              variant="sm"
              className="w-full"
            />
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-xs text-purple-800">
                  Bug
                </span>
                <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-xs text-purple-800">
                  Feature
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-full bg-cyan-100 px-3 py-1 text-xs text-cyan-800">
                  Enhancement
                </span>
                <span className="inline-flex items-center rounded-full bg-cyan-100 px-3 py-1 text-xs text-cyan-800">
                  Documentation
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-full bg-cyan-100 px-3 py-1 text-xs text-cyan-800">
                  Testing
                </span>
                <span className="inline-flex items-center rounded-full bg-cyan-100 px-3 py-1 text-xs text-cyan-800">
                  UI/UX
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-full bg-cyan-100 px-3 py-1 text-xs text-cyan-800">
                  Backend
                </span>
                <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs text-orange-800">
                  Priority
                </span>
              </div>
            </div>
          </div>
        ),
      },
      {
        id: "item-type",
        header: "Item type",
        content: (
          <div className="space-y-3">
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Epic</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Story</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Task</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Bug</span>
              </label>
            </div>
          </div>
        ),
      },
      {
        id: "priority",
        header: "Priority",
        content: (
          <div className="space-y-3">
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">High</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Medium</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Low</span>
              </label>
            </div>
          </div>
        ),
      },
    ];

    return (
      <div className="w-72 space-y-4 rounded-xl border border-gray-200 bg-white p-3">
        <div className="flex items-center justify-between">
          <div className="text-base font-medium text-black">Filter By</div>
          <button className="rounded-full py-2 text-xs text-black">
            Clear all
          </button>
        </div>
        <AdvancedAccordion
          items={filterItems}
          expandedIds={expandedIds}
          onExpandedChange={setExpandedIds}
          allowMultiple={true}
          ariaLabel="Filter options accordion"
          className="w-full"
        />
      </div>
    );
  },
};

// Enhanced Filter Example with clickable items and search
export const FilterWithClickableItems: Story = {
  render: function Render() {
    const [expandedIds, setExpandedIds] = useState<string[]>([
      "assignee",
      "label",
    ]);
    const [selectedItems, setSelectedItems] = useState<
      AdvancedAccordionContentItem[]
    >([]);

    const handleItemClick = (item: AdvancedAccordionContentItem) => {
      setSelectedItems((prev) => {
        const exists = prev.find((selected) => selected.id === item.id);
        if (exists) {
          return prev.filter((selected) => selected.id !== item.id);
        }
        return [...prev, item];
      });
    };

    const isSelected = (itemId: string) => {
      return selectedItems.some((item) => item.id === itemId);
    };

    // Note: This story demonstrates the contentSearchable prop
    // - Assignee section: contentSearchable: false (no search input)
    // - Label section: contentSearchable: true (shows search input)
    // - Priority section: contentSearchable not specified (defaults to true)

    const assigneeItems: AdvancedAccordionContentItem[] = [
      {
        id: "user1",
        filterId: "user1",
        label: "John Doe",
        value: "john@example.com",
        onClick: handleItemClick,
      },
      {
        id: "user2",
        filterId: "user2",
        label: "Jane Smith",
        value: "jane@example.com",
        onClick: handleItemClick,
      },
      {
        id: "user3",
        filterId: "user3",
        label: "Mike Johnson",
        value: "mike@example.com",
        onClick: handleItemClick,
      },
      {
        id: "user4",
        filterId: "user4",
        label: "Sarah Wilson",
        value: "sarah@example.com",
        onClick: handleItemClick,
      },
      {
        id: "user5",
        filterId: "user5",
        label: "David Brown",
        value: "david@example.com",
        onClick: handleItemClick,
      },
    ];

    const labelItems: AdvancedAccordionContentItem[] = [
      {
        id: "bug",
        filterId: "bug",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-500"></div>
            <span>Bug</span>
          </div>
        ),
        value: "bug",
        onClick: handleItemClick,
      },
      {
        id: "feature",
        filterId: "feature",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-blue-500"></div>
            <span>Feature</span>
          </div>
        ),
        value: "feature",
        onClick: handleItemClick,
      },
      {
        id: "enhancement",
        filterId: "enhancement",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-green-500"></div>
            <span>Enhancement</span>
          </div>
        ),
        value: "enhancement",
        onClick: handleItemClick,
      },
      {
        id: "documentation",
        filterId: "documentation",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
            <span>Documentation</span>
          </div>
        ),
        value: "documentation",
        onClick: handleItemClick,
      },
      {
        id: "urgent",
        filterId: "urgent",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-purple-500"></div>
            <span>Urgent</span>
          </div>
        ),
        value: "urgent",
        onClick: handleItemClick,
      },
      {
        id: "question",
        filterId: "question",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-orange-500"></div>
            <span>Question</span>
          </div>
        ),
        value: "question",
        onClick: handleItemClick,
      },
      {
        id: "wontfix",
        filterId: "wontfix",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-gray-500"></div>
            <span>Won't Fix</span>
          </div>
        ),
        value: "wontfix",
        onClick: handleItemClick,
      },
    ];

    const priorityItems: AdvancedAccordionContentItem[] = [
      {
        id: "high",
        filterId: "high",
        label: (
          <div className="flex items-center gap-2">
            <span className="text-red-600">🔴</span>
            <span>High Priority</span>
          </div>
        ),
        value: "high",
        onClick: handleItemClick,
      },
      {
        id: "medium",
        filterId: "medium",
        label: (
          <div className="flex items-center gap-2">
            <span className="text-yellow-600">🟡</span>
            <span>Medium Priority</span>
          </div>
        ),
        value: "medium",
        onClick: handleItemClick,
      },
      {
        id: "low",
        filterId: "low",
        label: (
          <div className="flex items-center gap-2">
            <span className="text-green-600">🟢</span>
            <span>Low Priority</span>
          </div>
        ),
        value: "low",
        onClick: handleItemClick,
      },
    ];

    const filterItems = [
      {
        id: "assignee",
        header: "Assignee",
        contentItems: assigneeItems.map((item) => ({
          ...item,
          label: (
            <div
              className={`flex w-full items-center justify-between ${isSelected(item.id) ? "text-primary-accent font-medium" : ""}`}
            >
              <span>{item.label}</span>
              {isSelected(item.id) && (
                <span className="text-primary-accent">✓</span>
              )}
            </div>
          ),
        })),

        contentSearchPlaceholder: "Search assignees...",
        contentSearchable: false, // Hide search for assignee section
        badge: (
          <Label className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-800">
            {assigneeItems.filter((item) => isSelected(item.id)).length}
          </Label>
        ),
      },
      {
        id: "label",
        header: "Label",
        contentItems: labelItems.map((item) => ({
          ...item,
          label: (
            <div
              className={`flex w-full items-center justify-between ${isSelected(item.id) ? "text-primary-accent font-medium" : ""}`}
            >
              <span>{item.label}</span>
              {isSelected(item.id) && (
                <span className="text-primary-accent">✓</span>
              )}
            </div>
          ),
        })),
        contentSearchable: true, // Show search for label section
        contentSearchPlaceholder: "Search labels...",
        badge: (
          <Label className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-800">
            {labelItems.filter((item) => isSelected(item.id)).length}
          </Label>
        ),
      },
      {
        id: "priority",
        header: "Priority",
        contentItems: priorityItems.map((item) => ({
          ...item,
          label: (
            <div
              className={`flex w-full items-center justify-between ${isSelected(item.id) ? "text-primary-accent font-medium" : ""}`}
            >
              <span>{item.label}</span>
              {isSelected(item.id) && (
                <span className="text-primary-accent">✓</span>
              )}
            </div>
          ),
        })),
        // contentSearchable not specified, defaults to true
        badge: (
          <Label className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-800">
            {priorityItems.filter((item) => isSelected(item.id)).length}
          </Label>
        ),
      },
      {
        id: "itemtype",
        header: "Item Type",
        content: (
          <div className="space-y-3">
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Task</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Bug</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm">Story</span>
              </label>
            </div>
          </div>
        ),
      },
    ];

    return (
      <div className="h-[1000px] w-80 space-y-4">
        <div className="h-[1000px]rounded-xl w-full border border-gray-200 bg-white p-3">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-base font-medium text-black">Filter By</div>
            <button
              className="hover:text-primary-accent rounded-full py-2 text-xs text-black transition-colors"
              onClick={() => setSelectedItems([])}
            >
              Clear all
            </button>
          </div>
          <AdvancedAccordion
            items={filterItems}
            expandedIds={expandedIds}
            onExpandedChange={setExpandedIds}
            allowMultiple={true}
            ariaLabel="Filter options accordion"
            className="w-full"
          />
        </div>

        {/* Display selected items */}
        {selectedItems.length > 0 && (
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
            <h4 className="mb-2 text-sm font-medium text-gray-900">
              Selected Filters:
            </h4>
            <div className="flex flex-wrap gap-2">
              {selectedItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-primary-accent/10 text-primary-accent inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs"
                >
                  <span>
                    {typeof item.label === "string"
                      ? item.label
                      : String(item.value || item.id)}
                  </span>
                  <button
                    className="hover:text-primary-accent/70"
                    onClick={() => handleItemClick(item)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  },
};

// Story specifically to showcase the isSelected functionality
export const WithSelectedItems: Story = {
  render: function Render() {
    const [selectedItems, setSelectedItems] = useState<string[]>([
      "user2",
      "priority-high",
      "status-active",
    ]);

    const handleItemClick = (item: AdvancedAccordionContentItem) => {
      setSelectedItems((prev) => {
        const isCurrentlySelected = prev.includes(item.id);
        if (isCurrentlySelected) {
          return prev.filter((id) => id !== item.id);
        }
        return [...prev, item.id];
      });
    };

    const teamMembers: AdvancedAccordionContentItem[] = [
      {
        id: "user1",
        filterId: "user1",
        label: (
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-sm font-medium text-white">
              JD
            </div>
            <div>
              <div className="font-medium">John Doe</div>
              <div className="text-sm text-gray-500">Frontend Developer</div>
            </div>
          </div>
        ),
        value: "john.doe@company.com",
        isSelected: selectedItems.includes("user1"),
        onClick: handleItemClick,
      },
      {
        id: "user2",
        filterId: "user2",
        label: (
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500 text-sm font-medium text-white">
              JS
            </div>
            <div>
              <div className="font-medium">Jane Smith</div>
              <div className="text-sm text-gray-500">Backend Developer</div>
            </div>
          </div>
        ),
        value: "jane.smith@company.com",
        isSelected: selectedItems.includes("user2"),
        onClick: handleItemClick,
      },
      {
        id: "user3",
        filterId: "user3",
        label: (
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-sm font-medium text-white">
              MW
            </div>
            <div>
              <div className="font-medium">Mike Wilson</div>
              <div className="text-sm text-gray-500">UI/UX Designer</div>
            </div>
          </div>
        ),
        value: "mike.wilson@company.com",
        isSelected: selectedItems.includes("user3"),
        onClick: handleItemClick,
      },
      {
        id: "user4",
        filterId: "user4",
        label: (
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-sm font-medium text-white">
              SB
            </div>
            <div>
              <div className="font-medium">Sarah Brown</div>
              <div className="text-sm text-gray-500">Product Manager</div>
            </div>
          </div>
        ),
        value: "sarah.brown@company.com",
        isSelected: selectedItems.includes("user4"),
        onClick: handleItemClick,
      },
      {
        id: "user5",
        filterId: "user5",
        label: (
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-sm font-medium text-white">
              DC
            </div>
            <div>
              <div className="font-medium">David Chen</div>
              <div className="text-sm text-gray-500">DevOps Engineer</div>
            </div>
          </div>
        ),
        value: "david.chen@company.com",
        isSelected: selectedItems.includes("user5"),
        onClick: handleItemClick,
        disabled: true, // Show disabled state as well
      },
    ];

    const priorityItems: AdvancedAccordionContentItem[] = [
      {
        id: "priority-critical",
        filterId: "priority-critical",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-red-600"></div>
            <span>Critical</span>
            <span className="ml-auto text-xs text-gray-500">P0</span>
          </div>
        ),
        value: "critical",
        isSelected: selectedItems.includes("priority-critical"),
        onClick: handleItemClick,
      },
      {
        id: "priority-high",
        filterId: "priority-high",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-orange-500"></div>
            <span>High Priority</span>
            <span className="ml-auto text-xs text-gray-500">P1</span>
          </div>
        ),
        value: "high",
        isSelected: selectedItems.includes("priority-high"),
        onClick: handleItemClick,
      },
      {
        id: "priority-medium",
        filterId: "priority-medium",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
            <span>Medium Priority</span>
            <span className="ml-auto text-xs text-gray-500">P2</span>
          </div>
        ),
        value: "medium",
        isSelected: selectedItems.includes("priority-medium"),
        onClick: handleItemClick,
      },
      {
        id: "priority-low",
        filterId: "priority-low",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-green-500"></div>
            <span>Low Priority</span>
            <span className="ml-auto text-xs text-gray-500">P3</span>
          </div>
        ),
        value: "low",
        isSelected: selectedItems.includes("priority-low"),
        onClick: handleItemClick,
      },
    ];

    const statusItems: AdvancedAccordionContentItem[] = [
      {
        id: "status-active",
        filterId: "status-active",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-500"></div>
            <span>Active</span>
          </div>
        ),
        value: "active",
        isSelected: selectedItems.includes("status-active"),
        onClick: handleItemClick,
      },
      {
        id: "status-pending",
        filterId: "status-pending",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-yellow-500"></div>
            <span>Pending</span>
          </div>
        ),
        value: "pending",
        isSelected: selectedItems.includes("status-pending"),
        onClick: handleItemClick,
      },
      {
        id: "status-inactive",
        filterId: "status-inactive",
        label: (
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-gray-400"></div>
            <span>Inactive</span>
          </div>
        ),
        value: "inactive",
        isSelected: selectedItems.includes("status-inactive"),
        onClick: handleItemClick,
      },
    ];

    const accordionItems = [
      {
        id: "team-section",
        header: (
          <div className="flex items-center gap-2">
            <span className="font-medium">Team Members</span>
            {selectedItems.some((id) => id.startsWith("user")) && (
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
                {selectedItems.filter((id) => id.startsWith("user")).length}
              </div>
            )}
          </div>
        ),
        contentItems: teamMembers,

        contentSearchPlaceholder: "Search team members...",
        noContentItemsFoundText: "No team members found matching your search.",
        noContentItemsAvailableText: "No team members available.",
      },
      {
        id: "priority-section",
        header: (
          <div className="flex items-center gap-2">
            <span className="font-medium">Priority Levels</span>
            {selectedItems.some((id) => id.startsWith("priority")) && (
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white">
                {selectedItems.filter((id) => id.startsWith("priority")).length}
              </div>
            )}
          </div>
        ),
        contentItems: priorityItems,

        noContentItemsAvailableText: "No priority levels configured.",
      },
      {
        id: "status-section",
        header: (
          <div className="flex items-center gap-2">
            <span className="font-medium">Status Options</span>
            {selectedItems.some((id) => id.startsWith("status")) && (
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-xs font-bold text-white">
                {selectedItems.filter((id) => id.startsWith("status")).length}
              </div>
            )}
          </div>
        ),
        contentItems: statusItems,

        noContentItemsAvailableText: "No status options available.",
      },
    ];

    return (
      <div className="mx-auto max-w-md space-y-6">
        <div className="text-center">
          <h3 className="mb-2 text-lg font-semibold text-gray-900">
            Interactive Selection Demo
          </h3>
          <p className="text-sm text-gray-600">
            Click on items to see the isSelected background highlighting in
            action. Selected items show with a primary background color.
          </p>
        </div>

        <AdvancedAccordion
          items={accordionItems}
          allowMultiple={true}
          defaultExpandedIds={["team-section", "priority-section"]}
          ariaLabel="Interactive selection demo accordion"
          className="rounded-lg border border-gray-200"
        />

        {/* Display selected items summary */}
        {selectedItems.length > 0 && (
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
            <h4 className="mb-2 font-medium text-blue-900">
              Selected Items ({selectedItems.length})
            </h4>
            <div className="space-y-1 text-sm text-blue-700">
              {selectedItems.map((itemId) => {
                const allItems = [
                  ...teamMembers,
                  ...priorityItems,
                  ...statusItems,
                ];
                const item = allItems.find((i) => i.id === itemId);
                return (
                  <div key={itemId} className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                    <span>{String(item?.value || itemId)}</span>
                  </div>
                );
              })}
            </div>
            <button
              onClick={() => setSelectedItems([])}
              className="mt-3 text-xs text-blue-600 underline hover:text-blue-800"
            >
              Clear all selections
            </button>
          </div>
        )}
      </div>
    );
  },
};

// Story showcasing the selectedContentItemClassName prop and no hover change on selected items
export const CustomSelectedItemBackground: Story = {
  render: function Render() {
    const [selectedItems, setSelectedItems] = useState<string[]>(["status-1"]);

    const handleItemClick = (item: AdvancedAccordionContentItem) => {
      setSelectedItems((prev) =>
        prev.includes(item.id)
          ? prev.filter((id) => id !== item.id)
          : [...prev, item.id],
      );
    };

    const statusItems: AdvancedAccordionContentItem[] = [
      "To Do",
      "In Progress",
      "In Review",
      "Done",
    ].map((status, index) => ({
      id: `status-${index}`,
      filterId: `status-${index}`,
      label: status,
      value: status,
      isSelected: selectedItems.includes(`status-${index}`),
      onClick: handleItemClick,
    }));

    const accordionItems = [
      {
        id: "status-section",
        header: <span className="font-medium">Status</span>,
        contentItems: statusItems,
        contentSearchable: false,
      },
    ];

    return (
      <div className="w-80 space-y-4">
        <p className="text-sm text-gray-600">
          Selected items use the custom{" "}
          <code>selectedContentItemClassName</code> background and do{" "}
          <strong>not</strong> change color on hover. Unselected items still
          show the default hover background.
        </p>
        <AdvancedAccordion
          items={accordionItems}
          defaultExpandedIds={["status-section"]}
          selectedContentItemClassName="bg-primary-accent/10 text-primary-accent font-medium"
          ariaLabel="Accordion with custom selected item background"
          className="rounded-lg border border-gray-200"
        />
      </div>
    );
  },
};

export const CustomContentPadding: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "The second item sets `contentClassName` to replace the default `p-4` content padding; the first item keeps the default.",
      },
    },
  },
  args: {
    items: [
      {
        id: "default-padding",
        header: "Default content padding",
        content: <p className="text-sm">Content inside the default p-4.</p>,
      },
      {
        id: "custom-padding",
        header: "Custom content padding",
        contentClassName: "px-4 pb-2",
        content: <p className="text-sm">Content with px-4 pb-2 padding.</p>,
      },
    ],
    allowMultiple: true,
    defaultExpandedIds: ["default-padding", "custom-padding"],
    ariaLabel: "Accordion with custom content padding",
  },
};
