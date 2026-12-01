import React, { useState } from "react";
import Button from "../../../atoms/Button/Button";

import {
  DraggableTableColumn,
  DraggableTableData,
} from "../components/draggableDeleteTableTypes";
import DraggableDeleteTable from "../DraggableDeleteTable";

// Simple Custom Dropdown Component
interface SimpleDropdownProps {
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

// Using React.memo to make sure our component is properly recognized as a React element
const SimpleDropdown = React.memo(
  ({
    value,
    options,
    onChange,
    placeholder = "Select...",
    label,
  }: SimpleDropdownProps) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

    // Ensure proper cleanup of event listeners
    React.useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(e.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        // Use capture phase to ensure we get the event first
        document.addEventListener("click", handleClickOutside, true);
        return () =>
          document.removeEventListener("click", handleClickOutside, true);
      }
    }, [isOpen]);

    // Stop propagation on the whole dropdown container
    const handleContainerClick = (e: React.MouseEvent) => {
      e.stopPropagation();
    };

    // Toggle the dropdown
    const handleHeaderClick = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsOpen((prev) => !prev);
    };

    // Handle option selection
    const handleOptionClick = (option: string) => (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      console.log("🎯 SimpleDropdown onChange:", option);
      onChange(option);
      setIsOpen(false);
    };

    return (
      <div
        ref={dropdownRef}
        onClick={handleContainerClick}
        style={{ position: "relative", width: "100%" }}
      >
        {label && (
          <div
            style={{
              fontSize: "12px",
              fontWeight: "bold",
              marginBottom: "4px",
              color: "#666",
            }}
          >
            {label}: {value}
          </div>
        )}
        <div
          onClick={handleHeaderClick}
          style={{
            border: "2px solid #007acc",
            borderRadius: "4px",
            padding: "8px 12px",
            backgroundColor: isOpen ? "#e6f3ff" : "white",
            cursor: "pointer",
            userSelect: "none",
            minHeight: "20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ color: value ? "#333" : "#999" }}>
            {value || placeholder}
          </span>
          <span
            style={{ color: "#007acc", fontSize: "12px", fontWeight: "bold" }}
          >
            {isOpen ? "▲" : "▼"}
          </span>
        </div>

        {isOpen && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              backgroundColor: "white",
              border: "2px solid #007acc",
              borderTop: "none",
              borderRadius: "0 0 4px 4px",
              zIndex: 1000,
              maxHeight: "200px",
              overflowY: "auto",
              boxShadow: "0 4px 12px rgba(0,122,204,0.2)",
            }}
          >
            {options.map((option, index) => (
              <div
                key={index}
                onClick={handleOptionClick(option)}
                style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  backgroundColor: option === value ? "#007acc" : "transparent",
                  color: option === value ? "white" : "#333",
                  borderBottom:
                    index < options.length - 1 ? "1px solid #eee" : "none",
                }}
                onMouseEnter={(e) => {
                  if (option !== value) {
                    e.currentTarget.style.backgroundColor = "#f0f8ff";
                  }
                }}
                onMouseLeave={(e) => {
                  if (option !== value) {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }
                }}
              >
                {option}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  },
);

export const FixedCustomComponentsExample = () => {
  const [renderCounter, setRenderCounter] = useState(0);
  const [data, setData] = useState<DraggableTableData[]>([
    {
      id: "1",
      task: "Complete feature X",
      status: "To Do",
      priority: "High",
      action: "view",
      buttonLabel: "View Details",
      buttonAriaLabel: "View details for Complete feature X",
      statusAriaLabel: "Change status for",
      priorityAriaLabel: "Change priority for",
    },
    {
      id: "2",
      task: "Review pull request",
      status: "Pending",
      priority: "Medium",
      action: "edit",
      buttonLabel: "Edit",
      buttonAriaLabel: "Edit Review pull request",
      statusAriaLabel: "Change status for",
      priorityAriaLabel: "Change priority for",
    },
    {
      id: "3",
      task: "Fix bug Y",
      status: "Done",
      priority: "Low",
      action: "archive",
      buttonLabel: "Archive",
      buttonAriaLabel: "Archive Fix bug Y",
      statusAriaLabel: "Change status for",
      priorityAriaLabel: "Change priority for",
    },
  ]);

  // Test state for standalone dropdown demo
  const [testStatus, setTestStatus] = React.useState("Pending");
  const [testPriority, setTestPriority] = React.useState("Medium");

  const columns: DraggableTableColumn[] = [
    { key: "task", label: "Task", width: "30%" },
    { key: "status", label: "Status", width: "20%" },
    { key: "priority", label: "Priority", width: "20%" },
    { key: "action", label: "Action", width: "20%" },
  ];

  const handleCellChange = (rowId: string, columnKey: string, value: any) => {
    console.log("📊 handleCellChange called:", {
      rowId,
      columnKey,
      value,
      valueType: typeof value,
    });

    // Ensure we have a proper value to work with
    let processedValue = value;

    // Handle potentially complex objects by converting to string
    if (typeof value === "object" && value !== null) {
      console.warn("⚠️ Received object value in handleCellChange:", value);

      // If it has a 'value' property, use that
      if ("value" in value) {
        processedValue = value.value;
      } else {
        // Otherwise stringify it for debugging but use empty string
        console.error(
          "🔥 Cannot extract value from object:",
          JSON.stringify(value),
        );
        processedValue = "";
      }
    }

    console.log("✅ Using processed value:", processedValue);

    setData((currentData) => {
      const newData = currentData.map((item) => {
        if (item.id === rowId) {
          const updatedItem = { ...item, [columnKey]: processedValue };
          console.log("✏️ Updated item:", updatedItem);
          return updatedItem;
        }
        return item;
      });

      console.log("📊 New data array:", newData);
      // Force a re-render
      setRenderCounter((prev) => prev + 1);
      return newData;
    });
  };

  // Enhanced renderCell function with strict type handling
  const renderCell = (
    rowId: string,
    columnKey: string,
    value: any,
  ): React.ReactNode => {
    console.log("🔧 renderCell called:", {
      rowId,
      columnKey,
      value,
      valueType: typeof value,
    });

    // Check if we received the expected parameters
    if (typeof rowId !== "string" || typeof columnKey !== "string") {
      console.error("🚨 Unexpected renderCell parameters:", {
        rowId,
        columnKey,
        value,
      });
      return React.createElement(
        "span",
        { style: { color: "red" } },
        "ERROR: Invalid parameters",
      );
    }

    // Convert any possibly complex input to simple string value
    const safeValue =
      typeof value === "string" ? value : value ? String(value) : "";

    try {
      const item = data.find((item) => item.id === rowId);
      if (!item) {
        console.warn("⚠️ Item not found for rowId:", rowId);
        return React.createElement("span", {}, safeValue);
      }

      // Status dropdown
      if (columnKey === "status") {
        console.log("✅ Rendering status dropdown:", {
          rowId,
          safeValue,
          item,
        });

        const statusOptions = ["To Do", "Pending", "Done"];

        return React.createElement(SimpleDropdown, {
          value: safeValue,
          options: statusOptions,
          onChange: (newValue: string) => {
            console.log("🚀 Status onChange:", { rowId, columnKey, newValue });
            handleCellChange(rowId, columnKey, newValue);
          },
          placeholder: "Select status",
          label: "STATUS",
        });
      }

      // Priority dropdown
      if (columnKey === "priority") {
        const priorityOptions = ["Low", "Medium", "High"];

        return React.createElement(SimpleDropdown, {
          value: safeValue,
          options: priorityOptions,
          onChange: (newValue: string) => {
            console.log("🚀 Priority onChange:", {
              rowId,
              columnKey,
              newValue,
            });
            handleCellChange(rowId, columnKey, newValue);
          },
          placeholder: "Select priority",
          label: "PRIORITY",
        });
      }

      // Action button using the Button component with custom label from data
      if (columnKey === "action") {
        const buttonVariant =
          item.action === "archive" ? "secondary" : "primary";

        return React.createElement(
          Button,
          {
            variant: buttonVariant,
            size: "sm",
            "aria-label": item.buttonAriaLabel,
            onClick: (e: React.MouseEvent) => {
              e.stopPropagation();
              const actionMessages: Record<string, string> = {
                view: `Viewing details for task: ${item.task}`,
                edit: `Editing task: ${item.task}`,
                archive: `Archiving task: ${item.task}`,
              };
              alert(
                actionMessages[item.action as string] ||
                  `Performing ${item.action} on: ${item.task}`,
              );
            },
          },
          item.buttonLabel,
        );
      }

      // For other columns, return wrapped text
      return React.createElement(
        "span",
        { style: { fontSize: "14px" } },
        safeValue,
      );
    } catch (error) {
      console.error("🚨 Error in renderCell:", error, {
        rowId,
        columnKey,
        value,
      });
      return React.createElement(
        "span",
        { style: { color: "red" } },
        `Error: ${safeValue}`,
      );
    }
  };

  return (
    <div style={{ padding: "20px", minHeight: "400px" }}>
      <h2>DraggableDeleteTable with Custom Components (Fixed)</h2>
      <p>
        This example shows how to use custom dropdowns and buttons in table
        cells with proper state management
      </p>

      {/* Standalone Dropdown Test */}
      <div
        style={{
          border: "2px solid #333",
          padding: "16px",
          marginBottom: "20px",
          borderRadius: "8px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <h3 style={{ margin: "0 0 16px 0", color: "#333" }}>
          🧪 Standalone Dropdown Test
        </h3>
        <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
          <div style={{ minWidth: "200px" }}>
            <SimpleDropdown
              value={testStatus}
              options={["To Do", "Pending", "Done"]}
              onChange={(newValue) => {
                console.log("🧪 Test Status changed:", newValue);
                setTestStatus(newValue);
              }}
              placeholder="Select status"
              label="TEST STATUS"
            />
          </div>
          <div style={{ minWidth: "200px" }}>
            <SimpleDropdown
              value={testPriority}
              options={["Low", "Medium", "High"]}
              onChange={(newValue) => {
                console.log("🧪 Test Priority changed:", newValue);
                setTestPriority(newValue);
              }}
              placeholder="Select priority"
              label="TEST PRIORITY"
            />
          </div>
          <div
            style={{
              padding: "10px",
              backgroundColor: "white",
              borderRadius: "4px",
              border: "1px solid #ccc",
            }}
          >
            <strong>Current Values:</strong>
            <br />
            Status: <span style={{ color: "#007acc" }}>{testStatus}</span>
            <br />
            Priority: <span style={{ color: "#007acc" }}>{testPriority}</span>
          </div>
        </div>
      </div>

      <div style={{ fontSize: "12px", color: "red", marginBottom: "10px" }}>
        🔄 Render Counter: {renderCounter} | Data Length: {data.length}
      </div>

      <div style={{ marginBottom: "16px" }}>
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            const newId = (data.length + 1).toString();
            const newTask: DraggableTableData = {
              id: newId,
              task: `New Task ${newId}`,
              status: "Pending",
              priority: "Medium",
              action: "edit",
              buttonLabel: "Edit Task",
              buttonAriaLabel: `Edit task New Task ${newId}`,
              statusAriaLabel: "Change status for",
              priorityAriaLabel: "Change priority for",
            };
            setData([...data, newTask]);
          }}
          aria-label="Add new task to the table"
        >
          Add Task
        </Button>
      </div>

      <DraggableDeleteTable
        data={data}
        columns={columns}
        onCellChange={handleCellChange}
        onDelete={(id) => {
          setData(data.filter((item) => item.id !== id));
        }}
        onReorder={setData}
        renderCell={renderCell}
        headerTextAlign="left"
        dragAriaLabel="Drag to reorder rows"
        deleteAriaLabel="Delete row"
        keyboardInstructions="Use arrow keys to navigate, space to select, delete to remove"
        dragInstructions="Click and drag to reorder rows"
        reorderColumnLabel="Reorder column"
        actionsColumnLabel="Actions column"
        noDataContent="No data available"
      />

      <div
        style={{
          backgroundColor: "white",
          border: "2px solid #ddd",
          borderRadius: "8px",
          padding: "16px",
          marginTop: "20px",
        }}
      >
        <h3 style={{ margin: "0 0 12px 0", color: "#333" }}>📊 Current Data</h3>
        <pre
          style={{
            fontSize: "12px",
            color: "#666",
            margin: 0,
            overflowX: "auto",
          }}
        >
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </div>
  );
};
