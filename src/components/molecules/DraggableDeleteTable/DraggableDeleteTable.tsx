import React, { useState, useCallback } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  DraggableTableData,
  DraggableDeleteTableProps,
} from "./components/draggableDeleteTableTypes";
import { DraggableRow } from "./components/SortableRow";

const DraggableDeleteTable = ({
  data,
  columns,
  onReorder,
  onCellChange,
  onDelete,
  showDeleteIcon = true,
  className = "",
  tableClassName = "",
  roundBottomRow = true,
  editHeight,
  headerTextAlign,
  dragAriaLabel,
  deleteAriaLabel,
  keyboardInstructions,
  dragInstructions,
  reorderColumnLabel,
  actionsColumnLabel,
  noDataContent,
  renderCell,
  paddingLeft = "40px",
  paddingRight = "40px",
  tableHeaderClassName = {
    headerPadding: "0.75rem",
  },
  rowCellClassName = {
    dataCellPadding: "12px",
    rowCellInnerContainerPadding: "0px",
  },
}: DraggableDeleteTableProps) => {
  const [items, setItems] = useState<DraggableTableData[]>(data);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isKeyboardMode, setIsKeyboardMode] = useState(false);

  React.useEffect(() => {
    setItems(data);
  }, [data]);

  const defaultRenderCell = (rowId: string, columnKey: string, value: any) => {
    return String(value || "");
  };

  const moveItem = useCallback(
    (dragIndex: number, hoverIndex: number) => {
      const dragItem = items[dragIndex];
      const newItems = [...items];
      newItems.splice(dragIndex, 1);
      newItems.splice(hoverIndex, 0, dragItem);
      setItems(newItems);

      if (onReorder) {
        onReorder(newItems);
      }
    },
    [items, onReorder],
  );

  const handleDragStart = useCallback((id: string) => {
    setDraggingId(id);
  }, []);

  // Handle cell change
  const handleCellChange = useCallback(
    (rowId: string, columnKey: string, value: any) => {
      if (onCellChange) {
        onCellChange(rowId, columnKey, value);
      }
    },
    [onCellChange],
  );

  const handleRowKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp": {
          e.preventDefault();
          const currentIndex = items.findIndex(
            (item) => item.id === selectedId,
          );
          if (currentIndex > 0) {
            setSelectedId(items[currentIndex - 1].id);
          }
          break;
        }
        case "ArrowDown": {
          e.preventDefault();
          const currentIndex = items.findIndex(
            (item) => item.id === selectedId,
          );
          if (currentIndex < items.length - 1) {
            setSelectedId(items[currentIndex + 1].id);
          }
          break;
        }
        case "Delete":
        case "Backspace": {
          if (selectedId && onDelete) {
            onDelete(selectedId);
          }
          break;
        }
        default:
          break;
      }
    },
    [items, selectedId, onDelete],
  );

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setItems((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        const newItems = arrayMove(items, oldIndex, newIndex);

        if (onReorder) {
          onReorder(newItems);
        }

        return newItems;
      });
    }

    setDraggingId(null);
  };

  return (
    <div
      className={className}
      style={{
        position: "relative",
        fontFamily: "var(--font-family-sans)",
      }}
    >
      <div
        style={{
          overflow: "visible",
          position: "relative",
          paddingLeft: paddingLeft,
          paddingRight: paddingRight,
        }}
      >
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={(event) => setDraggingId(event.active.id as string)}
          onDragEnd={handleDragEnd}
        >
          <table
            className={tableClassName}
            role="grid"
            aria-label="Data table with drag and drop support"
            style={{
              width: "100%",
              borderCollapse: "separate",
              borderSpacing: 0,
              position: "relative",
              fontFamily: "var(--font-family-sans)",
              borderRadius: "8px",
              overflow: "visible",
            }}
          >
            <thead>
              <tr>
                <th
                  scope="col"
                  role="columnheader"
                  style={{
                    width: "40px",
                    padding: "0.75rem",
                    textAlign: "center",
                    fontSize: "12px",
                    fontWeight: "500",
                    color: "var(--color-secondary-text)",
                  }}
                  aria-label="Drag handle column"
                >
                  <span
                    style={{
                      position: "absolute",
                      width: "1px",
                      height: "1px",
                      padding: "0",
                      margin: "-1px",
                      overflow: "hidden",
                      clip: "rect(0, 0, 0, 0)",
                      whiteSpace: "nowrap",
                      borderWidth: "0",
                    }}
                  >
                    {reorderColumnLabel}
                  </span>
                </th>

                {columns.map((column, index) => (
                  <th
                    key={column.key}
                    scope="col"
                    role="columnheader"
                    tabIndex={0}
                    style={{
                      padding: tableHeaderClassName.headerPadding,
                      textAlign: headerTextAlign || column.textAlign || "left",
                      fontWeight: "500",
                      width: column.width,
                      color: "var(--color-secondary-text)",
                      borderTop: "1px solid var(--color-secondary-accent)",
                      borderBottom: "1px solid var(--color-secondary-accent)",
                      borderLeft:
                        index === 0
                          ? "1px solid var(--color-secondary-accent)"
                          : "none",
                      borderRight:
                        index === columns.length - 1
                          ? "1px solid var(--color-secondary-accent)"
                          : "none",
                      borderTopLeftRadius: index === 0 ? "8px" : "0",
                      borderTopRightRadius:
                        index === columns.length - 1 ? "8px" : "0",
                    }}
                  >
                    {column.label}
                  </th>
                ))}
                {showDeleteIcon && (
                  <th
                    scope="col"
                    role="columnheader"
                    style={{
                      width: "40px",
                      padding: "0.75rem",
                      textAlign: "center",
                      fontSize: "12px",
                      fontWeight: "500",
                      color: "var(--color-secondary-text)",
                    }}
                    aria-label="Delete action column"
                  >
                    <span
                      style={{
                        position: "absolute",
                        width: "1px",
                        height: "1px",
                        padding: "0",
                        margin: "-1px",
                        overflow: "hidden",
                        clip: "rect(0, 0, 0, 0)",
                        whiteSpace: "nowrap",
                        borderWidth: "0",
                      }}
                    >
                      {actionsColumnLabel}
                    </span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {items.length === 0 && noDataContent ? (
                <tr>
                  <td
                    colSpan={columns.length + (showDeleteIcon ? 1 : 0) + 1}
                    style={{
                      textAlign: "center",
                      padding: "2rem",
                      color: "#666",
                      fontStyle: "italic",
                    }}
                  >
                    {noDataContent}
                  </td>
                </tr>
              ) : (
                <SortableContext
                  items={items.map((item) => item.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {items.map((item, index) => (
                    <DraggableRow
                      key={item.id}
                      roundBottomRow={roundBottomRow}
                      item={item}
                      index={index}
                      columns={columns}
                      moveItem={moveItem}
                      onDragStart={handleDragStart}
                      onCellChange={handleCellChange}
                      onDelete={onDelete}
                      renderCell={renderCell || defaultRenderCell}
                      isDragging={draggingId === item.id}
                      isSelected={selectedId === item.id}
                      isKeyboardMode={isKeyboardMode}
                      onKeyDown={handleRowKeyDown}
                      tabIndex={-1}
                      showDeleteIcon={showDeleteIcon}
                      isLastRow={index === items.length - 1}
                      editHeight={editHeight}
                      headerTextAlign={headerTextAlign}
                      dragAriaLabel={dragAriaLabel}
                      deleteAriaLabel={deleteAriaLabel}
                      className={{
                        dataCellPadding: rowCellClassName.dataCellPadding,
                        rowCellInnerPadding:
                          rowCellClassName.rowCellInnerContainerPadding,
                      }}
                    />
                  ))}
                </SortableContext>
              )}
            </tbody>
          </table>
        </DndContext>
      </div>
      <div
        id="keyboard-instructions"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: "0",
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          borderWidth: "0",
        }}
      >
        {keyboardInstructions}
      </div>

      <div
        id="drag-instructions"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: "0",
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          borderWidth: "0",
        }}
      >
        {dragInstructions}
      </div>
    </div>
  );
};

export default DraggableDeleteTable;
