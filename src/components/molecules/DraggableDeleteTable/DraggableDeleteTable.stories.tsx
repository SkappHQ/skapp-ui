import React, { useState } from "react";
import { Meta, StoryObj } from "@storybook/react";
import { DraggableTableData } from "./components/draggableDeleteTableTypes";
import { CustomComponentsExample } from "./examples/CustomComponentsExample";
import DraggableDeleteTable from "./DraggableDeleteTable";

const meta: Meta<typeof DraggableDeleteTable> = {
  title: "Components/Molecules/DraggableDeleteTable",
  component: DraggableDeleteTable,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
A fully accessible draggable table component with drag-and-drop row reordering capabilities.

## Features
- **Drag & Drop**: Reorder rows via mouse or keyboard
- **Accessibility**: Full keyboard navigation and screen reader support
- **Flexible Alignment**: Global header alignment + individual column text alignment
- **Customizable**: Configurable row height and styling
- **Internationalization**: Customizable accessibility labels
- **Custom Rendering**: Support for custom cell content via renderCell prop

## Column Configuration
Each column can have its own text alignment:
\`\`\`tsx
const columns = [
  { key: "name", label: "Product Name", textAlign: "left" },
  { key: "quantity", label: "Qty", textAlign: "center" },
  { key: "price", label: "Price", textAlign: "right" }
];
\`\`\`

## Accessibility
- All cells are focusable via Tab key
- Drag handles and delete buttons have customizable ARIA labels
- Supports keyboard navigation (Arrow keys, Delete, Backspace)
- Screen reader friendly with proper ARIA attributes
- Customizable column labels for internationalization support

## Required Props
All accessibility labels are mandatory for proper internationalization:
- \`dragAriaLabel\`: Label for drag handle buttons
- \`deleteAriaLabel\`: Label for delete buttons  
- \`keyboardInstructions\`: Instructions for keyboard navigation
- \`dragInstructions\`: Instructions for drag and drop
- \`reorderColumnLabel\`: Label for reorder column header
- \`actionsColumnLabel\`: Label for actions column header
        `,
      },
    },
  },
  argTypes: {
    data: {
      description: "Data to display in the table",
      control: false,
      table: { category: "Data" },
    },
    columns: {
      description: "Column definitions for the table",
      control: false,
      table: { category: "Data" },
    },
    showDeleteIcon: {
      description: "Whether to show the delete icon",
      control: "boolean",
      table: { category: "Appearance", defaultValue: { summary: "true" } },
    },
    className: {
      description: "CSS class name for the table container",
      control: "text",
      table: { category: "Styling" },
    },
    tableClassName: {
      description: "CSS class name for the table element",
      control: "text",
      table: { category: "Styling" },
    },
    roundBottomRow: {
      description: "Whether to round the bottom row corners",
      control: "boolean",
      table: { category: "Appearance", defaultValue: { summary: "true" } },
    },
    editHeight: {
      description: "Height for editable rows",
      control: "text",
      table: { category: "Layout", defaultValue: { summary: "24px" } },
    },
    headerTextAlign: {
      description: "Text alignment for table headers",
      control: { type: "select" },
      options: ["left", "center", "right"],
      table: { category: "Layout", defaultValue: { summary: "left" } },
    },
    dragAriaLabel: {
      description: "Accessibility label for drag handle button",
      control: "text",
      table: { category: "Accessibility" },
    },
    deleteAriaLabel: {
      description: "Accessibility label for delete button",
      control: "text",
      table: { category: "Accessibility" },
    },
    keyboardInstructions: {
      description: "Keyboard instructions for screen readers",
      control: "text",
      table: { category: "Accessibility" },
    },
    dragInstructions: {
      description: "Drag instructions for screen readers",
      control: "text",
      table: { category: "Accessibility" },
    },
    reorderColumnLabel: {
      description: "Label for the reorder column header (screen reader only)",
      control: "text",
      table: { category: "Accessibility" },
    },
    actionsColumnLabel: {
      description: "Label for the actions column header (screen reader only)",
      control: "text",
      table: { category: "Accessibility" },
    },
    noDataContent: {
      description: "Content to show when no data is available",
      control: "text",
      table: { category: "Content" },
    },
    onReorder: {
      description: "Called when rows are reordered",
      action: "reordered",
      control: false,
      table: { category: "Events" },
    },
    onCellChange: {
      description: "Called when a cell value changes",
      action: "cell changed",
      control: false,
      table: { category: "Events" },
    },
    onDelete: {
      description: "Called when a row is deleted",
      action: "deleted",
      control: false,
      table: { category: "Events" },
    },
    renderCell: {
      description: "Custom render function for cells",
      control: false,
      table: { category: "Advanced" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof DraggableDeleteTable>;

const initialData: DraggableTableData[] = [
  {
    id: "1",
    description: "Item 1",
    quantity: "2",
    price: "$10.00",
    total: "$20.00",
  },
  {
    id: "2",
    description: "Item 2",
    quantity: "1",
    price: "$15.00",
    total: "$15.00",
  },
  {
    id: "3",
    description: "Item 3",
    quantity: "3",
    price: "$7.50",
    total: "$22.50",
  },
  {
    id: "4",
    description: "Item 4",
    quantity: "5",
    price: "$5.00",
    total: "$25.00",
  },
  {
    id: "5",
    description: "Item 5",
    quantity: "2",
    price: "$12.50",
    total: "$25.00",
  },
];

const largeContentData: DraggableTableData[] = [
  {
    id: "1",
    description:
      "Professional Web Development Services - This is a very long description that demonstrates how the table handles large amounts of content in cells",
    category: "Technology Services",
    status: "Active",
    priority: "High",
    assignee: "John Smith",
    notes:
      "Complex project requiring advanced technical skills and modern frameworks",
  },
  {
    id: "2",
    description:
      "Mobile Application Development for iOS and Android platforms with cross-platform compatibility",
    category: "Mobile Development",
    status: "In Progress",
    priority: "Medium",
    assignee: "Sarah Johnson",
    notes: "React Native implementation with backend API integration",
  },
  {
    id: "3",
    description: "Database Migration and Optimization Services",
    category: "Data Management",
    status: "Pending Review",
    priority: "Critical",
    assignee: "Michael Brown",
    notes: "PostgreSQL to MongoDB migration with data integrity validation",
  },
  {
    id: "4",
    description: "UI/UX Design and User Experience Research",
    category: "Design Services",
    status: "Completed",
    priority: "Low",
    assignee: "Emily Davis",
    notes: "Comprehensive user testing and interface redesign project",
  },
  {
    id: "5",
    description: "Cloud Infrastructure Setup and DevOps Implementation",
    category: "Infrastructure",
    status: "Planning",
    priority: "High",
    assignee: "David Wilson",
    notes: "AWS deployment with automated CI/CD pipeline and monitoring",
  },
];

const columns = [
  {
    key: "description",
    label: "Description",
    editable: true,
    textAlign: "left" as const,
  },
  {
    key: "quantity",
    label: "Quantity",
    editable: true,
    width: "100px",
    textAlign: "center" as const,
  },
  {
    key: "price",
    label: "Price",
    editable: true,
    width: "100px",
    textAlign: "right" as const,
  },
  { key: "total", label: "Total", width: "100px", textAlign: "right" as const },
];

const largeContentColumns = [
  {
    key: "description",
    label: "Project Description",
    editable: true,
    width: "300px",
    textAlign: "left" as const,
  },
  {
    key: "category",
    label: "Category",
    editable: true,
    width: "150px",
    textAlign: "center" as const,
  },
  {
    key: "status",
    label: "Status",
    editable: true,
    width: "120px",
    textAlign: "center" as const,
  },
  {
    key: "priority",
    label: "Priority",
    editable: true,
    width: "100px",
    textAlign: "center" as const,
  },
  {
    key: "assignee",
    label: "Assignee",
    editable: true,
    width: "150px",
    textAlign: "left" as const,
  },
  {
    key: "notes",
    label: "Notes",
    editable: true,
    width: "250px",
    textAlign: "left" as const,
  },
];

// Use a wrapper component for stories that need state
const DraggableDeleteTableWithState = ({
  showDeleteIcon = true,
  editHeight = "24px",
  headerTextAlign = "left" as "left" | "center" | "right",
}) => {
  const [data, setData] = useState<DraggableTableData[]>(initialData);

  const handleReorder = (newItems: DraggableTableData[]) => {
    setData(newItems);
    console.log("Items reordered:", newItems);
  };

  const handleDelete = (rowId: string) => {
    const itemToDelete = data.find((item) => item.id === rowId);
    alert(
      `Delete button clicked for: ${itemToDelete?.description || "Unknown item"}`,
    );
    console.log("Delete button clicked for row:", rowId);
  };

  const handleCellChange = (rowId: string, columnKey: string, value: any) => {
    console.log(
      `Cell changed - Row: ${rowId}, Column: ${columnKey}, Value: ${value}`,
    );
    // In a real app, you would update the data here
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "800px" }}>
      <h2 className="pb-6 text-center font-bold">Draggable Table</h2>
      <DraggableDeleteTable
        data={data}
        columns={columns}
        onReorder={handleReorder}
        onCellChange={handleCellChange}
        onDelete={handleDelete}
        showDeleteIcon={showDeleteIcon}
        tableClassName="line-items-table"
        editHeight={editHeight}
        headerTextAlign={headerTextAlign}
        dragAriaLabel="Drag to reorder row"
        deleteAriaLabel="Delete row"
        keyboardInstructions="Use arrow keys to navigate rows, space to select a row, and delete key to remove a selected row."
        dragInstructions="Drag handle is available to reorder rows."
        reorderColumnLabel="Reorder"
        actionsColumnLabel="Actions"
      />
    </div>
  );
};

// Component for large content demonstration
const LargeContentTableWithState = () => {
  const [data, setData] = useState<DraggableTableData[]>(largeContentData);

  const handleReorder = (newItems: DraggableTableData[]) => {
    setData(newItems);
    alert(`Items reordered: ${JSON.stringify(newItems)}`);
  };

  const handleCellChange = (rowId: string, columnKey: string, value: any) => {
    alert(
      `Cell changed - Row: ${rowId}, Column: ${columnKey}, Value: ${value}`,
    );
  };

  const handleDelete = (rowId: string) => {
    const projectToDelete = data.find((item) => item.id === rowId);
    alert(
      `Delete pressed for: ${projectToDelete?.description || "Unknown project"}`,
    );
    setData(data.filter((item) => item.id !== rowId));
  };

  return (
    <div
      style={{
        padding: "2rem",
        maxWidth: "1200px",
        maxHeight: "600px",
        overflow: "auto",
      }}
    >
      <h2 className="pb-6 text-center font-bold">Table with Large Content</h2>
      <DraggableDeleteTable
        data={data}
        columns={largeContentColumns}
        onReorder={handleReorder}
        onCellChange={handleCellChange}
        onDelete={handleDelete}
        showDeleteIcon={true}
        tableClassName="line-items-table"
        editHeight="40px"
        headerTextAlign="left"
        dragAriaLabel="Drag to reorder project"
        deleteAriaLabel="Delete project"
        keyboardInstructions="Use arrow keys to navigate projects, space to select a project, and delete key to remove a selected project."
        dragInstructions="Drag handle is available to reorder projects."
        reorderColumnLabel="Reorder"
        actionsColumnLabel="Actions"
        noDataContent={
          <div style={{ color: "#666", fontSize: "16px" }}>
            <p>No projects available</p>
            <p style={{ fontSize: "14px", marginTop: "8px", opacity: 0.8 }}>
              All projects have been deleted. Add new projects to see them here.
            </p>
          </div>
        }
      />
    </div>
  );
};

// Interactive Playground story with controls
export const Playground: Story = {
  args: {
    data: initialData,
    columns: [
      { key: "description", label: "Description", textAlign: "left" },
      { key: "quantity", label: "Quantity", textAlign: "center" },
      { key: "price", label: "Price", textAlign: "right" },
      { key: "total", label: "Total", textAlign: "right" },
    ],
    showDeleteIcon: true,
    editHeight: "24px",
    headerTextAlign: "left",
    dragAriaLabel: "Drag to reorder",
    deleteAriaLabel: "Delete item",
    keyboardInstructions:
      "Use Tab to navigate, Space to grab/release items for reordering",
    dragInstructions:
      "Press Space to grab, use arrow keys to move, Space again to drop",
    reorderColumnLabel: "Reorder",
    actionsColumnLabel: "Actions",
    noDataContent: "No data available",
  },
  render: (args) => {
    const [data, setData] = useState(args.data);

    const handleReorder = (newData: DraggableTableData[]) => {
      setData(newData);
    };

    const handleDelete = (rowId: string) => {
      const itemToDelete = data.find((item) => item.id === rowId);
      alert(
        `Delete button clicked for: ${itemToDelete?.description || "Unknown item"}`,
      );
    };

    const handleCellChange = (rowId: string, columnKey: string, value: any) => {
      console.log(
        `Cell changed - Row: ${rowId}, Column: ${columnKey}, Value: ${value}`,
      );
    };

    return (
      <div style={{ padding: "2rem", maxWidth: "800px" }}>
        <DraggableDeleteTable
          {...args}
          data={data}
          onReorder={handleReorder}
          onDelete={handleDelete}
          onCellChange={handleCellChange}
        />
      </div>
    );
  },
};

export const Default: Story = {
  args: {
    data: initialData,
    columns: [
      { key: "description", label: "Description", textAlign: "left" },
      { key: "quantity", label: "Quantity", textAlign: "center" },
      { key: "price", label: "Price", textAlign: "right" },
      { key: "total", label: "Total", textAlign: "right" },
    ],
    showDeleteIcon: false,
    editHeight: "24px",
    headerTextAlign: "left",
    dragAriaLabel: "Drag to reorder row",
    deleteAriaLabel: "Delete row",
    keyboardInstructions:
      "Use arrow keys to navigate rows, space to select a row, and delete key to remove a selected row.",
    dragInstructions: "Drag handle is available to reorder rows.",
    reorderColumnLabel: "Reorder",
    actionsColumnLabel: "Actions",
  },
  render: (args) => {
    const [data, setData] = useState(args.data);

    const handleReorder = (newData: DraggableTableData[]) => {
      setData(newData);
      console.log("Items reordered:", newData);
    };

    const handleDelete = (rowId: string) => {
      const itemToDelete = data.find((item) => item.id === rowId);
      alert(
        `Delete button clicked for: ${itemToDelete?.description || "Unknown item"}`,
      );
    };

    const handleCellChange = (rowId: string, columnKey: string, value: any) => {
      console.log(
        `Cell changed - Row: ${rowId}, Column: ${columnKey}, Value: ${value}`,
      );
    };

    return (
      <div style={{ padding: "2rem", maxWidth: "800px" }}>
        <h2 className="pb-6 text-center font-bold">Draggable Table</h2>
        <DraggableDeleteTable
          {...args}
          data={data}
          onReorder={handleReorder}
          onDelete={handleDelete}
          onCellChange={handleCellChange}
        />
      </div>
    );
  },
};

export const CenterAlignedHeaders: Story = {
  args: {
    data: initialData,
    columns: [
      { key: "description", label: "Description", textAlign: "left" },
      { key: "quantity", label: "Quantity", textAlign: "center" },
      { key: "price", label: "Price", textAlign: "right" },
      { key: "total", label: "Total", textAlign: "right" },
    ],
    showDeleteIcon: true,
    editHeight: "24px",
    headerTextAlign: "center",
    dragAriaLabel: "Drag to reorder row",
    deleteAriaLabel: "Delete row",
    keyboardInstructions:
      "Use arrow keys to navigate rows, space to select a row, and delete key to remove a selected row.",
    dragInstructions: "Drag handle is available to reorder rows.",
    reorderColumnLabel: "Reorder",
    actionsColumnLabel: "Actions",
  },
  render: (args) => {
    const [data, setData] = useState(args.data);

    const handleReorder = (newData: DraggableTableData[]) => {
      setData(newData);
      console.log("Items reordered:", newData);
    };

    const handleDelete = (rowId: string) => {
      const itemToDelete = data.find((item) => item.id === rowId);
      alert(
        `Delete button clicked for: ${itemToDelete?.description || "Unknown item"}`,
      );
    };

    const handleCellChange = (rowId: string, columnKey: string, value: any) => {
      console.log(
        `Cell changed - Row: ${rowId}, Column: ${columnKey}, Value: ${value}`,
      );
    };

    return (
      <div style={{ padding: "2rem", maxWidth: "800px" }}>
        <h2 className="pb-6 text-center font-bold">Draggable Table</h2>
        <DraggableDeleteTable
          {...args}
          data={data}
          onReorder={handleReorder}
          onDelete={handleDelete}
          onCellChange={handleCellChange}
        />
      </div>
    );
  },
};

export const RightAlignedHeaders: Story = {
  args: {
    data: initialData,
    columns: [
      { key: "description", label: "Description", textAlign: "left" },
      { key: "quantity", label: "Quantity", textAlign: "center" },
      { key: "price", label: "Price", textAlign: "right" },
      { key: "total", label: "Total", textAlign: "right" },
    ],
    showDeleteIcon: false,
    editHeight: "24px",
    headerTextAlign: "right",
    dragAriaLabel: "Drag to reorder row",
    deleteAriaLabel: "Delete row",
    keyboardInstructions:
      "Use arrow keys to navigate rows, space to select a row, and delete key to remove a selected row.",
    dragInstructions: "Drag handle is available to reorder rows.",
    reorderColumnLabel: "Reorder",
    actionsColumnLabel: "Actions",
  },
  render: (args) => {
    const [data, setData] = useState(args.data);

    const handleReorder = (newData: DraggableTableData[]) => {
      setData(newData);
      console.log("Items reordered:", newData);
    };

    const handleDelete = (rowId: string) => {
      const itemToDelete = data.find((item) => item.id === rowId);
      alert(
        `Delete button clicked for: ${itemToDelete?.description || "Unknown item"}`,
      );
    };

    const handleCellChange = (rowId: string, columnKey: string, value: any) => {
      console.log(
        `Cell changed - Row: ${rowId}, Column: ${columnKey}, Value: ${value}`,
      );
    };

    return (
      <div style={{ padding: "2rem", maxWidth: "800px" }}>
        <h2 className="pb-6 text-center font-bold">Draggable Table</h2>
        <DraggableDeleteTable
          {...args}
          data={data}
          onReorder={handleReorder}
          onDelete={handleDelete}
          onCellChange={handleCellChange}
        />
      </div>
    );
  },
};

export const LargeRowHeight: Story = {
  args: {
    data: initialData,
    columns: [
      { key: "description", label: "Description", textAlign: "left" },
      { key: "quantity", label: "Quantity", textAlign: "center" },
      { key: "price", label: "Price", textAlign: "right" },
      { key: "total", label: "Total", textAlign: "right" },
    ],
    showDeleteIcon: false,
    editHeight: "60px",
    headerTextAlign: "left",
    dragAriaLabel: "Drag to reorder row",
    deleteAriaLabel: "Delete row",
    keyboardInstructions:
      "Use arrow keys to navigate rows, space to select a row, and delete key to remove a selected row.",
    dragInstructions: "Drag handle is available to reorder rows.",
    reorderColumnLabel: "Reorder",
    actionsColumnLabel: "Actions",
  },
  render: (args) => {
    const [data, setData] = useState(args.data);

    const handleReorder = (newData: DraggableTableData[]) => {
      setData(newData);
      console.log("Items reordered:", newData);
    };

    const handleDelete = (rowId: string) => {
      const itemToDelete = data.find((item) => item.id === rowId);
      alert(
        `Delete button clicked for: ${itemToDelete?.description || "Unknown item"}`,
      );
    };

    const handleCellChange = (rowId: string, columnKey: string, value: any) => {
      console.log(
        `Cell changed - Row: ${rowId}, Column: ${columnKey}, Value: ${value}`,
      );
    };

    return (
      <div style={{ padding: "2rem", maxWidth: "800px" }}>
        <h2 className="pb-6 text-center font-bold">Draggable Table</h2>
        <DraggableDeleteTable
          {...args}
          data={data}
          onReorder={handleReorder}
          onDelete={handleDelete}
          onCellChange={handleCellChange}
        />
      </div>
    );
  },
};

export const LargeContentWithScroll: Story = {
  args: {
    data: initialData,
    columns: [
      { key: "description", label: "Description", textAlign: "left" },
      { key: "quantity", label: "Quantity", textAlign: "center" },
      { key: "price", label: "Price", textAlign: "right" },
      { key: "total", label: "Total", textAlign: "right" },
    ],
    showDeleteIcon: true,
    editHeight: "40px",
    headerTextAlign: "left",
    dragAriaLabel: "Drag to reorder row",
    deleteAriaLabel: "Delete row",
    keyboardInstructions:
      "Use arrow keys to navigate rows, space to select a row, and delete key to remove a selected row.",
    dragInstructions: "Drag handle is available to reorder rows.",
    reorderColumnLabel: "Reorder",
    actionsColumnLabel: "Actions",
  },
  render: (args) => {
    const [data, setData] = useState(args.data);

    const handleReorder = (newData: DraggableTableData[]) => {
      setData(newData);
      console.log("Items reordered:", newData);
    };

    const handleDelete = (rowId: string) => {
      const itemToDelete = data.find((item) => item.id === rowId);
      alert(
        `Delete button clicked for: ${itemToDelete?.description || "Unknown item"}`,
      );
    };

    const handleCellChange = (rowId: string, columnKey: string, value: any) => {
      console.log(
        `Cell changed - Row: ${rowId}, Column: ${columnKey}, Value: ${value}`,
      );
    };

    return (
      <div style={{ maxHeight: "300px", overflow: "auto" }}>
        <div style={{ padding: "2rem", maxWidth: "800px" }}>
          <h2 className="pb-6 text-center font-bold">Draggable Table</h2>
          <DraggableDeleteTable
            {...args}
            data={data}
            onReorder={handleReorder}
            onDelete={handleDelete}
            onCellChange={handleCellChange}
          />
        </div>
      </div>
    );
  },
};

const MixedAlignmentTableWithState = () => {
  const [data, setData] = useState<DraggableTableData[]>(initialData);

  const handleReorder = (newItems: DraggableTableData[]) => {
    setData(newItems);
    console.log("Items reordered:", newItems);
  };

  const handleDelete = (rowId: string) => {
    const itemToDelete = data.find((item) => item.id === rowId);
    alert(
      `Delete button clicked for: ${itemToDelete?.description || "Unknown item"}`,
    );
    console.log("Delete button clicked for row:", rowId);
  };

  const handleCellChange = (rowId: string, columnKey: string, value: any) => {
    console.log(
      `Cell changed - Row: ${rowId}, Column: ${columnKey}, Value: ${value}`,
    );
  };

  // Mixed alignment columns to clearly show different alignments
  const mixedAlignmentColumns = [
    {
      key: "description",
      label: "Description",
      editable: true,
      textAlign: "left" as const,
    },
    {
      key: "quantity",
      label: "Quantity",
      editable: true,
      width: "100px",
      textAlign: "center" as const,
    },
    {
      key: "price",
      label: "Unit Price",
      editable: true,
      width: "120px",
      textAlign: "right" as const,
    },
    {
      key: "total",
      label: "Total Amount",
      width: "140px",
      textAlign: "right" as const,
    },
  ];

  return (
    <div style={{ padding: "2rem", maxWidth: "800px" }}>
      <h2 className="pb-6 text-center font-bold">
        Mixed Column Alignment Demo
      </h2>
      <p className="pb-4 text-sm text-gray-600">
        • Description: Left aligned • Quantity: Center aligned • Price & Total:
        Right aligned
      </p>
      <DraggableDeleteTable
        data={data}
        columns={mixedAlignmentColumns}
        onReorder={handleReorder}
        onCellChange={handleCellChange}
        onDelete={handleDelete}
        showDeleteIcon={true}
        tableClassName="line-items-table"
        editHeight="24px"
        headerTextAlign="left"
        dragAriaLabel="Drag to reorder item"
        deleteAriaLabel="Delete item"
        keyboardInstructions="Use arrow keys to navigate items, space to select an item, and delete key to remove a selected item."
        dragInstructions="Drag handle is available to reorder items."
        reorderColumnLabel="Reorder"
        actionsColumnLabel="Actions"
      />
    </div>
  );
};

export const MixedColumnAlignment: Story = {
  args: {
    data: initialData,
    columns: [
      {
        key: "description",
        label: "Description",
        editable: true,
        textAlign: "left" as const,
      },
      {
        key: "quantity",
        label: "Quantity",
        editable: true,
        textAlign: "center" as const,
      },
      {
        key: "price",
        label: "Unit Price",
        editable: true,
        textAlign: "right" as const,
      },
      {
        key: "total",
        label: "Total Amount",
        editable: false,
        textAlign: "right" as const,
      },
    ],
    showDeleteIcon: true,
    tableClassName: "line-items-table",
    editHeight: "24px",
    headerTextAlign: "left",
    dragAriaLabel: "Drag to reorder item",
    deleteAriaLabel: "Delete item",
    keyboardInstructions:
      "Use arrow keys to navigate items, space to select an item, and delete key to remove a selected item.",
    dragInstructions: "Drag handle is available to reorder items.",
    reorderColumnLabel: "Reorder",
    actionsColumnLabel: "Actions",
  },
  render: (args) => {
    const [data, setData] = useState(args.data);

    const handleReorder = (newData: DraggableTableData[]) => {
      setData(newData);
      console.log("Items reordered:", newData);
    };

    const handleDelete = (rowId: string) => {
      const itemToDelete = data.find((item) => item.id === rowId);
      alert(
        `Delete button clicked for: ${itemToDelete?.description || "Unknown item"}`,
      );
    };

    const handleCellChange = (rowId: string, columnKey: string, value: any) => {
      console.log(
        `Cell changed - Row: ${rowId}, Column: ${columnKey}, Value: ${value}`,
      );
    };

    return (
      <div style={{ padding: "2rem", maxWidth: "800px" }}>
        <h2 className="pb-6 text-center font-bold">
          Mixed Column Alignment Table
        </h2>
        <DraggableDeleteTable
          {...args}
          data={data}
          onReorder={handleReorder}
          onDelete={handleDelete}
          onCellChange={handleCellChange}
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates different text alignment per column: Description (left), Quantity (center), Unit Price & Total Amount (right). Each column can have its own textAlign property that overrides the global headerTextAlign setting.",
      },
    },
  },
};

export const WithCustomComponents: Story = {
  render: () => <CustomComponentsExample />,
};
export const WithInputFields: Story = {
  render: () => {
    const [data, setData] = useState<DraggableTableData[]>([
      {
        id: "1",
        name: "Product 1",
        description: "Edit me with spaces!",
        quantity: "10",
        notes: "Type here with spaces",
      },
      {
        id: "2",
        name: "Product 2",
        description: "Another editable field",
        quantity: "5",
        notes: "More text with spaces",
      },
      {
        id: "3",
        name: "Product 3",
        description: "Test spacebar functionality",
        quantity: "3",
        notes: "Space bar should work here",
      },
    ]);

    const columns = [
      {
        key: "name",
        label: "Product Name",
        editable: true,
        textAlign: "left" as const,
      },
      {
        key: "description",
        label: "Description",
        editable: true,
        textAlign: "left" as const,
      },
      {
        key: "quantity",
        label: "Qty",
        editable: true,
        textAlign: "center" as const,
      },
      {
        key: "notes",
        label: "Notes",
        editable: true,
        textAlign: "left" as const,
      },
    ];

    const handleReorder = (newData: DraggableTableData[]) => {
      setData(newData);
      console.log("Items reordered:", newData);
    };

    const handleDelete = (rowId: string) => {
      const itemToDelete = data.find((item) => item.id === rowId);
      alert(`Delete clicked for: ${itemToDelete?.name || "Unknown item"}`);
      setData(data.filter((item) => item.id !== rowId));
    };

    const handleCellChange = (rowId: string, columnKey: string, value: any) => {
      console.log(
        `Cell changed - Row: ${rowId}, Column: ${columnKey}, Value:`,
        value,
      );
      // Update the data to reflect changes
      setData((prevData) =>
        prevData.map((item) =>
          item.id === rowId
            ? { ...item, [columnKey]: value.value || value }
            : item,
        ),
      );
    };

    // Custom render function that creates input fields
    const renderCell = (rowId: string, columnKey: string, value: any) => {
      const column = columns.find((col) => col.key === columnKey);

      if (column?.editable) {
        return (
          <input
            type="text"
            defaultValue={String(value || "")}
            placeholder={`Type here with spaces - ${columnKey}`}
            style={{
              width: "100%",
              border: "1px solid #e2e8f0",
              borderRadius: "4px",
              padding: "8px 12px",
              fontSize: "14px",
              fontFamily: "inherit",
              backgroundColor: "white",
            }}
            onBlur={(e) => {
              handleCellChange(rowId, columnKey, e.target.value);
            }}
            onKeyDown={(e) => {
              // e.stopPropagation();
            }}
          />
        );
      }

      return String(value || "");
    };

    return (
      <div style={{ padding: "2rem", maxWidth: "1000px" }}>
        <h2 className="pb-6 text-center font-bold">
          Input Fields Test - Type with Spaces!
        </h2>
        <p style={{ marginBottom: "1rem", color: "#666", textAlign: "center" }}>
          Click on any cell to edit. Test typing with spaces, arrows, delete,
          etc.
        </p>
        <DraggableDeleteTable
          data={data}
          columns={columns}
          onReorder={handleReorder}
          onDelete={handleDelete}
          onCellChange={handleCellChange}
          renderCell={renderCell}
          showDeleteIcon={true}
          editHeight="40px"
          headerTextAlign="left"
          dragAriaLabel="Drag to reorder row"
          deleteAriaLabel="Delete row"
          keyboardInstructions="Use arrow keys to navigate rows, space to select a row, and delete key to remove a selected row."
          dragInstructions="Drag handle is available to reorder rows."
          reorderColumnLabel="Reorder"
          actionsColumnLabel="Actions"
        />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Test story for input fields within table cells.",
      },
    },
  },
};
