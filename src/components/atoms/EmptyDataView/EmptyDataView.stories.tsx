import type { Meta, StoryObj } from "@storybook/react";
import EmptyDataView from "./EmptyDataView";
import React from "react";
import { fn } from "storybook/test";
import { PlusIcon } from "../../../icons";

const meta: Meta<typeof EmptyDataView> = {
  title: "Components/Atoms/EmptyDataView",
  component: EmptyDataView,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "EmptyDataView displays a placeholder when no data is available, featuring a customizable icon (defaults to SearchIcon), title, and description. Used for empty states in tables, lists, and data grids to provide clear feedback to users. The component is not keyboard focusable but remains fully accessible to screen readers through semantic markup using role='region', aria-labelledby, and aria-describedby attributes.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    icon: {
      control: { type: "object" },
      description:
        "Optional custom icon to display. Defaults to SearchIcon if not provided.",
    },
    title: {
      control: { type: "text" },
      description: "The main heading text displayed in the empty state",
    },
    description: {
      control: { type: "text" },
      description:
        "The descriptive text that provides additional context or instructions",
    },
    className: {
      control: { type: "object" },
      description:
        "Optional CSS classes for customizing the appearance of wrapper, title, and description",
    },
    secondaryButton: {
      control: { type: "object" },
      description:
        "Optional ButtonV2Props object for a second action. Renders before the button, with no default icon.",
    },
    button: {
      control: { type: "object" },
      description:
        "Optional ButtonV2Props object. When provided, renders a ButtonV2 with the given props spread onto it. Defaults: type='button', icon=PlusIcon, iconPosition='end'.",
    },
  },
  args: {
    title: "No data found",
    description:
      "Try adjusting your search or filter to find what you're looking for.",
  },
} satisfies Meta<typeof EmptyDataView>;

export default meta;
type Story = StoryObj<typeof meta>;

// Default empty data view
export const Default: Story = {
  args: {
    title: "No data found",
    description:
      "Try adjusting your search or filter to find what you're looking for.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Default empty data view with standard messaging for when no data is available.",
      },
    },
  },
};

// Custom icon examples
export const CustomIcons: Story = {
  render: () => (
    <div className="flex max-w-6xl flex-col gap-8 p-4">
      <div className="mb-4 text-lg font-semibold">Custom Icon Examples</div>
      <p className="mb-4 text-sm text-gray-600">
        The EmptyDataView component accepts a custom icon prop. If no icon is
        provided, it defaults to SearchIcon.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Default Icon (SearchIcon)
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="Default search icon"
              description="Uses the default SearchIcon when no custom icon is provided."
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">No Icon</h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              icon={null}
              title="No icon displayed"
              description="Pass null to the icon prop to display no icon at all."
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Custom Text Icon
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              icon={<div className="text-4xl">📝</div>}
              title="Custom emoji icon"
              description="Use any React node as an icon, including emojis or text."
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Custom SVG Icon
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              icon={
                <svg
                  className="h-12 w-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              }
              title="Custom SVG icon"
              description="Use custom SVG icons for specific contexts like documents or files."
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Multiple Elements
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              icon={
                <div className="flex flex-col items-center gap-1">
                  <div className="text-3xl">🚀</div>
                  <div className="text-xs text-gray-500">Coming Soon</div>
                </div>
              }
              title="Complex icon content"
              description="Combine multiple elements to create rich icon displays."
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Styled Icon
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              icon={
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
                  <div className="text-2xl text-blue-600">💡</div>
                </div>
              }
              title="Styled icon container"
              description="Create styled containers around your icons for enhanced visual appeal."
            />
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-4">
        <h4 className="mb-2 text-sm font-medium text-green-800">
          Icon Customization Tips:
        </h4>
        <ul className="space-y-1 text-xs text-green-700">
          <li>
            • Pass <code className="rounded bg-green-100 px-1">null</code> to
            hide the icon completely
          </li>
          <li>• Use emojis for quick visual indicators</li>
          <li>
            • SVG icons should have appropriate sizing (w-12 h-12 recommended)
          </li>
          <li>• Consider accessibility - icons are marked as aria-hidden</li>
          <li>• Match icon style with your overall design system</li>
        </ul>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples demonstrating the flexible icon system. The component accepts any React node as an icon, defaults to SearchIcon, and can be hidden entirely by passing null.",
      },
    },
  },
};

// Search results empty state
export const NoSearchResults: Story = {
  args: {
    title: "No search results",
    description:
      "We couldn't find anything matching your search. Try different keywords or check your spelling.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Empty state specifically for search results when no matches are found.",
      },
    },
  },
};

// Filter results empty state
export const NoFilterResults: Story = {
  args: {
    title: "No items match your filters",
    description: "Clear or adjust your filters to see more results.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Empty state for when applied filters result in no matching data.",
      },
    },
  },
};

// Table empty state
export const EmptyTable: Story = {
  args: {
    title: "No records found",
    description: "This table is currently empty. Add some data to get started.",
  },
  parameters: {
    docs: {
      description: {
        story: "Empty state for data tables when no records are available.",
      },
    },
  },
};

// Custom styling example
export const CustomStyling: Story = {
  args: {
    title: "Custom styled empty view",
    description:
      "This example shows how to customize the appearance using className props.",
    className: {
      wrapper:
        "bg-gray-50 p-8 rounded-lg border-2 border-dashed border-gray-300",
      title: "text-blue-600 font-bold",
      description: "text-gray-500 italic",
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example demonstrating custom styling capabilities using the className prop.",
      },
    },
  },
};

// Long text content
export const LongTextContent: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <EmptyDataView {...args} />
    </div>
  ),
  args: {
    title: "No dashboard data available at this time",
    description:
      "It looks like there's no data to display in your dashboard right now. This could be because you haven't added any content yet, or the data is still being processed. Please check back later or contact support if you believe this is an error.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example showing how the component handles longer text content with proper wrapping.",
      },
    },
  },
};

// Short text content
export const ShortTextContent: Story = {
  args: {
    title: "Empty",
    description: "No data",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Example with minimal text content showing the component's flexibility.",
      },
    },
  },
};

// Common use cases showcase
export const CommonUseCases: Story = {
  render: () => (
    <div className="flex max-w-6xl flex-col gap-8 p-4">
      <div className="mb-4 text-lg font-semibold">
        Common Empty Data View Use Cases
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            User Management
          </h3>
          <div className="rounded-lg border p-4">
            <EmptyDataView
              icon={<div className="text-4xl">👥</div>}
              title="No users found"
              description="Add your first user to get started with team management."
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Project Dashboard
          </h3>
          <div className="rounded-lg border p-4">
            <EmptyDataView
              icon={<div className="text-4xl">📋</div>}
              title="No projects yet"
              description="Create your first project to start tracking progress and collaborating with your team."
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">Task List</h3>
          <div className="rounded-lg border p-4">
            <EmptyDataView
              icon={<div className="text-4xl">✅</div>}
              title="All tasks completed!"
              description="Great job! You've completed all your tasks. Take a break or add new ones."
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Notifications
          </h3>
          <div className="rounded-lg border p-4">
            <EmptyDataView
              icon={<div className="text-4xl">🔔</div>}
              title="No new notifications"
              description="You're all caught up! Check back later for updates."
            />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Showcase of common use cases across different application contexts with appropriate messaging.",
      },
    },
  },
};

// Interactive example
export const Interactive: Story = {
  args: {
    title: "Interactive empty view",
    description:
      "Use the controls below to customize the title and description.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "Interactive example where you can modify the title and description using Storybook controls.",
      },
    },
  },
};

// Different container sizes
export const ResponsiveContainers: Story = {
  render: () => (
    <div className="flex flex-col gap-6 p-4">
      <div className="mb-2 text-lg font-semibold">
        Responsive Container Examples
      </div>

      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-600">
          Small Container (300px)
        </h3>
        <div className="w-[300px] rounded-lg border">
          <EmptyDataView
            title="No items"
            description="This container shows how the component adapts to smaller spaces."
          />
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-600">
          Medium Container (500px)
        </h3>
        <div className="w-[500px] rounded-lg border">
          <EmptyDataView
            title="No data available"
            description="Medium-sized container example showing comfortable spacing and readability."
          />
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-sm font-medium text-gray-600">
          Large Container (800px)
        </h3>
        <div className="w-[800px] rounded-lg border">
          <EmptyDataView
            title="No content to display"
            description="Large container example demonstrating how the component maintains proper proportions and center alignment in wider spaces."
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing how the component behaves in different container sizes while maintaining proper alignment and readability.",
      },
    },
  },
};

// Error states
export const ErrorStates: Story = {
  render: () => (
    <div className="flex max-w-4xl flex-col gap-6 p-4">
      <div className="mb-2 text-lg font-semibold">Error State Examples</div>

      <div>
        <h3 className="text-md mb-2 font-medium text-gray-700">
          Connection Error
        </h3>
        <EmptyDataView
          icon={<div className="text-4xl">🌐</div>}
          title="Unable to load data"
          description="Please check your internet connection and try again."
          className={{
            wrapper: "rounded-lg border border-red-200 bg-red-50",
            title: "text-red-800",
            description: "text-red-600",
          }}
        />
      </div>

      <div>
        <h3 className="text-md mb-2 font-medium text-gray-700">
          Permission Error
        </h3>
        <EmptyDataView
          icon={<div className="text-4xl">🔒</div>}
          title="Access denied"
          description="You don't have permission to view this content. Contact your administrator."
          className={{
            wrapper: "rounded-lg border border-orange-200 bg-orange-50",
            title: "text-orange-800",
            description: "text-orange-600",
          }}
        />
      </div>

      <div>
        <h3 className="text-md mb-2 font-medium text-gray-700">
          Timeout Error
        </h3>
        <EmptyDataView
          icon={<div className="text-4xl">⏱️</div>}
          title="Request timed out"
          description="The request is taking longer than expected. Please try again."
          className={{
            wrapper: "rounded-lg border border-yellow-200 bg-yellow-50",
            title: "text-yellow-800",
            description: "text-yellow-600",
          }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples of using EmptyDataView for error states with appropriate styling and messaging.",
      },
    },
  },
};

// Accessibility focused
export const AccessibilityFocused: Story = {
  render: () => (
    <div className="flex max-w-4xl flex-col gap-6 p-4">
      <div className="mb-2 text-lg font-semibold">Accessibility Features</div>

      <div>
        <h3 className="text-md mb-2 font-medium text-gray-700">
          Screen Reader Accessible (Non-Focusable)
        </h3>
        <div className="rounded-lg border p-2">
          <EmptyDataView
            title="Accessible empty state"
            description="This component uses semantic HTML elements and proper text hierarchy. It's accessible to screen readers but not keyboard focusable."
          />
        </div>
        <p className="mt-2 text-sm text-gray-600">
          ↑ This component is not keyboard focusable but screen readers can
          still access the content via role="region" and proper heading
          hierarchy.
        </p>
      </div>

      <div>
        <h3 className="text-md mb-2 font-medium text-gray-700">
          Semantic Markup Structure
        </h3>
        <div className="rounded-lg border p-2">
          <EmptyDataView
            title="Semantic markup structure"
            description="Uses aria-labelledby and aria-describedby to create relationships between the region, title, and description elements."
          />
        </div>
        <p className="mt-2 text-sm text-gray-600">
          ↑ The region is labeled by the h2 heading and described by the
          paragraph, creating proper ARIA relationships.
        </p>
      </div>

      <div>
        <h3 className="text-md mb-2 font-medium text-gray-700">
          Screen Reader Navigation
        </h3>
        <div className="rounded-lg border p-2">
          <EmptyDataView
            title="Screen reader friendly"
            description="Screen reader users can navigate to this content using landmark navigation (role=region) or heading navigation (h2)."
          />
        </div>
        <p className="mt-2 text-sm text-gray-600">
          ↑ Screen readers can find this content via landmarks (Ctrl+; in NVDA)
          or headings (H key in NVDA/JAWS).
        </p>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Comprehensive examples of accessibility features for screen readers. The component uses role='region' for landmark navigation, proper heading hierarchy (h2) for heading navigation, and aria-describedby relationships. While not keyboard focusable, it remains fully accessible to assistive technologies.",
      },
    },
  },
};

// Screen reader navigation example
export const ScreenReaderNavigation: Story = {
  render: () => (
    <div className="flex max-w-4xl flex-col gap-6 p-4">
      <div className="mb-2 text-lg font-semibold">
        Screen Reader Navigation Test
      </div>
      <p className="mb-4 text-sm text-gray-600">
        Use screen reader landmark navigation (Ctrl+; in NVDA) or heading
        navigation (H key) to navigate between empty states. Each component
        provides semantic markup for assistive technologies.
      </p>

      <div className="space-y-4">
        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            First Empty State Region
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="First empty state"
              description="This is the first empty state region. Screen readers can navigate here using landmarks."
            />
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            Second Empty State Region
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="Second empty state"
              description="This is the second empty state region with proper semantic markup."
            />
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            Third Empty State Region
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="Third empty state"
              description="This empty state demonstrates consistent semantic structure for screen readers."
            />
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            Fourth Empty State Region
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="Fourth empty state"
              description="This is the final empty state in this navigation test sequence."
            />
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-lg bg-gray-50 p-4">
        <h4 className="mb-2 text-sm font-medium text-gray-700">
          Screen Reader Navigation Tips:
        </h4>
        <ul className="space-y-1 text-xs text-gray-600">
          <li>
            • Use landmark navigation to jump between regions (Ctrl+; in NVDA)
          </li>
          <li>
            • Use heading navigation to jump between h2 titles (H key in
            NVDA/JAWS)
          </li>
          <li>
            • Each region is labeled by its title and described by its content
          </li>
          <li>• All content is accessible without keyboard focus</li>
        </ul>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Demonstration of screen reader navigation capabilities. Empty states are not keyboard focusable but provide full accessibility through semantic markup, landmark navigation (role=region), and heading navigation (h2 elements).",
      },
    },
  },
};

// Custom height variations
export const CustomHeight: Story = {
  render: () => (
    <div className="flex max-w-6xl flex-col gap-6 p-4">
      <div className="mb-2 text-lg font-semibold">Custom Height Examples</div>
      <p className="mb-4 text-sm text-gray-600">
        The EmptyDataView component has a default height of 372px, but you can
        customize it using the className.wrapper prop.
      </p>

      <div className="space-y-6">
        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Default Height (372px)
          </h3>
          <div className="rounded-lg border">
            <EmptyDataView
              title="Default height"
              description="This shows the component's default height of 372px with standard spacing."
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Compact Height (200px)
          </h3>
          <div className="rounded-lg border">
            <EmptyDataView
              title="Compact empty state"
              description="Reduced height for smaller spaces or when vertical space is limited."
              className={{
                wrapper: "h-[200px]",
              }}
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Medium Height (300px)
          </h3>
          <div className="rounded-lg border">
            <EmptyDataView
              title="Medium height state"
              description="A balanced height that works well in most dashboard contexts."
              className={{
                wrapper: "h-[300px]",
              }}
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Tall Height (500px)
          </h3>
          <div className="rounded-lg border">
            <EmptyDataView
              title="Tall empty state"
              description="Increased height for prominent placement or when you want to emphasize the empty state."
              className={{
                wrapper: "h-[500px]",
              }}
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Auto Height (min-height)
          </h3>
          <div className="rounded-lg border">
            <EmptyDataView
              title="Flexible height"
              description="Uses min-height instead of fixed height, allowing the content to determine the actual height while maintaining a minimum."
              className={{
                wrapper: "h-auto min-h-[250px]",
              }}
            />
          </div>
        </div>

        <div>
          <h3 className="text-md mb-2 font-medium text-gray-700">
            Full Container Height
          </h3>
          <div className="h-[400px] rounded-lg border">
            <EmptyDataView
              title="Full height container"
              description="Takes the full height of its container using h-full class."
              className={{
                wrapper: "h-full",
              }}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4">
        <h4 className="mb-2 text-sm font-medium text-blue-800">
          Height Customization Tips:
        </h4>
        <ul className="space-y-1 text-xs text-blue-700">
          <li>
            • Use <code className="rounded bg-blue-100 px-1">h-[200px]</code>{" "}
            for compact spaces
          </li>
          <li>
            • Use <code className="rounded bg-blue-100 px-1">h-full</code> to
            fill container height
          </li>
          <li>
            • Use{" "}
            <code className="rounded bg-blue-100 px-1">min-h-[250px]</code> for
            flexible height with minimum
          </li>
          <li>• Consider your content hierarchy when choosing height</li>
          <li>• Test across different screen sizes</li>
        </ul>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Examples showing how to customize the height of the EmptyDataView component using the className.wrapper prop. Demonstrates various height options from compact to tall layouts, including flexible height approaches.",
      },
    },
  },
};

// Different content types
export const ContentVariations: Story = {
  render: () => (
    <div className="flex max-w-5xl flex-col gap-6 p-4">
      <div className="mb-2 text-lg font-semibold">Content Type Variations</div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            Question Format
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="Looking for something specific?"
              description="Try using different search terms or browse our categories."
            />
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            Action Oriented
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="Get started now"
              description="Add your first item to begin organizing your workflow."
            />
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            Informational
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="Data will appear here"
              description="Once you have data to display, it will show up in this area."
            />
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            Encouraging
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="You're doing great!"
              description="Keep up the good work. New content will appear as you progress."
            />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "Different content approaches including questions, actions, information, and encouragement.",
      },
    },
  },
};

// With button variant
export const WithButton: Story = {
  render: () => (
    <div className="flex max-w-5xl flex-col gap-6 p-4">
      <div className="mb-2 text-lg font-semibold">With Button Variants</div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            Primary Button (Default)
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="No projects yet"
              description="Create your first project to get started."
              button={{
                children: "Create Project",
                icon: <PlusIcon />,
                onClick: fn(),
              }}
            />
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            Secondary Button
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="Nothing here yet"
              description="Add items to see them listed here."
              button={{
                children: "Add Item",
                icon: <PlusIcon />,
                variant: "secondary",
                onClick: fn(),
              }}
            />
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">No Button</h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="All caught up!"
              description="There are no pending items at the moment."
            />
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            Error Button
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="Something went wrong"
              description="Please try again or contact support."
              button={{ children: "Retry", variant: "error", onClick: fn() }}
            />
          </div>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-medium text-gray-600">
            Line Button
          </h3>
          <div className="rounded-lg border p-2">
            <EmptyDataView
              title="No entries yet"
              description="Browse available options to get started."
              button={{ children: "Browse", variant: "line", onClick: fn() }}
            />
          </div>
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          "EmptyDataView with optional button config object. Supports all ButtonV2 variants (primary, secondary, tertiary, error, line). The button renders when the button prop is provided with text and onClick.",
      },
    },
  },
};

export const WithSecondaryButton: Story = {
  args: {
    title: "No meetings logged",
    description:
      "No meetings have been logged yet. Once you log meetings, they will be displayed here.",
    secondaryButton: {
      children: "Schedule a meeting",
      variant: "tertiary",
      onClick: fn(),
    },
    button: { children: "Log a meeting", onClick: fn() },
  },
  parameters: {
    docs: {
      description: {
        story:
          "EmptyDataView with a secondaryButton next to the button. The secondary button renders first, has no default icon, and takes any ButtonV2Props.",
      },
    },
  },
};
