import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import TableV2 from "./TableV2";
import type { TableV2Props, GridHeader, GridRow } from "./types";
import { TableV2RowHighlight } from "./types";
import { Checkbox } from "../../atoms";
import {
  SearchIcon,
  ExportIcon,
  PlusIcon,
  FileTextIcon,
  TimerIcon,
} from "../../../icons";
import { storyAvatars } from "../../../assets/stories";

const meta: Meta<typeof TableV2> = {
  title: "Components/Organisms/TableV2",
  component: TableV2,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// ============================================================================
// Basic Table
// ============================================================================

const basicHeaders: GridHeader[] = [
  { id: "name", label: "Name", width: "25%" },
  { id: "email", label: "Email", width: "30%" },
  { id: "role", label: "Role", width: "20%" },
  { id: "status", label: "Status", width: "25%" },
];

const basicRows: GridRow[] = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "Engineer",
    status: "Active",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    role: "Designer",
    status: "Active",
  },
  {
    id: 3,
    name: "Carol White",
    email: "carol@example.com",
    role: "Manager",
    status: "Inactive",
  },
];

export const Basic: Story = {
  args: {
    tableName: "Team Members",
    headers: basicHeaders,
    rows: basicRows,
  },
};

// ============================================================================
// With Profile Cells (Avatar + Name + Company)
// ============================================================================

const ProfileCell = ({
  avatar,
  name,
  company,
}: {
  avatar: string;
  name: string;
  company: string;
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
    <img
      src={avatar}
      alt={name}
      style={{
        width: "40px",
        height: "40px",
        borderRadius: "50%",
        objectFit: "cover",
      }}
    />
    <div>
      <div style={{ fontWeight: 600, fontSize: "14px" }}>{name}</div>
      <div style={{ fontSize: "12px", color: "#666" }}>{company}</div>
    </div>
  </div>
);

const profileHeaders: GridHeader[] = [
  { id: "profile", label: "Name", width: "35%" },
  { id: "badges", label: "Tags", width: "35%" },
  { id: "file", label: "File", width: "30%" },
];

const profileRows: GridRow[] = [
  {
    id: 1,
    profile: (
      <ProfileCell avatar={storyAvatars[2]} name="Samuel West" company="Acme" />
    ),
    badges: (
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <span
          style={{
            padding: "4px 12px",
            backgroundColor: "#fef3c7",
            borderRadius: "12px",
            fontSize: "12px",
          }}
        >
          Badge
        </span>
        <span
          style={{
            padding: "4px 12px",
            backgroundColor: "#fef3c7",
            borderRadius: "12px",
            fontSize: "12px",
          }}
        >
          Badge
        </span>
        <span
          style={{
            padding: "4px 12px",
            backgroundColor: "#fef3c7",
            borderRadius: "12px",
            fontSize: "12px",
          }}
        >
          Badge
        </span>
        <span
          style={{
            padding: "4px 12px",
            backgroundColor: "#f3f4f6",
            borderRadius: "12px",
            fontSize: "12px",
          }}
        >
          +4
        </span>
      </div>
    ),
    file: (
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "18px" }}>📄</span>
        <span style={{ fontSize: "13px" }}>Tech requirements.pdf</span>
      </div>
    ),
  },
  {
    id: 2,
    profile: (
      <ProfileCell avatar={storyAvatars[3]} name="Samuel West" company="Acme" />
    ),
    badges: (
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <span
          style={{
            padding: "4px 12px",
            backgroundColor: "#fef3c7",
            borderRadius: "12px",
            fontSize: "12px",
          }}
        >
          Badge
        </span>
        <span
          style={{
            padding: "4px 12px",
            backgroundColor: "#fef3c7",
            borderRadius: "12px",
            fontSize: "12px",
          }}
        >
          Badge
        </span>
      </div>
    ),
    file: (
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "18px" }}>📄</span>
        <span style={{ fontSize: "13px" }}>Requirements.pdf</span>
      </div>
    ),
  },
];

export const WithProfiles: Story = {
  args: {
    tableName: "People",
    headers: profileHeaders,
    rows: profileRows,
    height: "400px",
  },
};

// ============================================================================
// With Selection (Checkboxes)
// ============================================================================

export const WithSelection: Story = {
  render: () => {
    const [selectedRows, setSelectedRows] = useState<(string | number)[]>([]);

    const handleSelectAll = () => {
      if (selectedRows.length === basicRows.length) {
        setSelectedRows([]);
      } else {
        setSelectedRows(basicRows.map((r) => r.id));
      }
    };

    const handleSelectRow = (id: string | number) => {
      setSelectedRows((prev) =>
        prev.includes(id) ? prev.filter((rid) => rid !== id) : [...prev, id],
      );
    };

    const headersWithCheckbox: GridHeader[] = [
      {
        id: "checkbox",
        label: (
          <Checkbox
            ariaLabel="Select all rows"
            checked={selectedRows.length === basicRows.length}
            onChange={handleSelectAll}
          />
        ),
        width: "50px",
        align: "center",
      },
      ...basicHeaders,
    ];

    const rowsWithCheckbox = basicRows.map((row) => ({
      ...row,
      checkbox: (
        <Checkbox
          ariaLabel={`Select row ${row.id}`}
          checked={selectedRows.includes(row.id)}
          onChange={() => handleSelectRow(row.id)}
        />
      ),
    }));

    return (
      <div>
        <p style={{ marginBottom: "12px", fontSize: "14px" }}>
          Selected: {selectedRows.length} rows
        </p>
        <TableV2
          tableName="Team Members"
          headers={headersWithCheckbox}
          rows={rowsWithCheckbox}
        />
      </div>
    );
  },
};

// ============================================================================
// Loading State
// ============================================================================

export const Loading: Story = {
  args: {
    tableName: "Team Members",
    headers: basicHeaders,
    rows: [],
    isLoading: true,
    skeletonRows: 5,
  },
};

// ============================================================================
// Empty State
// ============================================================================

export const Empty: Story = {
  args: {
    tableName: "Contacts",
    headers: basicHeaders,
    rows: [],
    emptyState: {
      icon: <SearchIcon />,
      title: "No contacts",
      description:
        "No contacts have been added yet. Once you add contacts, they will be displayed here.",
      actions: [
        {
          label: "Export data",
          icon: <ExportIcon />,
          variant: "tertiary",
          onClick: () => alert("Export data clicked"),
        },
        {
          label: "Create contact",
          icon: <PlusIcon />,
          variant: "primary",
          onClick: () => alert("Create contact clicked"),
        },
      ],
    },
  },
};

// ============================================================================
// With Row Click Handler
// ============================================================================

export const WithRowClick: Story = {
  render: () => {
    const [selectedRow, setSelectedRow] = useState<GridRow | null>(null);

    return (
      <div>
        {selectedRow && (
          <div
            style={{
              padding: "16px",
              backgroundColor: "#ecfdf5",
              borderRadius: "8px",
              marginBottom: "16px",
            }}
          >
            <strong>Selected row:</strong> {JSON.stringify(selectedRow)}
          </div>
        )}
        <TableV2
          tableName="Team Members"
          headers={basicHeaders}
          rows={basicRows}
          onRowClick={(row) => setSelectedRow(row)}
        />
      </div>
    );
  },
};

// ============================================================================
// Infinite Scroll
// ============================================================================

const TOTAL_INFINITE_SCROLL_ITEMS = 100;
const INFINITE_SCROLL_PAGE_SIZE = 10;

const generateInfiniteScrollRow = (id: number): GridRow => ({
  id,
  name: `User ${id}`,
  email: `user${id}@example.com`,
  role: ["Engineer", "Designer", "Manager", "Lead"][id % 4],
  status: id % 4 === 0 ? "Inactive" : "Active",
});

export const InfiniteScroll: Story = {
  render: () => {
    const [items, setItems] = useState<GridRow[]>(() =>
      Array.from({ length: INFINITE_SCROLL_PAGE_SIZE }, (_, i) =>
        generateInfiniteScrollRow(i + 1),
      ),
    );
    const [isLoading, setIsLoading] = useState(false);

    const handleLoadMore = async () => {
      setIsLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const nextItems = Array.from(
        { length: INFINITE_SCROLL_PAGE_SIZE },
        (_, i) => generateInfiniteScrollRow(items.length + i + 1),
      );
      setItems([...items, ...nextItems]);
      setIsLoading(false);
    };

    return (
      <div>
        <p style={{ marginBottom: "12px", fontSize: "14px", color: "#666" }}>
          Loaded {items.length} of {TOTAL_INFINITE_SCROLL_ITEMS} — scroll to the
          bottom to load more.
        </p>
        <TableV2
          tableName="Team Members"
          headers={basicHeaders}
          rows={items}
          height="400px"
          hasMore={items.length < TOTAL_INFINITE_SCROLL_ITEMS}
          isFetchingNextPage={isLoading}
          onLoadMore={handleLoadMore}
        />
      </div>
    );
  },
};

// ============================================================================
// Complex Table (like the Figma screenshot)
// ============================================================================

const ComplexHeadersWrapper = () => {
  const [selectedRows, setSelectedRows] = useState<(string | number)[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 10;

  const complexRows: GridRow[] = Array.from({ length: 4 }, (_, i) => ({
    id: i + 1,
    checkbox: (
      <Checkbox
        ariaLabel={`Select row ${i + 1}`}
        checked={selectedRows.includes(i + 1)}
        onChange={(checked) => {
          if (checked) {
            setSelectedRows([...selectedRows, i + 1]);
          } else {
            setSelectedRows(selectedRows.filter((id) => id !== i + 1));
          }
        }}
      />
    ),
    name: (
      <ProfileCell
        avatar={storyAvatars[i % storyAvatars.length]}
        name="Samuel West"
        company="Acme"
      />
    ),
    tags: (
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
        <span
          style={{
            padding: "4px 12px",
            backgroundColor: "#fef3c7",
            borderRadius: "12px",
            fontSize: "12px",
          }}
        >
          Badge
        </span>
        <span
          style={{
            padding: "4px 12px",
            backgroundColor: "#fef3c7",
            borderRadius: "12px",
            fontSize: "12px",
          }}
        >
          Badge
        </span>
        <span
          style={{
            padding: "4px 12px",
            backgroundColor: "#fef3c7",
            borderRadius: "12px",
            fontSize: "12px",
          }}
        >
          Badge
        </span>
        <span
          style={{
            padding: "4px 12px",
            backgroundColor: "#f3f4f6",
            borderRadius: "12px",
            fontSize: "12px",
          }}
        >
          +4
        </span>
      </div>
    ),
    file: (
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span style={{ fontSize: "18px" }}>📄</span>
        <span style={{ fontSize: "13px" }}>Tech requirements.pdf</span>
      </div>
    ),
    status: <span style={{ fontSize: "13px" }}>Ready</span>,
  }));

  const headers: GridHeader[] = [
    {
      id: "checkbox",
      label: (
        <Checkbox
          ariaLabel="Select all rows"
          checked={selectedRows.length === complexRows.length}
          onChange={(checked) =>
            setSelectedRows(checked ? complexRows.map((r) => r.id) : [])
          }
        />
      ),
      width: "50px",
      align: "center",
    },
    { id: "name", label: "Name", width: "25%" },
    { id: "tags", label: "Tags", width: "25%" },
    { id: "file", label: "File", width: "25%" },
    { id: "status", label: "Status", width: "25%" },
  ];

  return (
    <div>
      <div style={{ marginBottom: "16px" }}>
        <p style={{ fontSize: "14px" }}>
          Selected: {selectedRows.length} rows | Page: {currentPage + 1} of{" "}
          {totalPages}
        </p>
      </div>
      <TableV2
        tableName="Advanced Table"
        headers={headers}
        rows={complexRows}
        height="500px"
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export const Complex: Story = {
  render: () => <ComplexHeadersWrapper />,
};

// ============================================================================
// Responsive with Different Widths
// ============================================================================

export const ResponsiveWidths: Story = {
  args: {
    tableName: "Team Members",
    headers: [
      { id: "name", label: "Name", width: "30%" },
      { id: "email", label: "Email", width: "40%" },
      { id: "role", label: "Role", width: "30%" },
    ],
    rows: basicRows.map((row) => ({
      ...row,
      email: `${String(row.name).toLowerCase().replace(" ", ".")}@example.com`,
    })),
  },
};

// ============================================================================
// Text Alignment
// ============================================================================

export const TextAlignment: Story = {
  args: {
    tableName: "Numbers Table",
    headers: [
      { id: "item", label: "Item", width: "50%", align: "left" },
      { id: "count", label: "Count", width: "25%", align: "center" },
      { id: "percent", label: "Percent", width: "25%", align: "right" },
    ],
    rows: [
      { id: 1, item: "Product A", count: 150, percent: "35%" },
      { id: 2, item: "Product B", count: 120, percent: "28%" },
      { id: 3, item: "Product C", count: 180, percent: "42%" },
    ],
  },
};

// ============================================================================
// With Pagination
// ============================================================================

const PaginationWrapper = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 5;
  const totalItems = 25;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  // Generate sample data
  const allRows: GridRow[] = Array.from({ length: totalItems }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    role: ["Engineer", "Designer", "Manager"][i % 3],
    status: i % 4 === 0 ? "Inactive" : "Active",
  }));

  const paginatedRows = allRows.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage,
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <div style={{ fontSize: "14px", color: "#666" }}>
        Showing {currentPage * itemsPerPage + 1}–
        {Math.min((currentPage + 1) * itemsPerPage, totalItems)} of {totalItems}
      </div>
      <TableV2
        tableName="Paginated Table"
        headers={basicHeaders}
        rows={paginatedRows}
        height="400px"
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export const WithPagination: Story = {
  render: () => <PaginationWrapper />,
};

// ============================================================================
// With Pagination & Results Per Page
// ============================================================================

const AdvancedPaginationWrapper = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const totalItems = 47;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const allRows: GridRow[] = Array.from({ length: totalItems }, (_, i) => ({
    id: i + 1,
    name: `User ${String(i + 1).padStart(2, "0")}`,
    email: `user${i + 1}@example.com`,
    role: ["Engineer", "Designer", "Manager", "Lead"][i % 4],
    status: i % 5 === 0 ? "Inactive" : "Active",
  }));

  const paginatedRows = allRows.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage,
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <div style={{ fontSize: "13px", color: "#666" }}>
        Showing {currentPage * itemsPerPage + 1}–
        {Math.min((currentPage + 1) * itemsPerPage, totalItems)} of {totalItems}
      </div>

      <TableV2
        tableName="Advanced Pagination Table"
        headers={basicHeaders}
        rows={paginatedRows}
        height="450px"
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        pageSizeSelector={{
          id: "advanced-pagination-page-size",
          value: itemsPerPage,
          options: [5, 10, 25, 50],
          // Resetting to the first page on a size change is the consumer's job.
          onChange: (size) => {
            setItemsPerPage(size);
            setCurrentPage(0);
          },
          label: "Results per page:",
        }}
        ariaLabel={{ pageSizeAriaLabel: "Results per page" }}
      />
    </div>
  );
};

export const WithAdvancedPagination: Story = {
  render: () => <AdvancedPaginationWrapper />,
};

// ============================================================================
// Results Per Page Without Pagination
// ============================================================================

const PageSizeOnlyWrapper = () => {
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const allRows: GridRow[] = Array.from({ length: 4 }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    role: ["Engineer", "Designer", "Manager", "Lead"][i % 4],
    status: "Active",
  }));

  return (
    <TableV2
      tableName="Page Size Only Table"
      headers={basicHeaders}
      rows={allRows.slice(0, itemsPerPage)}
      pageSizeSelector={{
        id: "page-size-only",
        value: itemsPerPage,
        options: [5, 10, 25, 50],
        onChange: setItemsPerPage,
        label: "Results per page:",
      }}
      ariaLabel={{ pageSizeAriaLabel: "Results per page" }}
    />
  );
};

export const WithPageSizeOnly: Story = {
  render: () => <PageSizeOnlyWrapper />,
};

// ============================================================================
// List Variant
// ============================================================================

export const List: Story = {
  args: {
    tableName: "Team Members",
    variant: "list",
    headers: basicHeaders,
    rows: basicRows,
  },
};

// ============================================================================
// List Variant — Documents (matches the Figma design)
// ============================================================================

const DocumentNameCell = ({ name }: { name: string }) => (
  <div className="flex items-center gap-3">
    <FileTextIcon className="text-secondary-icon size-6 shrink-0" />
    <span className="body2 font-semibold">{name}</span>
  </div>
);

const ExpiryCell = ({
  date,
  isExpiring,
}: {
  date: string;
  isExpiring?: boolean;
}) =>
  isExpiring ? (
    <div className="text-semantic-red-accent flex items-center gap-2">
      <span className="body2">{date}</span>
      <span className="flex size-4 items-center justify-center">
        <TimerIcon />
      </span>
    </div>
  ) : (
    <span className="body2">{date}</span>
  );

const StatusPill = ({ label }: { label: string }) => (
  <span className="bg-tertiary-background body2 text-secondary-text inline-flex items-center gap-2 rounded-full px-4 py-2">
    <span className="bg-semantic-success size-1.5 rounded-full" />
    {label}
  </span>
);

const documentHeaders: GridHeader[] = [
  { id: "name", label: "Name", width: "32%" },
  { id: "sender", label: "Sender", width: "13%" },
  { id: "receivedOn", label: "Received on", width: "15%" },
  { id: "expiresOn", label: "Expires on", width: "18%" },
  { id: "status", label: "Status", width: "22%" },
];

const DOCUMENT_COUNT = 24;

const documentRows: GridRow[] = Array.from(
  { length: DOCUMENT_COUNT },
  (_, index) => ({
    id: index + 1,
    ariaLabel: `Non-disclosure agreement ${index + 1}`,
    name: <DocumentNameCell name="Non-disclosure agreement" />,
    sender: (
      <img
        src={storyAvatars[index % storyAvatars.length]}
        alt=""
        className="size-8 rounded-full object-cover"
      />
    ),
    receivedOn: <span className="body2">21st Jan 2025</span>,
    expiresOn: <ExpiryCell date="21st Jan 2025" isExpiring={index % 6 < 2} />,
    status: <StatusPill label="Need to sign" />,
  }),
);

const RESULTS_PER_PAGE = 10;

const DocumentListWrapper = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(RESULTS_PER_PAGE);

  const totalPages = Math.ceil(documentRows.length / pageSize);
  const paginatedRows = documentRows.slice(
    currentPage * pageSize,
    (currentPage + 1) * pageSize,
  );

  return (
    <TableV2
      tableName="Documents"
      variant="list"
      headers={documentHeaders}
      rows={paginatedRows}
      totalPages={totalPages}
      currentPage={currentPage}
      onPageChange={setCurrentPage}
      pageSizeSelector={{
        id: "documents-page-size",
        value: pageSize,
        // 25 exceeds the 24 rows, so that option collapses the table to a single
        // page and hides pagination — the selector should stay put on the left.
        options: [5, 10, 25],
        // Resetting to the first page on a size change is the consumer's job.
        onChange: (size) => {
          setPageSize(size);
          setCurrentPage(0);
        },
        label: "Results per page:",
      }}
      ariaLabel={{
        paginationAriaLabel: "Documents pagination",
        previousPageLabel: "Previous page",
        nextPageLabel: "Next page",
        getPageAriaLabel: (page) => `Go to page ${page}`,
        pageSizeAriaLabel: "Results per page",
      }}
    />
  );
};

export const ListDocuments: Story = {
  render: () => <DocumentListWrapper />,
};

export const ListScrollable: Story = {
  args: {
    tableName: "Documents",
    variant: "list",
    headers: documentHeaders,
    rows: documentRows,
    height: "400px",
  },
};

// ============================================================================
// List Variant — Clickable Rows, Loading & Empty
// ============================================================================

export const ListWithRowClick: Story = {
  render: () => {
    const [selectedRow, setSelectedRow] = useState<GridRow | null>(null);

    return (
      <div>
        <p className="body2 mb-3">
          {selectedRow ? `Clicked row ${selectedRow.id}` : "Click a row"}
        </p>
        <TableV2
          tableName="Documents"
          variant="list"
          headers={documentHeaders}
          rows={documentRows.slice(0, 5)}
          onRowClick={(row) => setSelectedRow(row)}
        />
      </div>
    );
  },
};

export const ListLoading: Story = {
  args: {
    tableName: "Documents",
    variant: "list",
    headers: documentHeaders,
    rows: [],
    isLoading: true,
    skeletonRows: 5,
  },
};

export const ListEmpty: Story = {
  args: {
    tableName: "Documents",
    variant: "list",
    headers: documentHeaders,
    rows: [],
    emptyState: {
      icon: <SearchIcon />,
      title: "No documents",
      description:
        "No documents have been shared with you yet. Once they are, they will be displayed here.",
      actions: [
        {
          label: "Request document",
          icon: <PlusIcon />,
          variant: "primary",
          onClick: () => alert("Request document clicked"),
        },
      ],
    },
  },
};

// ============================================================================
// Row Highlight
// ============================================================================

const highlightedRows: GridRow[] = [
  basicRows[0],
  { ...basicRows[1], highlight: TableV2RowHighlight.AMBER },
  { ...basicRows[2], highlight: TableV2RowHighlight.RED },
];

export const RowHighlight: Story = {
  args: {
    tableName: "Team Members",
    headers: basicHeaders,
    rows: highlightedRows,
    onRowClick: (_row, id) => alert(`Row ${id} clicked`),
  },
};

export const ListRowHighlight: Story = {
  args: {
    tableName: "Team Members",
    variant: "list",
    headers: basicHeaders,
    rows: highlightedRows,
    onRowClick: (_row, id) => alert(`Row ${id} clicked`),
  },
};
