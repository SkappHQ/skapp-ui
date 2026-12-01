import React, { useState } from "react";
import Button from "../../../atoms/Button/Button";
import { Dropdown } from "../../Dropdown";

import {
  DraggableTableColumn,
  DraggableTableData,
} from "../components/draggableDeleteTableTypes";
import DraggableDeleteTable from "../DraggableDeleteTable";

export const CustomComponentsExample = () => {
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
      task: "Fix bug Y",
      status: "Pending",
      priority: "Medium",
      action: "edit",
      buttonLabel: "Edit Task",
      buttonAriaLabel: "Edit task Fix bug Y",
      statusAriaLabel: "Update status for",
      priorityAriaLabel: "Modify priority for",
    },
    {
      id: "3",
      task: "Review pull request Z",
      status: "Done",
      priority: "Low",
      action: "archive",
      buttonLabel: "Archive",
      buttonAriaLabel: "Archive task Review pull request Z",
      statusAriaLabel: "Set status for",
      priorityAriaLabel: "Set priority for",
    },
  ]);

  const columns: DraggableTableColumn[] = [
    {
      key: "task",
      label: "Task",
      editable: false,
      textAlign: "left",
    },
    {
      key: "status",
      label: "Status",
      editable: true,
      textAlign: "center",
      width: "180px",
    },
    {
      key: "priority",
      label: "Priority",
      editable: true,
      textAlign: "center",
      width: "140px",
    },
    {
      key: "action",
      label: "Action",
      editable: false,
      textAlign: "center",
      width: "140px",
    },
  ];

  const handleReorder = (items: DraggableTableData[]) => {
    setData(items);
  };

  const handleDelete = (rowId: string) => {
    setData(data.filter((item) => item.id !== rowId));
  };

  const handleCellChange = (rowId: string, columnKey: string, value: any) => {
    console.log(
      `🔄 handleCellChange called: Row ${rowId}, Column ${columnKey}, Value:`,
      value,
    );

    // Use functional state update to ensure we have the latest state
    setData((currentData) => {
      console.log("🔄 Current data in setState:", currentData);

      const oldItem = currentData.find((item) => item.id === rowId);
      console.log("📋 Before update:", oldItem);

      const newData = currentData.map((item) => {
        if (item.id === rowId) {
          const updatedItem = {
            ...item,
            [columnKey]: value,
          };
          console.log("✏️ Updated item:", updatedItem);
          return updatedItem;
        }
        return item;
      });

      console.log("📊 New data array:", newData);
      console.log(
        "🎯 Updated item in array:",
        newData.find((item) => item.id === rowId),
      );

      // Force a re-render
      setRenderCounter((prev) => prev + 1);

      return newData;
    });
  };

  const handleAddTask = () => {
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
  };

  // Simplified renderCell function
  const renderCell = (
    rowId: string,
    columnKey: string,
    value: any,
  ): React.ReactNode => {
    console.log("� RENDERCELL CALLED:", { rowId, columnKey, value });

    const item = data.find((item) => item.id === rowId);
    if (!item) {
      console.warn("⚠️ Item not found for rowId:", rowId);
      return String(value || "");
    }

    // Status dropdown
    if (columnKey === "status") {
      console.log("✅ Rendering status dropdown:", { rowId, value, item });

      const statusOptions = [
        { id: "1", label: "To Do", value: "To Do" },
        { id: "2", label: "Pending", value: "Pending" },
        { id: "3", label: "Done", value: "Done" },
      ];

      // Wrap in a div with onClick stopPropagation to prevent table click events from interfering
      return (
        <div onClick={(e) => e.stopPropagation()} style={{ width: "100%" }}>
          <Dropdown
            value={String(value || "")}
            options={statusOptions}
            onChange={(
              newValue: string,
              option: {
                id: string;
                label: string | React.ReactNode;
                value: string;
              },
            ) => {
              console.log("🚀 Status onChange:", {
                rowId,
                columnKey,
                newValue,
                option,
              });
              handleCellChange(rowId, columnKey, newValue);
            }}
            placeholder="Select status"
            label="STATUS"
            width="100%"
          />
        </div>
      );
    }

    // Priority dropdown
    if (columnKey === "priority") {
      const priorityOptions = [
        { id: "1", label: "Low", value: "Low" },
        { id: "2", label: "Medium", value: "Medium" },
        { id: "3", label: "High", value: "High" },
      ];

      // Wrap in a div with onClick stopPropagation to prevent table click events from interfering
      return (
        <div onClick={(e) => e.stopPropagation()} style={{ width: "100%" }}>
          <Dropdown
            value={String(value || "")}
            options={priorityOptions}
            onChange={(
              newValue: string,
              option: {
                id: string;
                label: string | React.ReactNode;
                value: string;
              },
            ) => {
              console.log("🚀 Priority onChange:", {
                rowId,
                columnKey,
                newValue,
                option,
              });
              handleCellChange(rowId, columnKey, newValue);
            }}
            placeholder="Select priority"
            label="PRIORITY"
            width="100%"
          />
        </div>
      );
    }

    // Action button using the Button component with custom label from data
    if (columnKey === "action") {
      const buttonVariant = item.action === "archive" ? "secondary" : "primary";

      return (
        <Button
          variant={buttonVariant}
          size="sm"
          aria-label={item.buttonAriaLabel}
          onClick={(e) => {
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
          }}
        >
          {item.buttonLabel}
        </Button>
      );
    }

    // For other columns, return the default text wrapped in a span
    return <span>{String(value || "")}</span>;
  };

  // Debug the renderCell function
  React.useEffect(() => {
    console.log("🚀 Component mounted with renderCell:", typeof renderCell);
  }, []);

  // Monitor data changes
  React.useEffect(() => {
    console.log("📈 Data state changed:", data);
  }, [data]);

  return (
    <div style={{ padding: "20px", minHeight: "400px" }}>
      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <h2
          className=""
          style={{
            fontSize: "28px",
            fontWeight: "600",
            color: "#333",
            marginBottom: "12px",
            position: "relative",
            display: "inline-block",
          }}
        >
          DraggableDeleteTable with Custom Components
          <span
            style={{
              position: "absolute",
              bottom: "-8px",
              left: "25%",
              right: "25%",
              height: "3px",
              backgroundColor: "#007acc",
              borderRadius: "2px",
            }}
          ></span>
        </h2>
        <p
          style={{
            fontSize: "16px",
            color: "#555",
            maxWidth: "600px",
            margin: "0 auto 20px",
          }}
        >
          This example shows how to use custom dropdowns and buttons in table
          cells
        </p>

        <div style={{ marginBottom: "24px" }}>
          <Button
            variant="primary"
            size="sm"
            onClick={handleAddTask}
            aria-label="Add new task to the table"
            style={{
              padding: "8px 24px",
              fontWeight: "500",
            }}
          >
            Add Task
          </Button>
        </div>
      </div>

      <div style={{ position: "relative", overflow: "visible" }}>
        <DraggableDeleteTable
          key={`table-${renderCounter}-${JSON.stringify(data.map((item) => ({ id: item.id, status: item.status, priority: item.priority })))}`}
          data={data}
          columns={columns}
          onReorder={handleReorder}
          onCellChange={handleCellChange}
          onDelete={handleDelete}
          renderCell={renderCell}
          showDeleteIcon={true}
          roundBottomRow={true}
          dragAriaLabel="Drag to reorder task"
          deleteAriaLabel="Delete task"
          headerTextAlign="left"
          keyboardInstructions="Use arrow keys to navigate rows, space to select a row, and delete key to remove a selected row."
          dragInstructions="Drag handle is available to reorder rows."
          reorderColumnLabel="Reorder"
          actionsColumnLabel="Actions"
        />
      </div>
    </div>
  );
};
