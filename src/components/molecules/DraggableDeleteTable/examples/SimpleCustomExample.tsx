import React, { useState } from "react";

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
              fontSize: "10px",
              fontWeight: "bold",
              marginBottom: "2px",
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
            padding: "6px 10px",
            backgroundColor: isOpen ? "#e6f3ff" : "white",
            cursor: "pointer",
            userSelect: "none",
            minHeight: "16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "12px",
          }}
        >
          <span style={{ color: value ? "#333" : "#999" }}>
            {value || placeholder}
          </span>
          <span
            style={{ color: "#007acc", fontSize: "10px", fontWeight: "bold" }}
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
              maxHeight: "150px",
              overflowY: "auto",
              boxShadow: "0 4px 12px rgba(0,122,204,0.2)",
            }}
          >
            {options.map((option, index) => (
              <div
                key={index}
                onClick={handleOptionClick(option)}
                style={{
                  padding: "6px 10px",
                  cursor: "pointer",
                  backgroundColor: option === value ? "#007acc" : "transparent",
                  color: option === value ? "white" : "#333",
                  borderBottom:
                    index < options.length - 1 ? "1px solid #eee" : "none",
                  fontSize: "12px",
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

export const SimpleCustomExample = () => {
  const [data, setData] = useState<DraggableTableData[]>([
    {
      id: "1",
      task: "Complete feature X",
      status: "To Do",
      priority: "High",
    },
    {
      id: "2",
      task: "Review pull request",
      status: "Pending",
      priority: "Medium",
    },
    {
      id: "3",
      task: "Fix bug Y",
      status: "Done",
      priority: "Low",
    },
  ]);

  const columns: DraggableTableColumn[] = [
    { key: "task", label: "Task", width: "40%" },
    { key: "status", label: "Status", width: "30%" },
    { key: "priority", label: "Priority", width: "30%" },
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

    // Convert any possibly complex input to simple string value
    const safeValue =
      typeof value === "string" ? value : value ? String(value) : "";

    try {
      // Status dropdown
      if (columnKey === "status") {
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

      // For other columns, return simple text in a span
      return React.createElement(
        "span",
        { style: { fontSize: "14px" } },
        safeValue,
      );
    } catch (error) {
      console.error("Error in renderCell:", error);
      // Fallback to plain text in case of any errors
      return React.createElement(
        "span",
        { style: { color: "red" } },
        `Error: ${safeValue}`,
      );
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <div
        style={{
          backgroundColor: "#f0f8ff",
          padding: "16px",
          borderRadius: "8px",
          marginBottom: "24px",
          border: "2px solid #007acc",
        }}
      >
        <h1 style={{ margin: "0 0 8px 0", color: "#007acc" }}>
          ✅ Simple Dropdown Table
        </h1>
        <p style={{ margin: "0", color: "#666" }}>
          Click on Status or Priority cells to see the custom dropdowns
        </p>
      </div>

      <DraggableDeleteTable
        data={data}
        columns={columns}
        onCellChange={handleCellChange}
        renderCell={renderCell}
        showDeleteIcon={false}
        onReorder={() => {}}
        onDelete={() => {}}
        headerTextAlign="left"
        dragAriaLabel="Drag to reorder"
        deleteAriaLabel="Delete row"
        keyboardInstructions="Use arrow keys to navigate"
        dragInstructions="Drag rows to reorder"
        reorderColumnLabel="Reorder"
        actionsColumnLabel="Actions"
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
        <pre style={{ fontSize: "12px", color: "#666", margin: 0 }}>
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default SimpleCustomExample;
