import type { Meta, StoryObj } from "@storybook/react";
import Table from "./components/Table";
import { TableRowType, TableVariant } from "./types";
import React, { useState, useCallback } from "react";
import { fn } from "storybook/test";
import ProjectTableSkeletonLoader from "../../molecules/ProjectTableSkeletonLoader/ProjectTableSkeletonLoader";
import { storyAvatars, storyProjectIcons } from "../../../assets/stories";

// Simple search icon component for empty state examples
const SearchIcon = ({ className = "" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <Path d="m21 21-4.35-4.35" />
  </svg>
);

// Simple document icon component for empty state examples
const DocumentIcon = ({ className = "" }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
    <polyline points="14,2 14,8 20,8" />
  </svg>
);

// Fix the Path component issue
const Path = ({ d }: { d: string }) => <path d={d} />;

// Mock data types
interface Project {
  id: string;
  name: string;
  access: string;
  key: string;
  members: Array<{
    id: string;
    name: string;
    avatar: string;
  }>;
  lastUpdate: string;
  icon?: string;
  [key: string]: unknown; // Add index signature to match TableRowType
}

// Generate mock data
const generateMockData = (count: number): Project[] => {
  const projects: Project[] = [];
  const names = [
    "Project Alpha",
    "Project Beta",
    "Project Gamma",
    "Project Delta",
    "Project Epsilon",
  ];
  const access = ["Public", "Private", "Team"];
  const members = [
    { id: "1", name: "John Doe", avatar: storyAvatars[5] },
    { id: "2", name: "Jane Smith", avatar: storyAvatars[5] },
    { id: "3", name: "Bob Wilson", avatar: storyAvatars[5] },
    { id: "4", name: "Alice Brown", avatar: storyAvatars[5] },
    { id: "5", name: "Charlie Davis", avatar: storyAvatars[5] },
  ];

  for (let i = 0; i < count; i++) {
    projects.push({
      id: `project-${i}`,
      name: names[i % names.length] + ` ${i + 1}`,
      access: access[i % access.length],
      key: ["PM", "DEV", "QA", "UI", "API"][i % 5],
      members: members.slice(0, Math.floor(Math.random() * 5) + 1),
      lastUpdate: `${Math.floor(Math.random() * 24)} hours ago`,
      icon: storyProjectIcons[i % storyProjectIcons.length],
    });
  }

  return projects;
};

// Custom hook for infinite loading simulation
const useInfiniteData = (pageSize: number = 10) => {
  const [data, setData] = useState<Project[]>(generateMockData(pageSize));
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const newData = generateMockData(pageSize);
    setData((prev) => [...prev, ...newData]);

    // Stop loading after reaching 50 items
    if (data.length >= 50) {
      setHasMore(false);
    }

    setLoading(false);
  }, [loading, hasMore, data.length, pageSize]);

  return { data, loading, hasMore, loadMore };
};

// Render functions for complex cells
const renderProjectName = (name: unknown) => (
  <div className="flex gap-3 py-2">
    <div className="inline-flex flex-col items-start gap-1">
      <div className="inline-flex h-6 items-center justify-center gap-1">
        <h3 className="justify-start text-base leading-none font-medium text-black">
          {name as string}
        </h3>
      </div>
    </div>
  </div>
);

const renderMembers = (members: unknown) => {
  const membersList = members as Project["members"];
  return (
    <div className="inline-flex flex-col items-start justify-center gap-1">
      <div className="flex flex-col items-start justify-center gap-1">
        <ul className="inline-flex items-start justify-start" role="list">
          {membersList.slice(0, 4).map((member, index) => (
            <li
              key={member.id}
              className="relative size-9"
              style={{ marginLeft: index > 0 ? "-8px" : "0" }}
            >
              <img
                className="size-9 rounded-full border border-white"
                src={member.avatar}
                alt={member.name}
                title={member.name}
              />
            </li>
          ))}
          {membersList.length > 4 && (
            <li
              className="inline-flex size-9 flex-col items-center justify-center gap-1 rounded-full bg-zinc-100 px-2 py-1.5"
              style={{ marginLeft: "-8px" }}
            >
              <span className="text-primary body2">
                +{membersList.length - 4}
              </span>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
};

const renderActions = () => (
  <div className="flex items-center justify-start gap-2">
    <button
      className="relative size-4 overflow-hidden rounded p-1 hover:bg-gray-200"
      aria-label="More actions"
    >
      <div className="absolute top-[2px] left-[6.67px] h-3 w-[2.67px] bg-black" />
    </button>
  </div>
);

// Enhanced row aria label function for better screen reader experience
const createRowAriaLabel = (
  row: TableRowType,
  index: number,
  columns: any[],
) => {
  const projectRow = row as Project;
  const rowNumber = `Row ${index + 1}`;

  // Get member names for better description
  const membersList = projectRow.members as Project["members"];
  const memberNames =
    membersList
      ?.slice(0, 3)
      .map((m) => m.name)
      .join(" ") || "";
  const additionalMembers =
    membersList?.length > 3 ? ` and ${membersList.length - 3} more` : "";
  const membersDescription = `Team has ${
    membersList?.length || 0
  } members ${memberNames}${additionalMembers}`;

  // Create narrative description
  const description = `Project name ${projectRow.name}, Access ${projectRow.access}, Key ${projectRow.key}, ${membersDescription}, Last updated ${projectRow.lastUpdate}`;

  return `${rowNumber}, ${description}`;
};

// Define accessible columns with proper screen reader support
const basicColumns = [
  {
    key: "name" as const,
    header: "NAME",
    width: "25%",
    render: renderProjectName,
    columnAriaLabel: "Project name",
    getCellAriaLabel: (value: unknown, row: TableRowType) =>
      `Project name: ${value}`,
  },
  {
    key: "access" as const,
    header: "ACCESS",
    width: "10%",
    columnAriaLabel: "Access level",
    getCellAriaLabel: (value: unknown) => `Access level: ${value}`,
    className: "pl-0",
  },
  {
    key: "key" as const,
    header: "KEY",
    width: "15%",
    columnAriaLabel: "Project key",
    getCellAriaLabel: (value: unknown) => `Project key: ${value}`,
    className: "pl-0",
  },
  {
    key: "members" as const,
    header: "MEMBERS",
    width: "25%",
    render: (value: unknown) => renderMembers(value),
    columnAriaLabel: "Team members",
    getCellAriaLabel: (value: unknown, row: TableRowType) => {
      const membersList = value as Project["members"];
      const memberCount = membersList?.length || 0;
      const memberNames =
        membersList
          ?.slice(0, 3)
          .map((m) => m.name)
          .join(", ") || "";
      const additional = memberCount > 3 ? ` and ${memberCount - 3} more` : "";
      return `Team has ${memberCount} members${
        memberNames ? `: ${memberNames}${additional}` : ""
      }`;
    },
    className: "pl-0",
  },
  {
    key: "lastUpdate" as const,
    header: "LAST WORK UPDATED",
    width: "20%",
    columnAriaLabel: "Last work update time",
    getCellAriaLabel: (value: unknown) => `Last updated: ${value}`,
    className: "pl-0",
  },
  {
    key: "actions" as const,
    header: "",
    width: "5%",
    render: renderActions,
    columnAriaLabel: "Actions",
    getCellAriaLabel: (value: unknown, row: TableRowType) =>
      `Actions for ${row.name}`,
    className: "pl-0",
  },
];

// Enhanced columns with accessibility features
const accessibleColumns = [
  {
    key: "name" as const,
    header: "NAME",
    width: "25%",
    render: renderProjectName,
    columnAriaLabel: "Project name",
    getCellAriaLabel: (value: unknown, row: TableRowType) =>
      `Project name: ${value}`,
  },
  {
    key: "access" as const,
    header: "ACCESS",
    width: "10%",
    columnAriaLabel: "Access level",
    getCellAriaLabel: (value: unknown) => `Access level: ${value}`,
  },
  {
    key: "key" as const,
    header: "KEY",
    width: "15%",
    columnAriaLabel: "Project key",
    getCellAriaLabel: (value: unknown) => `Project key: ${value}`,
  },
  {
    key: "members" as const,
    header: "MEMBERS",
    width: "25%",
    render: (value: unknown) => renderMembers(value),
    columnAriaLabel: "Team members",
    getCellAriaLabel: (value: unknown) => {
      const membersList = value as Project["members"];
      return `Team members: ${membersList.length} members - ${membersList
        .map((m) => m.name)
        .join(", ")}`;
    },
  },
  {
    key: "lastUpdate" as const,
    header: "LAST WORK UPDATED",
    width: "20%",
    columnAriaLabel: "Last work update time",
    getCellAriaLabel: (value: unknown) => `Last updated: ${value}`,
  },
  {
    key: "actions" as const,
    header: "",
    width: "5%",
    render: renderActions,
    columnAriaLabel: "Actions",
    getCellAriaLabel: (value: unknown, row: TableRowType) =>
      `Actions for ${row.name}`,
  },
];

// Stories component with infinite loading
const InfiniteTableStory = (args: Parameters<typeof Table>[0]) => {
  const { data, loading, hasMore, loadMore } = useInfiniteData();

  return (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="h-96 w-full max-w-6xl">
        <Table
          {...args}
          columns={basicColumns}
          data={data}
          onLoadMore={loadMore}
          hasMore={hasMore}
          isLoading={loading}
          tableAriaLabel="Projects table with infinite scrolling"
          tableAriaDescription="Table that automatically loads more projects as you scroll. Use arrow keys to navigate between rows."
          generateRowAriaLabel={createRowAriaLabel}
        />
      </div>
    </div>
  );
};

const meta: Meta<typeof Table> = {
  title: "Components/Organisms/Table",
  component: Table,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `

## Props Documentation

### Core Props

#### \`columns: TableColumn<T>[]\` (Required)
Array of column definitions that specify how data should be displayed and structured.

**Column Definition Interface:**
\`\`\`tsx
interface TableColumn<T> {
  key: string;              // Data property key or custom identifier
  header: React.ReactNode;            // Header content: text, checkbox, icon, or any custom node
  width?: string;                     // Width as a percentage string (e.g., '25%')
  className?: string;                 // Additional CSS classes for the column
  render?: (value: T[keyof T], row: T, index: number) => React.ReactNode;
  columnAriaLabel?: string;           // ARIA label for screen readers
  getCellAriaLabel?: (value: T[keyof T], row: T, index: number) => string;
}
\`\`\`

**Examples:**
\`\`\`tsx
// Basic column
{ key: 'name', header: 'Name' }

// Column with custom width and styling
{ 
  key: 'email', 
  header: 'Email Address', 
  width: '25%',
  className: 'text-blue-600' 
}

// Column with custom renderer
{
  key: 'actions',
  header: 'Actions',
  render: (value, row, index) => (
    <button onClick={() => handleEdit(row)}>Edit</button>
  )
}

// Accessible column with screen reader support
{
  key: 'status',
  header: 'Status',
  columnAriaLabel: 'User account status',
  getCellAriaLabel: (value, row) => \`Status: \${value} for \${row.name}\`
}

// Column with a custom node header (checkbox, icon, etc.)
// Provide columnAriaLabel so screen readers get a text label
{
  key: 'selected',
  header: <input type="checkbox" onChange={handleSelectAll} aria-label="Select all rows" />,
  columnAriaLabel: 'Select all rows',
  render: (value, row) => <input type="checkbox" checked={!!value} />
}
\`\`\`

#### \`data: T[]\` (Required)
Array of data objects to display in the table. Each object should extend \`TableRowType\` interface.

**Data Interface:**
\`\`\`tsx
interface TableRowType {
  id: string | number;    // Unique identifier for each row
  [key: string]: unknown; // Additional properties
}
\`\`\`

**Example:**
\`\`\`tsx
const userData = [
  { 
    id: 1, 
    name: 'John Doe', 
    email: 'john@example.com', 
    role: 'Admin',
    lastLogin: '2024-01-15'
  },
  { 
    id: 2, 
    name: 'Jane Smith', 
    email: 'jane@example.com', 
    role: 'User',
    lastLogin: '2024-01-14'
  }
];
\`\`\`

### Infinite Scrolling Props

#### \`onLoadMore?: () => Promise<void> | void\`
Callback function triggered when more data needs to be loaded. Used for infinite scrolling functionality.

**Examples:**
\`\`\`tsx
// Async data loading
const handleLoadMore = async () => {
  setLoading(true);
  try {
    const newData = await fetchMoreData(currentPage + 1);
    setData(prev => [...prev, ...newData]);
    setCurrentPage(prev => prev + 1);
  } catch (error) {
    console.error('Failed to load more data:', error);
  } finally {
    setLoading(false);
  }
};
\`\`\`

#### \`hasMore?: boolean\`
Indicates whether there is more data available to load. When \`false\`, infinite scrolling stops.

#### \`scrollThreshold?: number\`
Scroll percentage (0.0-1.0) at which to trigger \`onLoadMore\`. Default is 0.8 (80%).

**Examples:**
\`\`\`tsx
// Aggressive loading - triggers at 50% scroll
<Table scrollThreshold={0.5} ... />

// Conservative loading - triggers at 90% scroll  
<Table scrollThreshold={0.9} ... />

// Immediate loading - triggers at 10% scroll
<Table scrollThreshold={0.1} ... />
\`\`\`

### Loading States

#### \`isLoading?: boolean\`
Controls the loading state of the table. Works with \`customSkeletonLoader\` for initial loading or with \`infiniteScrollLoadingMessage\` for load more scenarios.

#### \`customSkeletonLoader?: React.ReactNode\`
Custom skeleton component to show during initial loading when \`loading={true}\` and \`data\` is empty.

**Example:**
\`\`\`tsx
const CustomSkeleton = () => (
  <div className="space-y-3">
    {Array.from({ length: 5 }).map((_, i) => (
      <div key={i} className="animate-pulse flex space-x-4">
        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
      </div>
    ))}
  </div>
);

<Table 
  isLoading={isInitialLoading}
  customSkeletonLoader={<CustomSkeleton />}
  ... 
/>
\`\`\`

#### \`infiniteScrollLoadingMessage?: string\`
Text message displayed during "load more" operations (when \`isLoading={true}\` but data exists).

### Styling Props

#### \`className?: string\`
Additional CSS classes for the table container.

#### \`height?: string\`
Maximum height of the table container. Enables vertical scrolling when content exceeds this height.

**Example:**
\`\`\`tsx
<Table height="400px" ... />
<Table height="50vh" ... />
\`\`\`

### Empty States

#### \`emptyStateType?: "no-data" | "no-search-results"\`
Specifies which empty state configuration to use when data is empty.

#### \`noDataState?: EmptyStateConfig\`
Configuration for the "no data" empty state.

#### \`noSearchResultsState?: EmptyStateConfig\`
Configuration for the "no search results" empty state.

**EmptyStateConfig Interface:**
\`\`\`tsx
interface EmptyStateConfig {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonIcon?: React.ReactElement;
  onButtonClick?: () => void;
  buttonVariant?: ButtonV2Props["variant"]; // "primary" | "secondary" | "tertiary" | "error" | "line"
}
\`\`\`

**Examples:**
\`\`\`tsx
// No data state
<Table
  emptyStateType="no-data"
  noDataState={{
    icon: <DocumentIcon className="w-8 h-8" />,
    title: "No projects yet",
    description: "Create your first project to get started",
    buttonText: "Create Project",
    onButtonClick: () => openCreateDialog(),
    buttonVariant: "tertiary"
  }}
  ...
/>

// No search results state
<Table
  emptyStateType="no-search-results"
  noSearchResultsState={{
    icon: <SearchIcon className="w-8 h-8" />,
    title: "No results found",
    description: "Try adjusting your search criteria",
    buttonText: "Clear Filters",
    onButtonClick: () => clearFilters()
  }}
  ...
/>
\`\`\`

### Interaction Props

#### \`onRowClick?: (row: T, index: number) => void\`
Callback function triggered when a table row is clicked.

**Example:**
\`\`\`tsx
const handleRowClick = (row, index) => {
  console.log('Clicked row:', row.name, 'at index:', index);
  navigate(\`/users/\${row.id}\`);
};

<Table onRowClick={handleRowClick} ... />
\`\`\`

### Accessibility Props

#### \`tableAriaLabel?: string\`
ARIA label for the entire table element. Provides context for screen readers.

#### \`tableAriaDescription?: string\`
ARIA description for the table. Provides additional context and usage instructions.

#### \`generateRowAriaLabel?: (row: T, index: number, columns: TableColumn<T>[]) => string\`
Function that generates comprehensive ARIA labels for each table row, providing screen readers with complete row context.

**Example:**
\`\`\`tsx
const createRowAriaLabel = (row, index, columns) => {
  return \`Row \${index + 1}: User \${row.name}, Email \${row.email}, Role \${row.role}, Last login \${row.lastLogin}\`;
};

<Table
  tableAriaLabel="User management table"
  tableAriaDescription="Table displaying user information with navigation and selection capabilities"
  generateRowAriaLabel={createRowAriaLabel}
  ...
/>
\`\`\`

## Complete Usage Examples

### Basic Table
\`\`\`tsx
const BasicTable = () => {
  const columns = [
    { key: 'name', header: 'Name' },
    { key: 'email', header: 'Email' },
    { key: 'role', header: 'Role' }
  ];

  const data = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' }
  ];

  return (
    <Table 
      columns={columns}
      data={data}
      tableAriaLabel="Users table"
    />
  );
};
\`\`\`

### Advanced Table with All Features
\`\`\`tsx
const AdvancedTable = () => {
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const columns = [
    {
      key: 'name',
      header: 'Name',
      width: 'w-64',
      render: (name, row) => (
        <div className="flex items-center space-x-2">
          <img src={row.avatar} alt="" className="w-8 h-8 rounded-full" />
          <span className="font-medium">{name}</span>
        </div>
      ),
      columnAriaLabel: 'User name with avatar',
      getCellAriaLabel: (name, row) => \`User: \${name}\`
    },
    {
      key: 'status',
      header: 'Status',
      render: (status) => (
        <span className={\`px-2 py-1 rounded-full text-xs \${
          status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }\`}>
          {status}
        </span>
      ),
      getCellAriaLabel: (status) => \`Account status: \${status}\`
    }
  ];

  const handleLoadMore = async () => {
    setLoading(true);
    const newData = await fetchMoreUsers();
    setData(prev => [...prev, ...newData]);
    setLoading(false);
  };

  const handleRowClick = (row, index) => {
    console.log('Clicked row:', row.name, 'at index:', index);
    // Handle navigation or other actions here
  };

  const createRowAriaLabel = (row, index) => {
    return \`Row \${index + 1}: \${row.name}, \${row.email}, Status: \${row.status}\`;
  };

  return (
    <Table
      columns={columns}
      data={data}
      onLoadMore={handleLoadMore}
      hasMore={hasMore}
      isLoading={loading}
      onRowClick={handleRowClick}
      scrollThreshold={0.8}
      height="500px"
      infiniteScrollLoadingMessage="Loading more users..."
      emptyStateType="no-data"
      noDataState={{
        icon: <UsersIcon />,
        title: "No users found",
        description: "Start by inviting team members",
        buttonText: "Invite Users",
        onButtonClick: openInviteDialog
      }}
      tableAriaLabel="Team members table with selection"
      tableAriaDescription="Interactive table for managing team members with infinite scrolling and multi-selection"
      generateRowAriaLabel={createRowAriaLabel}
    />
  );
};
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],

  args: {
    hasMore: true,
    isLoading: false,
    height: "542px",
    scrollThreshold: 0.8,
    infiniteScrollLoadingMessage: "Loading more data...",
    tableAriaLabel: "Projects table",
    tableAriaDescription:
      "A table displaying project information with infinite scrolling",
  },
};

export default meta;
type Story = StoryObj<typeof Table>;

// Basic story with static data
export const Default: Story = {
  render: (args) => (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-6xl">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: basicColumns,
    data: generateMockData(5),
    onLoadMore: undefined,
    hasMore: false,
    height: "542px",
    tableAriaLabel: "Projects table",
    tableAriaDescription:
      "Table displaying project information including names, access levels, team members, and last update times",
    generateRowAriaLabel: createRowAriaLabel,
  },
};

// Infinite scrolling story
export const InfiniteScrolling: Story = {
  render: InfiniteTableStory,
  args: {},
};

// No data state - when there's genuinely no data
export const NoDataState: Story = {
  render: (args) => (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-6xl">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: basicColumns,
    data: [],
    onLoadMore: undefined,
    hasMore: false,
    height: "542px",
    emptyStateType: "no-data",
    noDataState: {
      icon: <DocumentIcon className="h-5 w-5 text-zinc-500" />,
      title: "No projects yet",
      description:
        "Get started by creating your first project. Projects help you organize your work and collaborate with your team.",
    },
    tableAriaLabel: "Projects table - no projects available",
    tableAriaDescription:
      "Table for displaying projects. Currently no projects have been created.",
    generateRowAriaLabel: createRowAriaLabel,
  },
};

// No search results state - when search/filter returns no results
export const NoSearchResultsState: Story = {
  render: (args) => (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-6xl">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: basicColumns,
    data: [],
    onLoadMore: undefined,
    hasMore: false,
    height: "542px",
    emptyStateType: "no-search-results",
    noSearchResultsState: {
      icon: <SearchIcon className="h-5 w-5 text-zinc-500" />,
      title: "No results found",
      description:
        "We couldn't find any matches for your search. Please try using a different term.",
    },
    tableAriaLabel: "Projects table - no search results",
    tableAriaDescription:
      "Table showing search results for projects. No matches found for current search criteria.",
    generateRowAriaLabel: createRowAriaLabel,
  },
};

// Both states configured - showing no-data by default
export const BothStatesConfigured: Story = {
  render: (args) => (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-6xl">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: basicColumns,
    data: [],
    onLoadMore: undefined,
    hasMore: false,
    height: "542px",
    emptyStateType: "no-data",
    noDataState: {
      icon: <DocumentIcon className="h-5 w-5 text-zinc-500" />,
      title: "No projects yet",
      description:
        "Get started by creating your first project to organize your work.",
    },
    noSearchResultsState: {
      icon: <SearchIcon className="h-5 w-5 text-zinc-500" />,
      title: "No results found",
      description:
        "We couldn't find any matches for your search. Try different keywords.",
    },
    tableAriaLabel: "Projects table with multiple empty state configurations",
    tableAriaDescription:
      "Table configured to show different empty states based on context. Currently showing no data state.",
  },
};

// Both states configured - showing no-search-results
export const BothStatesConfiguredSearchResults: Story = {
  render: (args) => (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-6xl">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: basicColumns,
    data: [],
    onLoadMore: undefined,
    hasMore: false,
    height: "542px",
    emptyStateType: "no-search-results",
    noDataState: {
      icon: <DocumentIcon className="h-5 w-5 text-zinc-500" />,
      title: "No projects yet",
      description:
        "Get started by creating your first project to organize your work.",
    },
    noSearchResultsState: {
      icon: <SearchIcon className="h-5 w-5 text-zinc-500" />,
      title: "No results found",
      description:
        "We couldn't find any matches for your search. Try different keywords.",
    },
    tableAriaLabel:
      "Projects table showing search results with multiple empty state configurations",
    tableAriaDescription:
      "Table configured to show different empty states based on context. Currently showing no search results state.",
  },
};

// Empty state with tertiary variant button
export const EmptyStateWithTertiaryButton: Story = {
  render: (args) => (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-6xl">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: basicColumns,
    data: [],
    onLoadMore: undefined,
    hasMore: false,
    height: "542px",
    emptyStateType: "no-data",
    noDataState: {
      icon: <DocumentIcon className="h-5 w-5 text-zinc-500" />,
      title: "No projects yet",
      description: "Create your first project to get started.",
      buttonText: "Create Project",
      onButtonClick: () => {},
      buttonVariant: "tertiary",
    },
    tableAriaLabel: "Projects table with tertiary button",
    tableAriaDescription:
      "Table showing empty state with a tertiary-styled action button.",
  },
};

// Simple columns with accessibility support
const simpleColumns = [
  {
    key: "name" as const,
    header: "Name",
    columnAriaLabel: "Project name",
    getCellAriaLabel: (value: unknown) => `Project name: ${value}`,
  },
  {
    key: "access" as const,
    header: "Access",
    columnAriaLabel: "Access level",
    getCellAriaLabel: (value: unknown) => `Access level: ${value}`,
  },
  {
    key: "key" as const,
    header: "Key",
    columnAriaLabel: "Project key",
    getCellAriaLabel: (value: unknown) => `Project key: ${value}`,
  },
  {
    key: "lastUpdate" as const,
    header: "Last Updated",
    columnAriaLabel: "Last update time",
    getCellAriaLabel: (value: unknown) => `Last updated: ${value}`,
  },
];

export const SimpleTable: Story = {
  render: (args) => (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-6xl">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: simpleColumns,
    data: generateMockData(10),
    onLoadMore: undefined,
    hasMore: false,
    height: "542px",
    tableAriaLabel: "Simple projects table",
    tableAriaDescription:
      "Basic table layout displaying project information without custom renderers.",
    generateRowAriaLabel: createRowAriaLabel,
  },
};

// Empty state with action button
export const EmptyStateWithButton: Story = {
  render: (args) => (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-6xl">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: basicColumns,
    data: [],
    onLoadMore: undefined,
    hasMore: false,
    height: "542px",
    emptyStateType: "no-data",
    noDataState: {
      icon: <DocumentIcon className="h-5 w-5 text-zinc-500" />,
      title: "No projects available",
      description:
        "No projects have been added yet. Once you add projects, they will be displayed here.",
      buttonText: "Create project",
      onButtonClick: fn(),
    },
    tableAriaLabel: "Projects table with action button in empty state",
    tableAriaDescription:
      "Empty table with a create project button to get started.",
  },
};

// Custom skeleton loader story
export const WithCustomSkeletonLoader: Story = {
  render: () => {
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<Project[]>([]);

    // Simulate initial loading
    React.useEffect(() => {
      const timer = setTimeout(() => {
        setLoading(false);
        setData(generateMockData(5));
      }, 3000); // Show skeleton for 3 seconds

      return () => clearTimeout(timer);
    }, []);

    const handleReload = () => {
      setLoading(true);
      setData([]);
      setTimeout(() => {
        setLoading(false);
        setData(generateMockData(5));
      }, 3000);
    };

    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="w-full max-w-6xl">
          <div className="mb-4">
            <button
              onClick={handleReload}
              className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
              aria-describedby="reload-help"
              disabled={loading}
              aria-label={
                loading
                  ? "Loading in progress"
                  : "Reload table to show skeleton loader"
              }
            >
              {loading ? "Loading..." : "Reload Table (Show Skeleton)"}
            </button>
            <p id="reload-help" className="mt-2 text-sm text-gray-600">
              <strong>Recommended Approach:</strong> This demonstrates the
              preferred way to handle initial loading. Click "Reload Table" to
              see the custom skeleton loader in action instead of text-based
              loading messages. The skeleton shows content structure while
              loading.
            </p>
          </div>
          <div className="h-96">
            <Table
              columns={basicColumns}
              data={data}
              isLoading={loading}
              hasMore={false}
              height="542px"
              customSkeletonLoader={<ProjectTableSkeletonLoader />}
              tableAriaLabel="Projects table with custom skeleton loader"
              tableAriaDescription={
                loading
                  ? "Loading projects data. Please wait while content is being fetched."
                  : "Projects table showing loaded data. Use arrow keys to navigate between rows."
              }
            />
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: `
**Recommended Approach for Initial Loading**

This story demonstrates the \`customSkeletonLoader\` prop feature, which is the preferred way to handle initial loading states. 

When \`loading={true}\` and \`data\` is empty, the table renders the custom skeleton loader instead of text-based loading messages. This provides:

- **Better User Experience**: Shows content structure while loading
- **Visual Consistency**: Matches your design system
- **Professional Appearance**: More polished than simple text messages

**Usage**: Always use custom skeleton loaders for initial loading. Reserve text loading messages (\`loadingMoreMessage\`) only for "load more" scenarios.
        `,
      },
    },
  },
};

// Custom scroll threshold - load more at 50% scroll
export const EarlyLoadMoreTrigger: Story = {
  render: () => {
    const { data, loading, hasMore, loadMore } = useInfiniteData();

    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="w-full max-w-6xl">
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              <strong>Early Loading:</strong> This table triggers "load more"
              when you scroll to 50% of the content instead of the default 80%.
            </p>
          </div>
          <div className="h-96">
            <Table
              columns={basicColumns}
              data={data}
              onLoadMore={loadMore}
              hasMore={hasMore}
              isLoading={loading}
              scrollThreshold={0.5}
              tableAriaLabel="Projects table with early load trigger"
              tableAriaDescription="Table with infinite scrolling that loads more data when you scroll to 50% of the content. More aggressive loading for better perceived performance."
            />
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: `
This story demonstrates using a custom \`scrollThreshold\` of 0.5 (50%) instead of the default 0.8 (80%). 

This means new data will be loaded when the user has scrolled halfway through the current content, providing a more eager loading experience.
        `,
      },
    },
  },
};

// Custom scroll threshold - load more at 90% scroll
export const LateLoadMoreTrigger: Story = {
  render: () => {
    const { data, loading, hasMore, loadMore } = useInfiniteData();

    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="w-full max-w-6xl">
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              <strong>Late Loading:</strong> This table triggers "load more"
              when you scroll to 90% of the content, requiring users to scroll
              almost to the bottom.
            </p>
          </div>
          <div className="h-96">
            <Table
              columns={basicColumns}
              data={data}
              onLoadMore={loadMore}
              hasMore={hasMore}
              isLoading={loading}
              scrollThreshold={0.9}
              tableAriaLabel="Projects table with late load trigger"
              tableAriaDescription="Table with conservative infinite scrolling that loads more data only when you scroll to 90% of the content. Waits until user is almost at bottom."
            />
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: `
This story demonstrates using a custom \`scrollThreshold\` of 0.9 (90%) instead of the default 0.8 (80%). 

This means new data will only be loaded when the user has scrolled very close to the bottom, providing a more conservative loading experience.
        `,
      },
    },
  },
};

// Custom scroll threshold - immediate load more
export const ImmediateLoadMoreTrigger: Story = {
  render: () => {
    const { data, loading, hasMore, loadMore } = useInfiniteData();

    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="w-full max-w-6xl">
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              <strong>Immediate Loading:</strong> This table triggers "load
              more" as soon as you start scrolling (threshold: 0.1 or 10%).
            </p>
          </div>
          <div className="h-96">
            <Table
              columns={basicColumns}
              data={data}
              onLoadMore={loadMore}
              hasMore={hasMore}
              isLoading={loading}
              scrollThreshold={0.1}
              tableAriaLabel="Projects table with immediate load trigger"
              tableAriaDescription="Table with very aggressive infinite scrolling that loads more data as soon as you start scrolling (10% threshold). Creates eager loading experience."
            />
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: `
This story demonstrates using a very low \`scrollThreshold\` of 0.1 (10%). 

This creates an aggressive loading experience where new data is fetched almost immediately when the user starts scrolling.
        `,
      },
    },
  },
};

// Row click with alert story
export const RowClickWithAlert: Story = {
  render: () => {
    const mockData = generateMockData(8);

    const handleRowClick = (row: Project, index: number) => {
      // Show alert with row information
      alert(
        `Row clicked!\n\n` +
          `Project: ${row.name}\n` +
          `Access: ${row.access}\n` +
          `Key: ${row.key}\n` +
          `Team Members: ${row.members.length}\n` +
          `Last Update: ${row.lastUpdate}\n` +
          `Row Index: ${index}`,
      );
    };

    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="w-full max-w-6xl">
          <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-4">
            <h3 className="mb-2 text-lg font-semibold text-amber-900">
              Row Click Demo
            </h3>
            <p className="text-sm text-amber-800">
              Click on any row to see an alert with the project information.
              This demonstrates how to handle row click events and access the
              complete row data.
            </p>
          </div>
          <div className="h-96">
            <Table
              columns={basicColumns}
              data={mockData}
              onRowClick={handleRowClick}
              tableAriaLabel="Projects table with row click functionality"
              tableAriaDescription="Interactive table where clicking any row will display project details in an alert. Click or press Enter on any row to see the information."
              generateRowAriaLabel={createRowAriaLabel}
            />
          </div>
        </div>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: `
**Row Click with Alert Demo**

This story demonstrates how to handle row click events using the \`onRowClick\` prop. When a user clicks on any table row, an alert displays the complete project information.

### Key Features:
- **Row Click Handler**: Uses \`onRowClick\` prop to capture row interactions
- **Complete Row Data**: Access to all row properties and metadata
- **Row Index**: Provides the clicked row's position in the table
- **Alert Display**: Shows formatted project information
- **Keyboard Support**: Works with Enter key for accessibility

### Implementation:
\`\`\`tsx
const handleRowClick = (row, index) => {
  alert(\`Project: \${row.name}\\nAccess: \${row.access}\\n...\`);
};

<Table onRowClick={handleRowClick} ... />
\`\`\`

### Use Cases:
- Navigation to detail pages
- Quick preview of row data
- Row selection/deselection
- Context menu triggers
- Inline editing activation

This pattern is commonly used for navigation, selection, or showing quick details without leaving the current page.
        `,
      },
    },
  },
};

// Define accessible columns with proper screen reader support
const basicColumns100 = [
  {
    key: "name" as const,
    header: "NAME",
    width: "25%",
    render: renderProjectName,
    columnAriaLabel: "Project name",
    getCellAriaLabel: (value: unknown, row: TableRowType) =>
      `Project name: ${value}`,
  },
  {
    key: "access" as const,
    header: "ACCESS",
    width: "10%",
    columnAriaLabel: "Access level",
    getCellAriaLabel: (value: unknown) => `Access level: ${value}`,
  },
  {
    key: "key" as const,
    header: "KEY",
    width: "15%",
    columnAriaLabel: "Project key",
    getCellAriaLabel: (value: unknown) => `Project key: ${value}`,
  },
  {
    key: "members" as const,
    header: "MEMBERS",
    width: "25%",
    render: (value: unknown) => renderMembers(value),
    columnAriaLabel: "Team members",
    getCellAriaLabel: (value: unknown, row: TableRowType) => {
      const membersList = value as Project["members"];
      const memberCount = membersList?.length || 0;
      const memberNames =
        membersList
          ?.slice(0, 3)
          .map((m) => m.name)
          .join(", ") || "";
      const additional = memberCount > 3 ? ` and ${memberCount - 3} more` : "";
      return `Team has ${memberCount} members${
        memberNames ? `: ${memberNames}${additional}` : ""
      }`;
    },
  },
  {
    key: "lastUpdate" as const,
    header: "LAST WORK UPDATED",
    width: "20%",
    columnAriaLabel: "Last work update time",
    getCellAriaLabel: (value: unknown) => `Last updated: ${value}`,
  },
  {
    key: "actions" as const,
    header: "",
    width: "5%",
    render: renderActions,
    columnAriaLabel: "Actions",
    getCellAriaLabel: (value: unknown, row: TableRowType) =>
      `Actions for ${row.name}`,
  },
];

// Add a story to demonstrate the 100% width sum requirement
export const PercentageWidthTable: Story = {
  render: (args) => (
    <div className="flex min-h-screen items-center justify-center p-8">
      <div className="w-full max-w-6xl">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: basicColumns100,
    data: generateMockData(10),
    onLoadMore: undefined,
    hasMore: false,
    height: "542px",
    tableAriaLabel: "Projects table with percentage widths",
    tableAriaDescription:
      "Table with columns using percentage widths that sum to 100%.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates the use of percentage-based column widths. All columns' widths sum to 100%. If the sum is not 100%, a warning will be shown in the console.",
      },
    },
  },
};

export const CardVariant: Story = {
  render: (args) => (
    <div className="h-screen w-full p-4">
      <div className="h-full w-full">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: basicColumns,
    data: generateMockData(15),
    variant: TableVariant.CARD,
    onLoadMore: undefined,
    hasMore: false,
    height: "600px",
    tableAriaLabel: "Projects table with card variant",
    tableAriaDescription:
      "Table displaying rows as individual cards with borders and spacing between them.",
    onRowClick: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates the card variant of the Table component. Each row is displayed as an individual card with borders, shadows, and spacing between rows. This variant is perfect for creating visually separated content while maintaining responsive width distribution.",
      },
    },
  },
};

export const CardVariantWithInfiniteScroll: Story = {
  render: (args) => {
    const [data, setData] = useState(generateMockData(10));
    const [isLoading, setIsLoading] = useState(false);

    const handleLoadMore = useCallback(async () => {
      if (isLoading) return;

      setIsLoading(true);
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const newData = generateMockData(5);
      setData((prevData) => [...prevData, ...newData]);
      setIsLoading(false);
    }, [isLoading]);

    return (
      <div className="h-screen w-full p-4">
        <div className="h-full w-full">
          <Table
            {...args}
            data={data}
            onLoadMore={handleLoadMore}
            isLoading={isLoading}
          />
        </div>
      </div>
    );
  },
  args: {
    columns: basicColumns,
    variant: TableVariant.CARD,
    hasMore: true,
    height: "600px",
    infiniteScrollLoadingMessage: "Loading more projects...",
    tableAriaLabel: "Projects table with card variant and infinite scrolling",
    tableAriaDescription:
      "Table with card layout that loads more content as you scroll to the bottom.",
    onRowClick: fn(),
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story shows the card variant combined with infinite scrolling functionality. As you scroll to the bottom, new card rows are dynamically loaded and added to the table with smooth transitions.",
      },
    },
  },
};

export const CardVariantEmptyState: Story = {
  render: (args) => (
    <div className="h-screen w-full p-4">
      <div className="h-full w-full">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: basicColumns,
    data: [],
    variant: TableVariant.CARD,
    height: "600px",
    emptyStateType: "no-data",
    noDataState: {
      icon: <DocumentIcon className="h-16 w-16 text-gray-300" />,
      title: "No Projects Found",
      description: "There are no projects to display at the moment.",
      buttonText: "Create New Project",
      onButtonClick: fn(),
    },
    tableAriaLabel: "Empty projects table with card variant",
    tableAriaDescription:
      "Card variant table showing empty state when no data is available.",
  },
  parameters: {
    docs: {
      description: {
        story:
          "This story demonstrates how the card variant handles empty states. The empty state display adapts to the card layout while maintaining the same functionality and visual consistency.",
      },
    },
  },
};

export const CardVariantAccessibility: Story = {
  render: (args) => (
    <div className="h-screen w-full p-4">
      <div className="h-full w-full">
        <Table {...args} />
      </div>
    </div>
  ),
  args: {
    columns: accessibleColumns,
    data: generateMockData(8),
    variant: TableVariant.CARD,
    height: "600px",
    tableAriaLabel: "Accessible card variant projects table",
    tableAriaDescription:
      "A comprehensive table displaying project information in card format with full accessibility support including screen reader compatibility, keyboard navigation, and ARIA labels.",
    generateRowAriaLabel: createRowAriaLabel,
    onRowClick: (row: TableRowType, index: number) =>
      alert(
        `Card ${index + 1} clicked: ${row.name}. This demonstrates keyboard accessibility - try using Enter key on focused cards.`,
      ),
  },
  parameters: {
    docs: {
      description: {
        story: `
### Card Variant Accessibility Features

This story demonstrates the comprehensive accessibility features available in the card variant:

#### Screen Reader Support
- **Table Structure**: Proper ARIA roles and labels for table navigation
- **Card Headers**: Each card has column headers aligned with content for clear context
- **Row Descriptions**: Detailed row descriptions combining all cell information
- **Action Descriptions**: Clear descriptions for interactive elements

#### Keyboard Navigation
- **Tab Navigation**: Full keyboard navigation through all interactive elements
- **Enter/Space**: Activate row clicks using Enter or Space keys
- **Focus Management**: Visual focus indicators for all interactive elements

#### ARIA Labels
- **columnAriaLabel**: Screen reader descriptions for each column header
- **getCellAriaLabel**: Custom descriptions for cell content
- **rowAriaLabel**: Comprehensive row descriptions combining all data
- **tableAriaLabel**: Overall table description
- **tableAriaDescription**: Detailed table purpose and content explanation

#### Card-Specific Features
- **Sticky Header**: Column headers remain visible while scrolling for context
- **Flexible Layout**: Cards adapt to different screen sizes while maintaining accessibility
- **Clear Associations**: Each card cell is properly associated with its header
- **Interactive States**: Clear hover and focus states for better usability

#### Best Practices
- All interactive elements have proper ARIA labels
- Color is not the only means of conveying information
- Text has sufficient contrast ratios
- Focus indicators are clearly visible
- Screen reader announcements are informative but not verbose

Try using a screen reader or keyboard navigation to experience the full accessibility features.
        `,
      },
    },
  },
};

export const NodeHeaders: Story = {
  render: (args) => {
    const notificationTypes: TableRowType[] = [
      { id: "status-change", name: "Status changes" },
      { id: "new-comment", name: "New comments" },
      { id: "mention", name: "Mentions" },
      { id: "assignment", name: "Assignments" },
      { id: "attachment", name: "Attachments" },
    ];
    const [emailEnabled, setEmailEnabled] = useState<Set<string>>(new Set());

    const allEnabled = emailEnabled.size === notificationTypes.length;

    const toggleAll = () => {
      setEmailEnabled(
        allEnabled
          ? new Set<string>()
          : new Set(notificationTypes.map((row) => row.id as string)),
      );
    };

    const toggleRow = (id: string) => {
      setEmailEnabled((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });
    };

    const nodeHeaderColumns = [
      {
        key: "name" as const,
        header: "NOTIFICATIONS FOR ALL WORK ITEMS",
        width: "85%",
        columnAriaLabel: "Notification type",
      },
      {
        key: "email" as const,
        header: (
          <span className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={allEnabled}
              onChange={toggleAll}
              aria-label="Toggle email notifications for all work items"
              className="h-4 w-4 cursor-pointer"
            />
            EMAIL
          </span>
        ),
        width: "15%",
        columnAriaLabel: "Email notifications",
        render: (_value: unknown, row: TableRowType) => (
          <input
            type="checkbox"
            checked={emailEnabled.has(row.id as string)}
            onChange={() => toggleRow(row.id as string)}
            onClick={(e) => e.stopPropagation()}
            aria-label={`Email notifications for ${row.name}`}
            className="h-4 w-4 cursor-pointer"
          />
        ),
        getCellAriaLabel: (_value: unknown, row: TableRowType) =>
          `Email notifications ${emailEnabled.has(row.id as string) ? "enabled" : "disabled"} for ${row.name}`,
      },
    ];

    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <div className="w-full max-w-6xl">
          <Table
            {...args}
            columns={nodeHeaderColumns}
            data={notificationTypes}
            tableAriaLabel="Work item notification settings"
            tableAriaDescription="Table with a custom node header: a checkbox with an EMAIL label that toggles email notifications for all work items."
          />
        </div>
      </div>
    );
  },
  args: {
    onLoadMore: undefined,
    hasMore: false,
    height: "330px",
  },
  parameters: {
    docs: {
      // Static snippet required: dynamic source generation deep-serializes the
      // React elements used as column headers and hangs the docs addon.
      source: {
        type: "code",
        code: `
const columns = [
  {
    key: "name",
    header: "NOTIFICATIONS FOR ALL WORK ITEMS",
    width: "85%",
    columnAriaLabel: "Notification type",
  },
  {
    key: "email",
    header: (
      <span className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={allEnabled}
          onChange={toggleAll}
          aria-label="Toggle email notifications for all work items"
        />
        EMAIL
      </span>
    ),
    width: "15%",
    columnAriaLabel: "Email notifications",
    render: (_value, row) => (
      <input
        type="checkbox"
        checked={emailEnabled.has(row.id)}
        onChange={() => toggleRow(row.id)}
        aria-label={\`Email notifications for \${row.name}\`}
      />
    ),
  },
];

<Table columns={columns} data={notificationTypes} />;
        `.trim(),
      },
      description: {
        story:
          "This story demonstrates that column headers accept any React node, not just strings. The EMAIL column's header is a checkbox with a text label that toggles email notifications for every work item at once. When a header is not a plain string, provide `columnAriaLabel` so screen readers still get a text label for the column.",
      },
    },
  },
};
