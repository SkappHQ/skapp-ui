import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import React, { useState } from "react";
import { DragIcon, TrashIcon } from "../../../../icons";
import {
  DraggableTableColumn,
  DraggableTableData,
} from "./draggableDeleteTableTypes";

interface DraggableRowProps {
  item: DraggableTableData;
  index: number;
  columns: DraggableTableColumn[];
  moveItem: (dragIndex: number, hoverIndex: number) => void;
  onDragStart: (id: string) => void;
  onCellChange?: (rowId: string, columnKey: string, value: any) => void;
  onDelete?: (rowId: string) => void;
  isDragging: boolean;
  isSelected: boolean;
  isKeyboardMode: boolean;
  onKeyDown: (e: React.KeyboardEvent) => void;
  tabIndex: number;
  showDeleteIcon: boolean;
  renderCell?: (
    rowId: string,
    columnKey: string,
    value: any,
  ) => React.ReactNode;
  customRowStyle?: React.CSSProperties;
  isLastRow?: boolean;
  roundedBottom?: boolean;
  borderRadius?: string;
  borderColor?: string;
  roundBottomRow?: boolean;
  editHeight?: string;
  headerTextAlign?: "left" | "center" | "right";
  dragAriaLabel?: string;
  deleteAriaLabel?: string;
  className?: {
    dataCellPadding?: string;
    rowCellInnerPadding?: string;
  };
}

export const DraggableRow = ({
  item,
  index,
  columns,
  onCellChange,
  onDelete,
  isDragging,
  isSelected,
  isKeyboardMode,
  onKeyDown,
  tabIndex,
  showDeleteIcon,
  renderCell,
  customRowStyle,
  isLastRow = false,
  roundBottomRow,
  borderRadius = "12px",
  borderColor = "#e4e4e7",
  editHeight,
  headerTextAlign,
  dragAriaLabel,
  deleteAriaLabel,
  className = { dataCellPadding: "12px", rowCellInnerPadding: "0px" },
}: DraggableRowProps) => {
  const [focusedCell, setFocusedCell] = useState<string | null>(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({
    id: item.id,
    data: { index },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.5 : 1,
    position: "relative" as const,
  };

  const handleCellClick = (columnKey: string, value: any) => {
    onCellChange?.(item.id, columnKey, value);
  };

  const handleDelete = () => {
    onDelete?.(item.id);
  };

  const handleCellKeyDown = (
    e: React.KeyboardEvent,
    columnKey: string,
    columnIndex: number,
  ) => {
    // Handle keyboard events for cells
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleCellClick(columnKey, item[columnKey]);
    }
  };

  const DragHandle = () => (
    <button
      {...listeners}
      {...attributes}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "grab",
      }}
      className="rounded"
      aria-label={dragAriaLabel}
      tabIndex={-1}
      type="button"
    >
      <DragIcon />
    </button>
  );

  const DeleteButton = () => (
    <button
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
      }}
      className="rounded-full bg-[var(--color-tertiary-background)] p-3 transition-colors hover:bg-[var(--color-secondary-accent)]"
      aria-label={deleteAriaLabel}
      tabIndex={0}
      type="button"
      onClick={handleDelete}
    >
      <TrashIcon />
    </button>
  );

  const rowStyle = {
    ...style,
    backgroundColor: isSelected ? "#f3f4f6" : undefined,
    fontFamily: "var(--font-family-sans)",
    ...customRowStyle,
  };

  return (
    <tr
      ref={setNodeRef}
      style={rowStyle}
      role="row"
      tabIndex={tabIndex}
      onKeyDown={onKeyDown}
      aria-selected={isSelected}
      aria-describedby={
        isKeyboardMode ? "keyboard-instructions" : "drag-instructions"
      }
    >
      <td
        style={{
          padding: "12px",
          width: "40px",
          textAlign: "center",
        }}
      >
        <DragHandle />
      </td>

      {columns.map((column, columnIndex) => {
        // Create a rectangle border around the data cells
        const isFirstColumn = columnIndex === 0;
        const isLastColumn = columnIndex === columns.length - 1;

        const borderBottomLeftRadius =
          isFirstColumn && roundBottomRow && isLastRow ? borderRadius : "0";
        const borderBottomRightRadius =
          isLastColumn && roundBottomRow && isLastRow ? borderRadius : "0";

        return (
          <td
            key={column.key}
            role="gridcell"
            tabIndex={0}
            aria-label={`${column.label}: ${item[column.key]}`}
            style={{
              padding: className.dataCellPadding,
              borderLeft: isFirstColumn ? `1px solid ${borderColor}` : "none",
              borderBottom: `1px solid ${borderColor}`,
              borderRight: isLastColumn ? `1px solid ${borderColor}` : "none",
              borderBottomLeftRadius,
              borderBottomRightRadius,
              textAlign: headerTextAlign || column.textAlign || "left",
            }}
            onClick={() => {
              if (column.editable) {
                handleCellClick(column.key, {
                  value: item[column.key],
                  rowData: item,
                  columnInfo: column,
                });
              }
            }}
            onKeyDown={(e) =>
              column.editable && handleCellKeyDown(e, column.key, columnIndex)
            }
            onFocus={() => setFocusedCell(`${item.id}-${column.key}`)}
            onBlur={() => setFocusedCell(null)}
          >
            <div
              data-cell={`${item.id}-${column.key}`}
              style={{
                minHeight: editHeight || "20px",
                padding: className.rowCellInnerPadding,
                cursor: column.editable ? "pointer" : "default",
                borderRadius: "4px",
                color: "black",
                fontFamily: "var(--font-family-sans)",
              }}
            >
              {renderCell
                ? (() => {
                    const rendered = renderCell(
                      item.id,
                      column.key,
                      item[column.key],
                    );
                    // Ensure we return a valid React element or string
                    if (
                      rendered &&
                      typeof rendered === "object" &&
                      !React.isValidElement(rendered)
                    ) {
                      return String(item[column.key] || "");
                    }
                    return rendered;
                  })()
                : item[column.key]}
            </div>
          </td>
        );
      })}

      {showDeleteIcon && (
        <td
          style={{
            padding: "12px",
            width: "40px",
            textAlign: "center",
          }}
        >
          <DeleteButton />
        </td>
      )}
    </tr>
  );
};
