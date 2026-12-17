import React, { useState } from "react";
import { Meta } from "@storybook/react";
import ListTable, { ListTableMenuLabels, ListTableProps } from "./ListTable";
import {
  PlusIcon,
  SortAscendingIcon,
  SortDescendingIcon,
} from "../../../icons";
import ButtonV2 from "../../atoms/ButtonV2/Button";
import { Tooltip } from "../../atoms/Tooltip";
import { Column, BaseRowData, SortConfig, GroupData } from "./types";

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

// Example Task type for demonstration/stories
export interface Task extends BaseRowData {
  key: React.ReactNode;
  title: React.ReactNode;
  status: React.ReactNode;
  priority: React.ReactNode;
  assignee: React.ReactNode;
  dueDate: React.ReactNode;
}

// ============================================================================
// MOCK DATA
// ============================================================================

const basicTasks: Task[] = [
  {
    id: "1",
    key: "SK-001",
    title: "Design user interface",
    status: "In Progress",
    priority: "High",
    assignee: "John Doe",
    dueDate: "2025-09-10",
  },
  {
    id: "2",
    key: "SK-002",
    title: "Implement authentication",
    status: "Todo",
    priority: "Medium",
    assignee: "Jane Smith",
    dueDate: "2025-09-15",
  },
  {
    id: "3",
    key: "SK-003",
    title: "Write unit tests",
    status: "Done",
    priority: "Low",
    assignee: "Bob Johnson",
    dueDate: "2025-09-05",
  },
  {
    id: "4",
    key: "SK-004",
    title: "Deploy to production",
    status: "Todo",
    priority: "High",
    assignee: "Alice Brown",
    dueDate: "2025-09-20",
  },
];

// ============================================================================
// COLUMN CONFIGURATIONS
// ============================================================================

const defaultColumns: Column[] = [
  {
    id: "id",
    title: "ID",
    field: "id",
    width: 100,
    minWidth: 80,
    resizable: true,
    draggable: false,
    visible: false,
  },
  {
    id: "key",
    title: "Key",
    field: "key",
    width: 100,
    minWidth: 80,
    resizable: true,
    draggable: false,
    visible: true,
  },
  {
    id: "title",
    title: "Title",
    field: "title",
    width: 300,
    minWidth: 200,
    resizable: true,
    draggable: true,
    visible: true,
  },
  {
    id: "status",
    title: "Status",
    field: "status",
    width: 150,
    minWidth: 120,
    resizable: true,
    draggable: true,
    visible: true,
  },
  {
    id: "priority",
    title: "Priority",
    field: "priority",
    width: 120,
    minWidth: 100,
    resizable: true,
    draggable: true,
    visible: true,
  },
  {
    id: "assignee",
    title: "Assignee",
    field: "assignee",
    width: 180,
    minWidth: 150,
    resizable: true,
    draggable: true,
    visible: true,
  },
  {
    id: "dueDate",
    title: "Due Date",
    field: "dueDate",
    width: 140,
    minWidth: 120,
    resizable: true,
    draggable: true,
    visible: true,
  },
];

// ============================================================================
// STORYBOOK META CONFIGURATION
// ============================================================================

export default {
  title: "Components/Organisms/ListTable",
  component: ListTable,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "A flexible ListTable component with resizable columns, draggable rows, grouping capabilities, and empty state support.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    // Data and columns
    data: {
      control: { type: "object" },
      description: "Array of grouped data to display in the table",
      table: {
        type: { summary: "GroupData<T>[]" },
      },
    },
    columnHeaders: {
      control: { type: "object" },
      description:
        "Array of column configurations. Set `headerAction` to show content such as a button on the right of a column header. Set `headerContent` to replace the column title text with your own content, such as a label with a badge under it. The header cell clips a plain `title` and adds an ellipsis. `headerContent` is not clipped, so a tooltip inside it can open outside the cell and the content handles its own overflow. Interactive `headerContent`, such as a focusable tooltip trigger, needs `draggable: false` on that column, because pressing it on a draggable column starts a column drag. `title` is still used for accessible names and menus. Set `isRowHeader: true` on one column only, the one that names the row (for example the item title), so screen readers announce it with each cell in that row. Do not set it on the `rowDragColumn`. It only changes the ARIA role, not the styling.",
      table: {
        type: { summary: "Column<T>[]" },
      },
    },

    // Event handlers
    onRowReorder: {
      action: "row reordered",
      description: "Callback fired when rows are reordered via drag and drop",
      table: {
        type: {
          summary:
            "(movingId: string, previousId?: string, nextId?: string) => void",
        },
      },
    },
    onColumnReorder: {
      action: "column reordered",
      description:
        "Callback fired when columns are reordered via drag and drop",
      table: {
        type: { summary: "(columns: Column<T>[]) => void" },
      },
    },
    onColumnResize: {
      action: "column resized",
      description: "Callback fired when a column is resized",
      table: {
        type: { summary: "(columnId: string, width: number) => void" },
      },
    },
    onColumnVisibilityChange: {
      action: "column visibility changed",
      description: "Callback fired when column visibility is toggled",
      table: {
        type: { summary: "(columns: Column<T>[]) => void" },
      },
    },
    onGroupToggle: {
      action: "group toggled",
      description: "Callback fired when a group is expanded/collapsed",
      table: {
        type: { summary: "(groupKey: string, isCollapsed: boolean) => void" },
      },
    },
    onSort: {
      action: "sorted",
      description: "Callback fired when sorting configuration changes",
      table: {
        type: { summary: "(sortConfig: SortConfig[]) => void" },
      },
    },
    onLoadMore: {
      action: "load more",
      description:
        "Callback fired when infinite scroll triggers loading more data",
      table: {
        type: { summary: "() => Promise<void> | void" },
      },
    },

    // Display options
    showColumnVisibilityToggle: {
      control: { type: "boolean" },
      description: "Whether to show the column visibility toggle button",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    showKebabMenu: {
      control: { type: "boolean" },
      description: "Whether to show kebab menus in column headers",
      table: {
        defaultValue: { summary: "true" },
      },
    },
    disableColumnDragging: {
      control: { type: "boolean" },
      description: "Whether to disable column drag and drop functionality",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    focusableCells: {
      control: { type: "boolean" },
      description:
        "Whether every body cell is a Tab stop so keyboard and screen reader users can reach each cell",
      table: {
        defaultValue: { summary: "false" },
      },
    },

    // Empty state
    emptyStateTitle: {
      control: { type: "text" },
      description: "Title text to show when table has no data",
      table: {
        type: { summary: "string" },
      },
    },
    emptyStateDescription: {
      control: { type: "text" },
      description: "Description text to show when table has no data",
      table: {
        type: { summary: "string" },
      },
    },

    // Grouping
    collapsedGroups: {
      control: { type: "object" },
      description:
        "Record of group keys and their collapsed state (external state management)",
      table: {
        type: { summary: "Record<string, boolean>" },
        defaultValue: { summary: "{}" },
      },
    },
    groupHeaderData: {
      control: { type: "object" },
      description: "Custom data to display in group header cells",
      table: {
        type: { summary: "Record<string, Record<string, React.ReactNode>>" },
      },
    },

    // Sorting
    sortConfig: {
      control: { type: "object" },
      description: "Current sorting configuration",
      table: {
        type: { summary: "SortConfig[]" },
        defaultValue: { summary: "[]" },
      },
    },
    sortIcons: {
      control: { type: "object" },
      description:
        "Array of objects specifying which columns should show sort icons and their icons",
      table: {
        type: { summary: "{ columnId: string; icon: React.ReactNode }[]" },
      },
    },

    // Infinite scrolling
    hasMore: {
      control: { type: "boolean" },
      description:
        "Whether there are more items to load (for infinite scrolling)",
      table: {
        defaultValue: { summary: "false" },
      },
    },
    scrollThreshold: {
      control: { type: "number" },
      description: "Scroll percentage threshold to trigger loading more data",
      table: {
        defaultValue: { summary: "0.8" },
      },
    },
    infiniteScrollLoadingMessage: {
      control: { type: "text" },
      description: "Message to show while loading more data",
      table: {
        type: { summary: "string" },
      },
    },
    skeletonLoadingMessage: {
      control: { type: "text" },
      description:
        "Visually-hidden message announced to screen readers when skeleton loading rows are displayed",
      table: {
        type: { summary: "string" },
      },
    },
    loaderVariant: {
      control: { type: "inline-radio" },
      options: ["skeleton", "spinner"],
      description:
        'Which loading indicator to show during infinite scroll. `"skeleton"` renders animated placeholder rows; `"spinner"` renders a spinner with `infiniteScrollLoadingMessage`. When omitted, defaults to `"skeleton"`. This prop takes precedence over the presence/absence of `infiniteScrollLoadingMessage`.',
      table: {
        type: { summary: '"skeleton" | "spinner"' },
        defaultValue: { summary: '"skeleton"' },
      },
    },

    // Drag and drop
    rowDragColumn: {
      control: { type: "select" },
      options: [
        "id",
        "key",
        "title",
        "status",
        "priority",
        "assignee",
        "dueDate",
      ],
      description:
        "Column that will be used as the drag handle for row reordering",
      table: {
        type: { summary: "keyof T" },
      },
    },

    // Focus
    focusColumnId: {
      control: { type: "text" },
      description: "ID of column to scroll to and focus",
      table: {
        type: { summary: "string" },
      },
    },

    // Accessibility and labels
    getKebabMenuAriaLabel: {
      control: false,
      description:
        "Function to generate custom aria-label for kebab menu buttons. Receives column title as parameter.",
      table: {
        type: { summary: "(columnTitle: string) => string" },
      },
    },
    menuLabels: {
      control: { type: "object" },
      description:
        "Custom labels for menu items. Perfect for internationalization. If not provided, default English labels will be used.",
      table: {
        type: { summary: "ListTableMenuLabels" },
        defaultValue: { summary: "{}" },
      },
    },

    // Styling
    tableHeaderHeightClassName: {
      control: { type: "text" },
      description:
        "Height class for the header row. Replaces the default rather than adding to it, e.g. `h-15` for a 60px header.",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: '"h-12"' },
      },
    },
    isVerticalScrollbarHidden: {
      control: { type: "boolean" },
      description:
        "Hides the vertical scrollbar and keeps a styled horizontal one, e.g. when a sibling scroller drives vertical scrolling.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    isRounded: {
      control: { type: "boolean" },
      description:
        "Rounds the corners of the scroll container. Turn it off when a parent already rounds and clips them, so no gap shows at a square edge next to the table.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
  },
} as Meta<typeof ListTable>;

const customMenuLabels: ListTableMenuLabels = {
  sortAscending: "Sort Ascending",
  sortDescending: "Sort Descending",
  hideField: "Hide Column",
};

// ============================================================================
// STORY DEFINITIONS
// ============================================================================

/**
 * Default ListTable with basic task data
 */
export const Default = () => {
  // Convert basicTasks to the new data structure (non-grouped)
  const data: GroupData<Task>[] = [
    {
      items: basicTasks,
    },
  ];

  return (
    <div className="p-6">
      <div className="h-fit w-fit">
        <ListTable<Task>
          data={data}
          columnHeaders={defaultColumns}
          rowDragColumn="key"
          menuLabels={customMenuLabels}
        />
      </div>
    </div>
  );
};

// #################################################################################################

/**
 * Square corners, for a table inside a parent that already rounds and clips
 * its corners, e.g. the list next to a timeline. Without `isRounded={false}`
 * the table's own rounded corners leave a gap against the parent's edge.
 */
export const SquareCornersInRoundedParent = () => {
  const data: GroupData<Task>[] = [
    {
      items: basicTasks,
    },
  ];

  return (
    <div className="p-6">
      <div className="border-secondary-accent h-fit w-fit overflow-hidden rounded-lg border">
        <ListTable<Task>
          data={data}
          columnHeaders={defaultColumns}
          rowDragColumn="key"
          menuLabels={customMenuLabels}
          isRounded={false}
        />
      </div>
    </div>
  );
};

// #################################################################################################

/**
 * A column header with an action, e.g. a "Create work" button on the Title column.
 * Set `headerAction` on the column; it renders on the right of the header cell.
 */
export const WithHeaderAction = () => {
  const data: GroupData<Task>[] = [{ items: basicTasks }];
  const columns: Column[] = defaultColumns.map((column) =>
    column.id === "title"
      ? {
          ...column,
          width: 360,
          headerAction: (
            <ButtonV2
              variant="primary"
              size="sm"
              icon={<PlusIcon />}
              iconPosition="end"
              onClick={() => alert("Create work")}
            >
              Create work
            </ButtonV2>
          ),
        }
      : column,
  );

  return (
    <div className="p-6">
      <div className="h-fit w-fit">
        <ListTable<Task>
          data={data}
          columnHeaders={columns}
          rowDragColumn="key"
          menuLabels={customMenuLabels}
        />
      </div>
    </div>
  );
};

// #################################################################################################

/**
 * A column header with custom content, e.g. a label with a badge under it.
 * Set `headerContent` on the column; it replaces the title text in the header cell.
 * The header cell does not clip it, so the badge tooltip opens below the header.
 * The tooltip inherits uppercase and letter spacing from the header, so the story passes `tracking-normal normal-case` to reset them.
 */
export const WithHeaderContent = () => {
  const data: GroupData<Task>[] = [{ items: basicTasks }];
  const columns: Column[] = defaultColumns.map((column) =>
    column.id === "title"
      ? {
          ...column,
          width: 240,
          draggable: false,
          headerContent: (
            <div className="flex flex-col items-center">
              <span>Title</span>
              <Tooltip
                content="Badge details"
                position="bottom"
                className="tracking-normal normal-case"
              >
                <span
                  tabIndex={0}
                  className="bg-semantic-amber-background text-semantic-amber-text body3 rounded-full px-3"
                >
                  Badge
                </span>
              </Tooltip>
            </div>
          ),
        }
      : column,
  );

  return (
    <div className="p-6">
      <div className="h-fit w-fit">
        <ListTable<Task>
          data={data}
          columnHeaders={columns}
          rowDragColumn="key"
          menuLabels={customMenuLabels}
        />
      </div>
    </div>
  );
};

// #################################################################################################

/**
 * ListTable with no data to demonstrate empty state
 */
export const EmptyState = () => (
  <div className="p-6">
    <div
      className="rounded-lg border border-gray-200"
      style={{ height: "400px" }}
    >
      <ListTable<Task>
        data={[]}
        columnHeaders={defaultColumns}
        rowDragColumn="key"
        emptyStateTitle="No tasks found"
        emptyStateDescription="There are no tasks to display. Create a new task to get started."
        menuLabels={customMenuLabels}
      />
    </div>
  </div>
);

// #################################################################################################

/**
 * ListTable with sort configuration demo
 */
export const WithSortConfig = () => {
  const [sortConfig, setSortConfig] = React.useState<SortConfig[]>([
    { columnId: "priority", direction: "DESC" },
    { columnId: "dueDate", direction: "ASC" },
  ]);

  // Convert basicTasks to the new data structure (non-grouped)
  const data: GroupData<Task>[] = [
    {
      items: basicTasks,
    },
  ];

  const handleSort = (newSortConfig: SortConfig[]) => {
    setSortConfig(newSortConfig);
  };

  // Create sort icons based on current sort configuration
  const sortIcons = sortConfig.map((config) => ({
    columnId: config.columnId,
    icon:
      config.direction === "ASC" ? (
        <SortAscendingIcon />
      ) : (
        <SortDescendingIcon />
      ),
  }));

  return (
    <div className="p-6">
      <div className="space-y-4">
        <div className="mb-4">
          <h3 className="text-lg font-semibold">Sort Configuration Demo</h3>
          <p className="text-gray-600">
            This table shows how to use sort configuration with initial sorting
            applied. Click column header menus to change sorting. Notice the
            sort icons appear in the header.
          </p>
        </div>

        <div className="h-fit w-fit">
          <ListTable<Task>
            data={data}
            columnHeaders={defaultColumns}
            rowDragColumn="key"
            sortConfig={sortConfig}
            onSort={handleSort}
            sortIcons={sortIcons}
            menuLabels={customMenuLabels}
          />
        </div>

        {/* Display current sort configuration */}
        <div className="rounded-lg bg-gray-50 p-4">
          <h4 className="mb-2 text-sm font-semibold">
            Current Sort Configuration:
          </h4>
          <pre className="font-mono text-xs">
            {JSON.stringify(sortConfig, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};

// #################################################################################################

/**
 * ListTable with grouped data
 */
export const GroupedData = () => {
  // Create grouped data structure
  const groupedData: GroupData<Task>[] = [
    {
      groupId: 1,
      groupHeader: (
        <span className="font-semibold text-orange-600">
          🚨 High Priority Tasks
        </span>
      ),
      items: [
        {
          id: "1",
          key: "SK-001",
          title: "Design user interface",
          status: "In Progress",
          priority: "High",
          assignee: "John Doe",
          dueDate: "2025-09-10",
        },
        {
          id: "4",
          key: "SK-004",
          title: "Deploy to production",
          status: "Todo",
          priority: "High",
          assignee: "Alice Brown",
          dueDate: "2025-09-20",
        },
      ],
    },
    {
      groupId: 2,
      groupHeader: (
        <span className="font-semibold text-blue-600">
          📋 Medium Priority Tasks
        </span>
      ),
      items: [
        {
          id: "2",
          key: "SK-002",
          title: "Implement authentication",
          status: "Todo",
          priority: "Medium",
          assignee: "Jane Smith",
          dueDate: "2025-09-15",
        },
      ],
    },
    {
      groupId: 3,
      groupHeader: (
        <span className="font-semibold text-green-600">✅ Completed Tasks</span>
      ),
      items: [
        {
          id: "3",
          key: "SK-003",
          title: "Write unit tests",
          status: "Done",
          priority: "Low",
          assignee: "Bob Johnson",
          dueDate: "2025-09-05",
        },
      ],
    },
  ];

  return (
    <div className="p-6">
      <div className="space-y-4">
        <div className="mb-4">
          <h3 className="text-lg font-semibold">Grouped ListTable</h3>
          <p className="text-gray-600">
            Tasks are pre-grouped by priority with custom group headers. Groups
            can be expanded/collapsed.
          </p>
        </div>
        <div className="h-fit w-fit">
          <ListTable<Task>
            data={groupedData}
            columnHeaders={defaultColumns}
            rowDragColumn="key"
            menuLabels={customMenuLabels}
          />
        </div>
      </div>
    </div>
  );
};

// #################################################################################################

/**
 * ListTable with infinite scrolling functionality
 */
export const InfiniteScrolling = () => {
  // Create initial dataset with more variety
  const createInitialTasks = (): Task[] => {
    const statuses = ["To Do", "In Progress", "Done", "Blocked", "Review"];
    const priorities = ["Low", "Medium", "High", "Critical"];
    const assignees = [
      "John Doe",
      "Jane Smith",
      "Bob Johnson",
      "Alice Brown",
      "Sarah Wilson",
      "Mike Chen",
      "Lisa Park",
      "Emma Davis",
      "David Thompson",
      "Rachel Green",
      "Tom Wilson",
      "Amy Rodriguez",
    ];
    const taskTypes = [
      "Design",
      "Implement",
      "Fix",
      "Test",
      "Review",
      "Deploy",
      "Optimize",
      "Research",
      "Document",
      "Refactor",
      "Integrate",
      "Validate",
    ];
    const components = [
      "user interface",
      "authentication system",
      "database schema",
      "API endpoints",
      "payment gateway",
      "notification service",
      "search functionality",
      "dashboard",
      "reporting module",
      "file upload",
      "user management",
      "security layer",
    ];

    return Array.from({ length: 20 }, (_, i) => {
      const taskType = taskTypes[Math.floor(Math.random() * taskTypes.length)];
      const component =
        components[Math.floor(Math.random() * components.length)];
      const daysOffset = Math.floor(Math.random() * 60) - 15; // -15 to +45 days from today
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + daysOffset);

      return {
        id: `task-${i + 1}`,
        key: `PRJ-${String(i + 1).padStart(3, "0")}`,
        title: `${taskType} ${component}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        assignee: assignees[Math.floor(Math.random() * assignees.length)],
        dueDate: dueDate.toISOString().split("T")[0],
      };
    });
  };

  const [tasks, setTasks] = React.useState<Task[]>(createInitialTasks());
  const [hasMore, setHasMore] = React.useState(true);

  // Generate additional mock data with more variety
  const generateMoreTasks = (startIndex: number, count: number): Task[] => {
    const statuses = ["To Do", "In Progress", "Done", "Blocked", "Review"];
    const priorities = ["Low", "Medium", "High", "Critical"];
    const assignees = [
      "John Doe",
      "Jane Smith",
      "Bob Johnson",
      "Alice Brown",
      "Sarah Wilson",
      "Mike Chen",
      "Lisa Park",
      "Emma Davis",
      "David Thompson",
      "Rachel Green",
      "Tom Wilson",
      "Amy Rodriguez",
    ];
    const taskTypes = [
      "Design",
      "Implement",
      "Fix",
      "Test",
      "Review",
      "Deploy",
      "Optimize",
      "Research",
      "Document",
      "Refactor",
      "Integrate",
      "Validate",
    ];
    const components = [
      "user interface",
      "authentication system",
      "database schema",
      "API endpoints",
      "payment gateway",
      "notification service",
      "search functionality",
      "dashboard",
      "reporting module",
      "file upload",
      "user management",
      "security layer",
      "mobile app",
      "web application",
      "microservice",
      "configuration panel",
    ];

    return Array.from({ length: count }, (_, i) => {
      const taskType = taskTypes[Math.floor(Math.random() * taskTypes.length)];
      const component =
        components[Math.floor(Math.random() * components.length)];
      const daysOffset = Math.floor(Math.random() * 60) - 15; // -15 to +45 days from today
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + daysOffset);

      return {
        id: `generated-${startIndex + i}`,
        key: `PRJ-${String(startIndex + i + 1).padStart(3, "0")}`,
        title: `${taskType} ${component}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        assignee: assignees[Math.floor(Math.random() * assignees.length)],
        dueDate: dueDate.toISOString().split("T")[0],
      };
    });
  };

  const handleLoadMore = async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const currentCount = tasks.length;
    const newTasks = generateMoreTasks(currentCount, 20); // Load 20 items at a time

    setTasks((prev) => [...prev, ...newTasks]);

    // Stop loading more after 100 items for demo purposes
    if (currentCount + newTasks.length >= 100) {
      setHasMore(false);
    }
  };

  const handleRowReorder = (
    movingId: string,
    previousId?: string,
    nextId?: string,
  ) => {
    // Manually reorder tasks based on the IDs
    const newTasks = [...tasks];
    const movingIndex = newTasks.findIndex((task) => task.id === movingId);
    if (movingIndex === -1) return;

    const movingTask = newTasks[movingIndex];
    newTasks.splice(movingIndex, 1); // Remove the moving task

    // Find the new position
    let newIndex = 0;
    if (previousId) {
      const previousIndex = newTasks.findIndex(
        (task) => task.id === previousId,
      );
      newIndex = previousIndex + 1;
    } else if (nextId) {
      const nextIndex = newTasks.findIndex((task) => task.id === nextId);
      newIndex = nextIndex;
    }

    newTasks.splice(newIndex, 0, movingTask); // Insert at new position
    console.log("Tasks reordered:", {
      movingId,
      previousId,
      nextId,
      newTasks,
    });
    setTasks(newTasks);
  };

  // Convert tasks to GroupData format (non-grouped)
  const data: GroupData<Task>[] = [
    {
      items: tasks,
    },
  ];

  return (
    <div className="p-6">
      <div className="space-y-4">
        <div className="mb-4">
          <h3 className="text-lg font-semibold">
            Infinite Scrolling ListTable
          </h3>
          <p className="text-gray-600">
            Scroll to the bottom to load more items. Currently showing{" "}
            {tasks.length} items.
            {!hasMore && (
              <span className="text-orange-600">
                {" "}
                (Maximum reached for demo)
              </span>
            )}
          </p>
        </div>

        <div className="h-96 w-fit overflow-hidden rounded-lg border border-gray-200">
          <ListTable<Task>
            data={data}
            columnHeaders={defaultColumns}
            rowDragColumn="key"
            onLoadMore={handleLoadMore}
            hasMore={hasMore}
            scrollThreshold={0.8}
            infiniteScrollLoadingMessage="Loading more tasks..."
            loaderVariant="spinner"
            onRowReorder={handleRowReorder}
            menuLabels={customMenuLabels}
          />
        </div>

        <div className="text-sm text-gray-500">
          <p>• Starts with 20 initial tasks with realistic data</p>
          <p>• Scroll to the bottom to trigger loading 20 more items</p>
          <p>• Loading threshold is set to 70% of scroll position</p>
          <p>• Drag and drop functionality still works with infinite scroll</p>
          <p>• Will stop loading after 100 items for demo purposes</p>
          <p>
            • Tasks have varied statuses: To Do, In Progress, Done, Blocked,
            Review
          </p>
          <p>• Priorities range from Low to Critical</p>
        </div>
      </div>
    </div>
  );
};

// #################################################################################################

/**
 * ListTable with infinite scrolling using skeleton loading rows (no loading message)
 */
export const InfiniteScrollingSkeleton = () => {
  const createInitialTasks = (): Task[] => {
    const statuses = ["To Do", "In Progress", "Done", "Blocked", "Review"];
    const priorities = ["Low", "Medium", "High", "Critical"];
    const assignees = [
      "John Doe",
      "Jane Smith",
      "Bob Johnson",
      "Alice Brown",
      "Sarah Wilson",
      "Mike Chen",
    ];
    const taskTypes = [
      "Design",
      "Implement",
      "Fix",
      "Test",
      "Review",
      "Deploy",
    ];
    const components = [
      "user interface",
      "authentication system",
      "database schema",
      "API endpoints",
      "payment gateway",
      "notification service",
    ];

    return Array.from({ length: 20 }, (_, i) => {
      const taskType = taskTypes[Math.floor(Math.random() * taskTypes.length)];
      const component =
        components[Math.floor(Math.random() * components.length)];
      const daysOffset = Math.floor(Math.random() * 60) - 15;
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + daysOffset);

      return {
        id: `task-${i + 1}`,
        key: `PRJ-${String(i + 1).padStart(3, "0")}`,
        title: `${taskType} ${component}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        assignee: assignees[Math.floor(Math.random() * assignees.length)],
        dueDate: dueDate.toISOString().split("T")[0],
      };
    });
  };

  const [tasks, setTasks] = React.useState<Task[]>(createInitialTasks());
  const [hasMore, setHasMore] = React.useState(true);

  const generateMoreTasks = (startIndex: number, count: number): Task[] => {
    const statuses = ["To Do", "In Progress", "Done", "Blocked", "Review"];
    const priorities = ["Low", "Medium", "High", "Critical"];
    const assignees = ["John Doe", "Jane Smith", "Bob Johnson", "Alice Brown"];
    const taskTypes = ["Design", "Implement", "Fix", "Test", "Review"];
    const components = [
      "user interface",
      "database schema",
      "API endpoints",
      "notification service",
    ];

    return Array.from({ length: count }, (_, i) => {
      const taskType = taskTypes[Math.floor(Math.random() * taskTypes.length)];
      const component =
        components[Math.floor(Math.random() * components.length)];
      const daysOffset = Math.floor(Math.random() * 60) - 15;
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + daysOffset);

      return {
        id: `generated-${startIndex + i}`,
        key: `PRJ-${String(startIndex + i + 1).padStart(3, "0")}`,
        title: `${taskType} ${component}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        assignee: assignees[Math.floor(Math.random() * assignees.length)],
        dueDate: dueDate.toISOString().split("T")[0],
      };
    });
  };

  const handleLoadMore = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const currentCount = tasks.length;
    const newTasks = generateMoreTasks(currentCount, 20);
    setTasks((prev) => [...prev, ...newTasks]);
    if (tasks.length + 20 >= 100) {
      setHasMore(false);
    }
  };

  const data: GroupData<Task>[] = [
    {
      items: tasks,
    },
  ];

  return (
    <div className="p-6">
      <div className="space-y-4">
        <div className="mb-4">
          <h3 className="text-lg font-semibold">
            Infinite Scrolling with Skeleton Loading
          </h3>
          <p className="text-gray-600">
            Scroll to the bottom to see skeleton loading rows instead of a
            spinner message. Currently showing {tasks.length} items.
            {!hasMore && (
              <span className="text-orange-600">
                {" "}
                (Maximum reached for demo)
              </span>
            )}
          </p>
        </div>

        <div className="h-96 w-fit overflow-hidden rounded-lg border border-gray-200">
          <ListTable<Task>
            data={data}
            columnHeaders={defaultColumns}
            rowDragColumn="key"
            onLoadMore={handleLoadMore}
            hasMore={hasMore}
            scrollThreshold={0.8}
            skeletonLoadingMessage="Loading more tasks..."
            loaderVariant="skeleton"
            menuLabels={customMenuLabels}
          />
        </div>

        <div className="text-sm text-gray-500">
          <p>• loaderVariant="skeleton" — shows skeleton rows while loading</p>
          <p>• Skeleton rows use a colSpan layout with pulse animation</p>
          <p>
            • A visually-hidden status message announces loading to screen
            readers
          </p>
          <p>• Scroll to the bottom to trigger loading 20 more items</p>
          <p>• Will stop loading after 100 items for demo purposes</p>
        </div>
      </div>
    </div>
  );
};

// #################################################################################################

/**
 * ListTable with grouped data and infinite scrolling functionality
 */
export const InfiniteScrollingWithGroups = () => {
  // Generate tasks for specific status groups with varied data
  const generateTasksForStatus = (
    status: string,
    startId: number,
    count: number,
    loadIdentifier?: string,
  ): Task[] => {
    const priorities = ["Low", "Medium", "High", "Critical"];
    const assignees = [
      "John Doe",
      "Jane Smith",
      "Bob Johnson",
      "Alice Brown",
      "Sarah Wilson",
      "Mike Chen",
      "Lisa Park",
      "Emma Davis",
      "David Thompson",
      "Rachel Green",
    ];
    const taskTypes = [
      "Design",
      "Implement",
      "Fix",
      "Test",
      "Review",
      "Deploy",
      "Optimize",
      "Research",
      "Document",
      "Refactor",
      "Integrate",
      "Validate",
    ];
    const components = [
      "user interface",
      "authentication system",
      "database schema",
      "API endpoints",
      "payment gateway",
      "notification service",
      "search functionality",
      "dashboard",
      "reporting module",
      "file upload",
      "user management",
      "security layer",
      "mobile app",
      "configuration panel",
    ];

    return Array.from({ length: count }, (_, i) => {
      const taskType = taskTypes[Math.floor(Math.random() * taskTypes.length)];
      const component =
        components[Math.floor(Math.random() * components.length)];
      const daysOffset = Math.floor(Math.random() * 60) - 15;
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + daysOffset);

      const loadPrefix = loadIdentifier ? `[${loadIdentifier}] ` : "";

      return {
        id: `${status.toLowerCase().replace(" ", "-")}-${startId + i}`,
        key: `${status.toUpperCase().replace(" ", "")}-${String(startId + i).padStart(3, "0")}`,
        title: `${loadPrefix}${taskType} ${component}`,
        status,
        priority: priorities[Math.floor(Math.random() * priorities.length)],
        assignee: assignees[Math.floor(Math.random() * assignees.length)],
        dueDate: dueDate.toISOString().split("T")[0],
      };
    });
  };

  // Initialize with first 20 tasks from "In Progress" status (realistic API behavior)
  const createInitialGroupedTasks = (): GroupData<Task>[] => {
    return [
      {
        groupId: 1,
        groupHeader: (
          <span className="font-semibold text-orange-600">
            🚀 In Progress Tasks
          </span>
        ),
        items: generateTasksForStatus("In Progress", 1, 20, "Initial"), // Start with 20 In Progress tasks
      },
    ];
  };

  const [groupedTasks, setGroupedTasks] = useState<GroupData<Task>[]>(
    createInitialGroupedTasks(),
  );
  const [hasMore, setHasMore] = useState(true);
  // Track current loading state
  const [statusTaskCount, setStatusTaskCount] = useState<
    Record<string, number>
  >({
    "In Progress": 20, // Start with 20 In Progress tasks
    Todo: 0,
    Done: 0,
  });

  // Track load number for specific loading pattern
  const [loadNumber, setLoadNumber] = useState(0);

  const handleLoadMore = async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2200));

    let tasksToAdd: Task[] = [];
    let updatedCounts = { ...statusTaskCount };

    // Define specific loading patterns
    if (loadNumber === 0) {
      // Load 1: 5 In Progress + 15 Todo
      const inProgressTasks = generateTasksForStatus(
        "In Progress",
        statusTaskCount["In Progress"] + 1,
        5,
        "Load 1",
      );
      const todoTasks = generateTasksForStatus(
        "Todo",
        statusTaskCount["Todo"] + 1,
        15,
        "Load 1",
      );
      tasksToAdd = [...inProgressTasks, ...todoTasks];
      updatedCounts["In Progress"] += 5;
      updatedCounts["Todo"] += 15;
    } else if (loadNumber === 1) {
      // Load 2: 2 Todo + 18 Done
      const todoTasks = generateTasksForStatus(
        "Todo",
        statusTaskCount["Todo"] + 1,
        2,
        "Load 2",
      );
      const doneTasks = generateTasksForStatus(
        "Done",
        statusTaskCount["Done"] + 1,
        18,
        "Load 2",
      );
      tasksToAdd = [...todoTasks, ...doneTasks];
      updatedCounts["Todo"] += 2;
      updatedCounts["Done"] += 18;
    } else {
      // No more loads after the pattern is complete
      setHasMore(false);
      return;
    }

    // Update the grouped data
    setGroupedTasks((prevGroupedTasks) => {
      let updatedGroups = [...prevGroupedTasks];

      // Process each task and add to appropriate group
      tasksToAdd.forEach((task) => {
        const taskStatus = task.status as string;

        // Find if group for this status already exists
        const existingGroupIndex = updatedGroups.findIndex((group) => {
          const statusMap: Record<number, string> = {
            1: "In Progress",
            2: "Todo",
            3: "Done",
          };
          return statusMap[group.groupId!] === taskStatus;
        });

        if (existingGroupIndex !== -1) {
          // Add to existing group
          updatedGroups[existingGroupIndex] = {
            ...updatedGroups[existingGroupIndex],
            items: [...updatedGroups[existingGroupIndex].items, task],
          };
        } else {
          // Create new group for this status
          const statusToGroupIdMap: Record<string, number> = {
            "In Progress": 1,
            Todo: 2,
            Done: 3,
          };

          const statusToHeaderMap: Record<string, React.ReactNode> = {
            "In Progress": (
              <span className="font-semibold text-orange-600">
                🚀 In Progress Tasks
              </span>
            ),
            Todo: (
              <span className="font-semibold text-blue-600">📋 Todo Tasks</span>
            ),
            Done: (
              <span className="font-semibold text-green-600">
                ✅ Done Tasks
              </span>
            ),
          };

          const newGroup: GroupData<Task> = {
            groupId: statusToGroupIdMap[taskStatus],
            groupHeader: statusToHeaderMap[taskStatus],
            items: [task],
          };

          updatedGroups.push(newGroup);
        }
      });

      return updatedGroups;
    });

    // Update status task counts
    setStatusTaskCount(updatedCounts);

    // Move to next load
    setLoadNumber((prev) => prev + 1);
  };

  const handleRowReorder = (
    movingId: string,
    previousId?: string,
    nextId?: string,
  ) => {
    // Handle reordering within groups
    const newGroupedTasks = groupedTasks.map((group: GroupData<Task>) => {
      const movingTask = group.items.find((item: Task) => item.id === movingId);
      if (!movingTask) return group;

      const otherItems = group.items.filter(
        (item: Task) => item.id !== movingId,
      );

      let newIndex = 0;
      if (previousId) {
        const previousIndex = otherItems.findIndex(
          (item: Task) => item.id === previousId,
        );
        newIndex = previousIndex + 1;
      } else if (nextId) {
        newIndex = otherItems.findIndex((item: Task) => item.id === nextId);
      }

      const newItems = [...otherItems];
      newItems.splice(newIndex, 0, movingTask);

      return {
        ...group,
        items: newItems,
      };
    });

    setGroupedTasks(newGroupedTasks);
  };

  const totalTasks = groupedTasks.reduce(
    (sum: number, group: GroupData<Task>) => sum + group.items.length,
    0,
  );

  return (
    <div className="p-6">
      <div className="space-y-4">
        <div className="mb-4">
          <h3 className="text-lg font-semibold">
            Grouped Table with Infinite Scrolling
          </h3>
          <p className="text-gray-600">
            Realistic API behavior: Tasks are sorted by status. API loads 20
            items at once for the current status until exhausted, then moves to
            next status. Currently showing {totalTasks} tasks total.
            {!hasMore && (
              <span className="text-orange-600">
                {" "}
                (Maximum reached for demo)
              </span>
            )}
          </p>
        </div>

        <div className="h-96 w-fit overflow-hidden rounded-lg border border-gray-200">
          <ListTable<Task>
            data={groupedTasks}
            columnHeaders={defaultColumns}
            rowDragColumn="key"
            onLoadMore={handleLoadMore}
            hasMore={hasMore}
            scrollThreshold={0.7}
            infiniteScrollLoadingMessage="Loading more tasks..."
            loaderVariant="spinner"
            onRowReorder={handleRowReorder}
            menuLabels={customMenuLabels}
          />
        </div>
      </div>
    </div>
  );
};

// #################################################################################################

/**
 * GroupHeaderData demonstrates how to pass custom values to group header cells
 * This shows how each column in the group header can display different content
 */

export const GroupsWithCustomHeaders = ({
  focusableCells,
}: Pick<ListTableProps<BaseRowData>, "focusableCells">) => {
  // Generate days of current month
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Calculate yesterday's date
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterdayDay = yesterdayDate.getDate();
  const yesterdayColumnId = `day-${yesterdayDay}`;

  const monthDays = Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    return {
      id: `day-${day}`,
      label: day.toString(),
      field: `day${day}` as const,
    };
  });

  // Define TimeLog interface
  interface TimeLog extends BaseRowData {
    key: React.ReactNode;
    item: React.ReactNode;
    assignee: string;
    [key: string]: React.ReactNode | string;
  }

  // Generate sample time logging data
  const timeLogData: TimeLog[] = [
    // John Doe's tasks
    {
      id: "log-1",
      key: "PROJ-001",
      item: "Frontend Development",
      assignee: "John Doe",
      day1: "8h",
      day2: "6h",
      day3: "4h",
      day4: "",
      day5: "7h",
      day6: "",
      day7: "",
      day8: "8h",
      day9: "5h",
      day10: "6h",
      day11: "",
      day12: "",
      day13: "4h",
      day14: "8h",
      day15: "7h",
      ...Object.fromEntries(
        Array.from({ length: daysInMonth - 15 }, (_, i) => [
          `day${i + 16}`,
          i % 3 === 0 ? `${Math.floor(Math.random() * 8) + 1}h` : "",
        ]),
      ),
    },
    {
      id: "log-2",
      key: "PROJ-002",
      item: "API Integration",
      assignee: "John Doe",
      day1: "2h",
      day2: "4h",
      day3: "6h",
      day4: "8h",
      day5: "",
      day6: "5h",
      day7: "7h",
      day8: "",
      day9: "3h",
      day10: "4h",
      day11: "6h",
      day12: "8h",
      day13: "",
      day14: "2h",
      day15: "5h",
      ...Object.fromEntries(
        Array.from({ length: daysInMonth - 15 }, (_, i) => [
          `day${i + 16}`,
          i % 4 === 0 ? `${Math.floor(Math.random() * 6) + 2}h` : "",
        ]),
      ),
    },
    // Jane Smith's tasks
    {
      id: "log-3",
      key: "PROJ-003",
      item: "Database Design",
      assignee: "Jane Smith",
      day1: "6h",
      day2: "8h",
      day3: "",
      day4: "7h",
      day5: "5h",
      day6: "8h",
      day7: "4h",
      day8: "6h",
      day9: "",
      day10: "8h",
      day11: "7h",
      day12: "5h",
      day13: "8h",
      day14: "6h",
      day15: "",
      ...Object.fromEntries(
        Array.from({ length: daysInMonth - 15 }, (_, i) => [
          `day${i + 16}`,
          i % 2 === 0 ? `${Math.floor(Math.random() * 7) + 2}h` : "",
        ]),
      ),
    },
    {
      id: "log-4",
      key: "PROJ-004",
      item: "Testing & QA",
      assignee: "Jane Smith",
      day1: "",
      day2: "3h",
      day3: "5h",
      day4: "2h",
      day5: "6h",
      day6: "",
      day7: "8h",
      day8: "4h",
      day9: "7h",
      day10: "",
      day11: "5h",
      day12: "6h",
      day13: "3h",
      day14: "",
      day15: "8h",
      ...Object.fromEntries(
        Array.from({ length: daysInMonth - 15 }, (_, i) => [
          `day${i + 16}`,
          i % 3 === 1 ? `${Math.floor(Math.random() * 6) + 1}h` : "",
        ]),
      ),
    },
    // Bob Johnson's tasks
    {
      id: "log-5",
      key: "PROJ-005",
      item: "DevOps & Deployment",
      assignee: "Bob Johnson",
      day1: "4h",
      day2: "",
      day3: "8h",
      day4: "6h",
      day5: "3h",
      day6: "7h",
      day7: "5h",
      day8: "",
      day9: "8h",
      day10: "4h",
      day11: "6h",
      day12: "",
      day13: "7h",
      day14: "5h",
      day15: "8h",
      ...Object.fromEntries(
        Array.from({ length: daysInMonth - 15 }, (_, i) => [
          `day${i + 16}`,
          i % 4 === 2 ? `${Math.floor(Math.random() * 8) + 1}h` : "",
        ]),
      ),
    },
  ];

  // Group data by assignee
  const groupedTimeLogData: GroupData<TimeLog>[] = [
    {
      groupId: 1,
      groupHeader: "John Doe",
      items: timeLogData.filter((log) => log.assignee === "John Doe"),
    },
    {
      groupId: 2,
      groupHeader: "Jane Smith",
      items: timeLogData.filter((log) => log.assignee === "Jane Smith"),
    },
    {
      groupId: 3,
      groupHeader: "Bob Johnson",
      items: timeLogData.filter((log) => log.assignee === "Bob Johnson"),
    },
  ];

  // Calculate sums for each group and each day column
  const calculateGroupSums = () => {
    const groupSums: Record<string, Record<string, number>> = {};

    groupedTimeLogData.forEach((group, groupIndex) => {
      const groupKey = `group-${group.groupId}`;
      groupSums[groupKey] = {};

      // Calculate sum for each day column
      monthDays.forEach((day) => {
        let daySum = 0;
        group.items.forEach((item) => {
          const timeValue = item[day.field];
          if (typeof timeValue === "string" && timeValue.includes("h")) {
            daySum += parseInt(timeValue.replace("h", "")) || 0;
          }
        });
        groupSums[groupKey][day.field] = daySum;
      });
    });

    return groupSums;
  };

  const groupSums = calculateGroupSums();

  // Create columns for the time logging table
  const timeLogColumns: Column<TimeLog>[] = [
    {
      id: "key",
      title: "Key",
      field: "key",
      width: 120,
      minWidth: 100,
      resizable: true,
      draggable: false,
      visible: true,
      locked: true, // Locked column
    },
    {
      id: "item",
      title: "Item",
      field: "item",
      width: 250,
      minWidth: 200,
      resizable: true,
      draggable: false,
      visible: true,
      locked: true, // Locked column
      isRowHeader: true,
    },
    // Add day columns
    ...monthDays.map((day) => ({
      id: day.id,
      title: day.label,
      field: day.field as keyof TimeLog,
      width: 90,
      minWidth: 50,
      resizable: true,
      draggable: true,
      visible: true,
      locked: false,
    })),
  ];

  // Create group header data with calculated sums
  const timeLogGroupHeaderData: Record<
    string,
    Record<string, React.ReactNode>
  > = {};

  groupedTimeLogData.forEach((group, groupIndex) => {
    const groupKey = `group-${group.groupId}`;

    // Shared content for key and item columns
    const sharedContent = (
      <div className="flex items-center gap-2">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-xs font-semibold text-white">
          {group.groupHeader
            ?.toString()
            .split(" ")
            .map((name) => name[0])
            .join("")}
        </div>
        <span className="font-semibold text-blue-700">{group.groupHeader}</span>
      </div>
    );

    timeLogGroupHeaderData[groupKey] = {
      "key, item": sharedContent, // This will span across both key and item columns
    };

    // Add sum for each day column
    monthDays.forEach((day) => {
      const daySum = groupSums[groupKey][day.field];
      timeLogGroupHeaderData[groupKey][day.id] =
        daySum > 0 ? (
          <div className="flex items-center justify-center">
            <span className="rounded bg-green-100 px-1.5 py-0.5 text-xs font-semibold text-green-800">
              {daySum}h
            </span>
          </div>
        ) : (
          <div className="flex items-center justify-center">
            <span className="text-xs text-gray-400">-</span>
          </div>
        );
    });
  });

  const currentMonthName = new Date(currentYear, currentMonth).toLocaleString(
    "default",
    { month: "long" },
  );

  return (
    <div className="p-6">
      <div className="space-y-6">
        <div className="h-96 w-full overflow-hidden rounded-lg border border-gray-200">
          <ListTable<TimeLog>
            data={groupedTimeLogData}
            columnHeaders={timeLogColumns}
            groupHeaderData={timeLogGroupHeaderData}
            rowDragColumn="key"
            menuLabels={customMenuLabels}
            showKebabMenu={false}
            showColumnVisibilityToggle={true}
            emptyStateTitle="No time logs found"
            emptyStateDescription="Start logging time for your tasks"
            focusColumnId={yesterdayColumnId}
            tableHeaderClassName="flex justify-center"
            customGroupHeaderClassName="hover:bg-gray-50 cursor-pointer transition-colors"
            focusableCells={focusableCells}
          />
        </div>

        <div className="mb-6">
          <h3 className="mb-2 text-lg font-semibold">
            Time Logging Table - {currentMonthName} {currentYear}
          </h3>
          <p className="mb-4 text-gray-600">
            This story demonstrates a time logging table with locked columns
            (Key, Item), days of the current month as dynamic columns, grouped
            by assignee, and calculated sums in group headers. The table
            automatically focuses on yesterday's column (Day {yesterdayDay}).
          </p>

          <div className="mb-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
            <h4 className="mb-2 text-sm font-semibold">
              Key Features Demonstrated:
            </h4>
            <ul className="list-inside list-disc space-y-1 text-sm">
              <li>
                <strong>Locked Columns:</strong> Key and Item columns stay fixed
                during horizontal scrolling
              </li>
              <li>
                <strong>Dynamic Columns:</strong> Days of current month (
                {daysInMonth} days)
              </li>
              <li>
                <strong>Focus Column:</strong> Automatically scrolls to and
                focuses on yesterday's column (Day {yesterdayDay})
              </li>
              <li>
                <strong>Grouped by Assignee:</strong> Tasks grouped by team
                member
              </li>
              <li>
                <strong>Column Spanning:</strong> Key and Item columns share the
                same content and span across both columns
              </li>
              <li>
                <strong>Calculated Sums:</strong> Group headers show total hours
                per day per assignee
              </li>
              <li>
                <strong>Time Data:</strong> Shows time logged in hours format
                (e.g., "8h")
              </li>
            </ul>
          </div>

          <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
            <h4 className="mb-2 text-sm font-semibold">Data Structure:</h4>
            <pre className="overflow-x-auto rounded border bg-white p-2 font-mono text-xs">
              {`// Time log entries grouped by assignee
const groupedData = [
  {
    groupId: 1,
    groupHeader: "John Doe",
    items: [
      {
        key: "PROJ-001",
        item: "Frontend Development", 
        day1: "8h", day2: "6h", day3: "4h", ...
      }
    ]
  }
];

// Column spanning in group headers
const groupHeaderData = {
  "group-1": {
    "key, item": <UserInfo name="John Doe" />, // Spans across key and item columns
    day1: <Sum value="10h" />, // Sum of all tasks for day 1
    day2: <Sum value="10h" />, // Sum of all tasks for day 2
    ...
  }
};`}
            </pre>
          </div>

          <div className="mb-4 rounded-lg border border-green-200 bg-green-50 p-4">
            <h4 className="mb-2 text-sm font-semibold">Usage Instructions:</h4>
            <ul className="list-inside list-disc space-y-1 text-sm">
              <li>
                Key and Item columns are locked and will remain visible when
                scrolling horizontally
              </li>
              <li>
                Key and Item columns span together to show assignee information
              </li>
              <li>
                The table automatically focuses on yesterday's column (Day{" "}
                {yesterdayDay}) when loaded
              </li>
              <li>Scroll horizontally to see all days of the month</li>
              <li>
                Group headers show total hours logged per day per assignee
              </li>
              <li>Empty cells indicate no time logged for that day</li>
              <li>Green badges in headers show calculated sums</li>
            </ul>
          </div>
        </div>

        <div className="space-y-2 text-sm text-gray-600">
          <h4 className="font-semibold">Summary:</h4>
          <ul className="list-inside list-disc space-y-1">
            <li>Total assignees: {groupedTimeLogData.length}</li>
            <li>Total tasks tracked: {timeLogData.length}</li>
            <li>
              Days in {currentMonthName}: {daysInMonth}
            </li>
            <li>Locked columns: Key, Item (always visible)</li>
            <li>Scrollable columns: Day 1 - Day {daysInMonth}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

GroupsWithCustomHeaders.args = {
  focusableCells: true,
};

export const WithColSpanning = () => {
  const columns: Column<Task>[] = [
    {
      id: "key",
      title: "Key",
      field: "key",
      width: 100,
      minWidth: 80,
      resizable: false,
      draggable: false,
      visible: true,
    },
    {
      id: "title",
      title: "Title",
      field: "title",
      width: 280,
      minWidth: 200,
      resizable: false,
      draggable: false,
      visible: true,
    },
    {
      id: "status",
      title: "Status",
      field: "status",
      width: 150,
      minWidth: 120,
      resizable: false,
      draggable: false,
      visible: true,
    },
    {
      id: "priority",
      title: "Priority",
      field: "priority",
      width: 130,
      minWidth: 100,
      resizable: false,
      draggable: false,
      visible: true,
    },
    {
      id: "assignee",
      title: "Assignee",
      field: "assignee",
      width: 160,
      minWidth: 130,
      resizable: false,
      draggable: false,
      visible: true,
    },
    {
      id: "dueDate",
      title: "Due Date",
      field: "dueDate",
      width: 130,
      minWidth: 110,
      resizable: false,
      draggable: false,
      visible: true,
    },
  ];

  const tasks: Task[] = [
    {
      id: "1",
      key: "SK-001",
      title: "Design user interface",
      status: "In Progress",
      priority: "High",
      assignee: "John Doe",
      dueDate: "2025-09-10",
    },
    {
      // "status" cell spans 2 columns (status + priority) in this row
      id: "2",
      key: "SK-002",
      title: "Implement authentication",
      status: "Todo — High",
      priority: "",
      assignee: "Jane Smith",
      dueDate: "2025-09-15",
    },
    {
      id: "3",
      key: "SK-003",
      title: "Write unit tests",
      status: "Done",
      priority: "Low",
      assignee: "Bob Johnson",
      dueDate: "2025-09-05",
    },
    {
      // "title" cell spans 3 columns (title + status + priority) — acts as section label
      id: "4",
      key: "",
      title: "── Sprint 2 ──────────────────────────",
      status: "",
      priority: "",
      assignee: "",
      dueDate: "",
    },
    {
      id: "5",
      key: "SK-004",
      title: "Deploy to production",
      status: "Todo",
      priority: "High",
      assignee: "Alice Brown",
      dueDate: "2025-09-20",
    },
  ];

  const data: GroupData<Task>[] = [{ items: tasks }];

  return (
    <div className="h-[500px] w-full p-4">
      <ListTable<Task>
        columnHeaders={columns}
        data={data}
        showColumnVisibilityToggle={false}
        showKebabMenu={false}
        rowColSpans={{
          "2": { status: 2 }, // row SK-002: status spans status + priority
          "4": { title: 3 }, // row 4 (divider): title spans title + status + priority
        }}
        rowRowSpans={{
          "1": { assignee: 2 }, // row SK-001: assignee cell spans rows 1 and 2
        }}
      />
    </div>
  );
};
