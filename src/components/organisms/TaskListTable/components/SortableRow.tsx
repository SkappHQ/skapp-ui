import React, { useEffect } from "react";
import { Column, BaseRowData } from "../types";
import { useSortable } from "@dnd-kit/sortable";
import { UniqueIdentifier } from "@dnd-kit/core";

interface SortableRowProps<T extends BaseRowData> {
  task: T;
  columns: Column<T>[];
  showColumnVisibilityToggle?: boolean;
  rowDragColumn?: keyof T;
  overId?: UniqueIdentifier | null;
  activeId?: UniqueIdentifier | null;
  dragType?: "row" | "column" | null;
  dragDirection?: "before" | "after" | null;
  isDraggingBetweenGroups?: boolean;
  lockedColumnLeftOffsets?: number[];
  colSpans?: Record<string, number>;
  rowSpans?: Record<string, number>;
  focusableCells?: boolean;
}

const SortableRow = <T extends BaseRowData>({
  task,
  columns,
  showColumnVisibilityToggle,
  rowDragColumn,
  overId,
  activeId,
  dragType,
  dragDirection,
  isDraggingBetweenGroups = false,
  lockedColumnLeftOffsets = [],
  colSpans,
  rowSpans,
  focusableCells = false,
}: SortableRowProps<T>) => {
  const { attributes, listeners, setNodeRef, transition, isDragging, isOver } =
    useSortable({ id: task.id });

  // Handle global cursor during row dragging
  useEffect(() => {
    if (isDragging) {
      const cursor = isDraggingBetweenGroups ? "no-drop" : "grabbing";

      // Set cursor on body
      document.body.style.cursor = cursor;
      document.body.style.setProperty("cursor", cursor, "important");

      // Add a global style to override all cursors during drag
      const style = document.createElement("style");
      style.id = `row-drag-cursor-${task.id}`;
      style.innerHTML = `
        *, *:hover, *:active {
          cursor: ${cursor} !important;
        }
      `;
      document.head.appendChild(style);

      return () => {
        document.body.style.cursor = "";
        document.body.style.removeProperty("cursor");
        const existingStyle = document.getElementById(
          `row-drag-cursor-${task.id}`,
        );
        if (existingStyle) {
          existingStyle.remove();
        }
      };
    }
  }, [isDragging, task.id, isDraggingBetweenGroups]);

  const style = {
    transform: "none",
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  // Show drop indicator when this row is being hovered over during drag
  const showDropIndicator =
    activeId &&
    overId === task.id &&
    !isDragging &&
    dragType === "row" &&
    !isDraggingBetweenGroups;

  // Determine indicator position based on drag direction
  const dropIndicatorClass = showDropIndicator
    ? dragDirection === "before"
      ? "after:bg-primary after:absolute after:inset-x-0 after:top-0 after:z-20 after:h-0.5"
      : "after:bg-primary after:absolute after:inset-x-0 after:bottom-0 after:z-20 after:h-0.5"
    : "";

  return (
    <tr
      ref={setNodeRef}
      style={style}
      className={`border-secondary-accent hover:bg-secondary-background relative h-[60px] overflow-auto border-b ${
        isDragging ? "z-10" : ""
      } ${isOver ? "opacity-50" : ""} ${dropIndicatorClass}`}
    >
      {columns.map((column, index) => {
        const colSpan = colSpans?.[column.id];
        const rowSpan = rowSpans?.[column.id];
        const isLastColumn =
          !showColumnVisibilityToggle && index === columns.length - 1;
        const isDragColumn = column.id === rowDragColumn;
        const dragCursor = isDraggingBetweenGroups
          ? "cursor-no-drop"
          : "hover:cursor-grab active:cursor-grabbing";

        const cellStyle: React.CSSProperties = {
          width: `${column.width}px`,
          minWidth: `${column.minWidth}px`,
          maxWidth: `${column.width}px`,
          ...(column.locked && {
            position: "sticky",
            left: `${lockedColumnLeftOffsets[index] || 0}px`,
            zIndex: 9,
            backgroundColor: "var(--color-white)",
          }),
        };

        return (
          <td
            key={column.id}
            colSpan={colSpan}
            rowSpan={rowSpan}
            {...(focusableCells ? { tabIndex: 0 } : {})}
            {...(isDragColumn ? attributes : {})}
            {...(isDragColumn ? listeners : {})}
            className={`border-secondary-accent border-b px-3 text-sm whitespace-nowrap ${
              !isLastColumn ? "border-r" : ""
            } ${isDragColumn ? dragCursor : ""} ${
              column.locked ? "border-r-[3px]" : ""
            }`}
            style={cellStyle}
            role={column.isRowHeader ? "rowheader" : "gridcell"}
          >
            <div className="max-w-full overflow-visible">
              {task[column.field]}
            </div>
          </td>
        );
      })}
      {/* Column visibility toggle cell */}
      {showColumnVisibilityToggle && (
        <td
          className="border-secondary-accent sticky right-0 z-10 w-[25px] border-b border-l-[2px] bg-white"
          aria-hidden="true"
          role="presentation"
        ></td>
      )}
    </tr>
  );
};

export default SortableRow;
