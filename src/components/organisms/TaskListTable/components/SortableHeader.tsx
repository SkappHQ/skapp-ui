import React, { useCallback, useRef, useState, useEffect } from "react";
import { Column, BaseRowData } from "../types";
import { useSortable } from "@dnd-kit/sortable";
import { KebabMenu, MenuItemProps } from "../../../molecules/KebabMenu";
import { UniqueIdentifier } from "@dnd-kit/core";

interface SortableHeaderProps<T extends BaseRowData> {
  column: Column<T>;
  columnIndex: number;
  onResize: (columnId: string, width: number, isComplete?: boolean) => void;
  isLast: boolean;
  menuItems: MenuItemProps[];
  overId?: UniqueIdentifier | null;
  activeId?: UniqueIdentifier | null;
  dragType?: "row" | "column" | null;
  dragDirection?: "before" | "after" | null;
  getKebabMenuAriaLabel?: (columnTitle: string) => string;
  tableHeight?: number;
  sortIcon?: React.ReactNode;
  openKebabMenuId?: string | null;
  onKebabMenuToggle?: (menuId: string, isOpen: boolean) => void;
  showKebabMenu?: boolean;
  disableColumnDragging?: boolean;
  stickyLeftOffset?: number;
  tableHeaderClass?: string;
}

const TITLE_PADDING: Record<"withSubContent" | "plain", string> = {
  withSubContent: "pt-[12px]",
  plain: "py-[12px]",
};

const TITLE_ALIGN: Record<"left" | "center", string> = {
  left: "",
  center: "text-center",
};

const SUB_CONTENT_ALIGN: Record<"left" | "center", string> = {
  left: "",
  center: "flex justify-center",
};

const SortableHeader = <T extends BaseRowData>({
  column,
  columnIndex,
  onResize,
  isLast,
  menuItems,
  overId,
  activeId,
  dragType,
  dragDirection,
  getKebabMenuAriaLabel,
  tableHeight,
  sortIcon,
  openKebabMenuId,
  onKebabMenuToggle,
  showKebabMenu = true,
  disableColumnDragging = false,
  stickyLeftOffset = 0,
  tableHeaderClass = "",
}: SortableHeaderProps<T>) => {
  const [isResizing, setIsResizing] = useState(false);
  const headerRef = useRef<HTMLTableCellElement>(null);

  const { attributes, listeners, setNodeRef, transition, isDragging, isOver } =
    useSortable({
      id: column.id,
      disabled: !column.draggable || disableColumnDragging,
    });

  // Handle cursor during drag
  useEffect(() => {
    if (isDragging && column.draggable && !disableColumnDragging) {
      // Set cursor on body
      document.body.style.cursor = "grabbing";
      document.body.style.setProperty("cursor", "grabbing", "important");

      // Add a global style to override all cursors during drag
      const style = document.createElement("style");
      style.id = `drag-cursor-${column.id}`;
      style.innerHTML = `
        *, *:hover, *:active {
          cursor: grabbing !important;
        }
      `;
      document.head.appendChild(style);

      return () => {
        document.body.style.cursor = "";
        document.body.style.removeProperty("cursor");
        const existingStyle = document.getElementById(
          `drag-cursor-${column.id}`,
        );
        if (existingStyle) {
          existingStyle.remove();
        }
      };
    }
  }, [isDragging, column.draggable, disableColumnDragging, column.id]);

  // Determine menu position based on column index to prevent cropping
  // For leftmost columns (first 2), use bottom-start to avoid right-side cropping
  // For rightmost columns (last 2), use bottom-end to avoid left-side issues
  const getMenuPosition = () => {
    if (columnIndex <= 1) {
      return "bottom-start" as const;
    }
    return "bottom-end" as const;
  };

  const style = {
    transform: "none",
    transition,
    opacity: isDragging ? 0.5 : 1,
    width: `${column.width}px`,
    minWidth: `${column.minWidth}px`,
    maxWidth: `${column.width}px`,
    cursor:
      column.draggable && !disableColumnDragging
        ? isDragging
          ? "grabbing"
          : "grab"
        : "default",
    ...(column.locked && {
      position: "sticky" as const,
      left: `${stickyLeftOffset}px`,
      zIndex: 12,
    }),
  };

  // Show drop indicator when this column is being hovered over during drag
  const showDropIndicator =
    activeId &&
    overId === column.id &&
    !isDragging &&
    column.draggable &&
    !disableColumnDragging &&
    dragType === "column";

  // Determine indicator position based on drag direction
  const dropIndicatorClass = showDropIndicator
    ? dragDirection === "before"
      ? "after:content-[''] after:bg-primary after:absolute after:top-0 after:-left-px after:z-50 after:w-0.5 after:h-screen"
      : "after:content-[''] after:bg-primary after:absolute after:top-0 after:-right-px after:z-50 after:w-0.5 after:h-screen"
    : "";

  // Create inline style for the drop indicator height
  const dropIndicatorStyle =
    showDropIndicator && tableHeight
      ? ({
          "--drop-indicator-height": `${tableHeight}px`,
        } as React.CSSProperties & { "--drop-indicator-height": string })
      : {};

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (!column.resizable) return;

      e.preventDefault();
      e.stopPropagation();

      const startX = e.clientX;
      const startWidth = column.width;
      let finalWidth = startWidth;

      setIsResizing(true);

      const handleMouseMove = (e: MouseEvent) => {
        const diff = e.clientX - startX;
        const newWidth = Math.max(column.minWidth, startWidth + diff);
        finalWidth = newWidth;
        onResize(column.id, newWidth, false);
      };

      const handleMouseUp = () => {
        setIsResizing(false);
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);

        onResize(column.id, finalWidth, true);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    },
    [column.id, column.resizable, column.width, column.minWidth, onResize],
  );

  const hasSubContent =
    column.headerSubContent != null && column.headerSubContent !== false;
  const alignVariant = column.headerAlign ?? "left";
  const spacingVariant = hasSubContent ? "withSubContent" : "plain";

  return (
    <th
      ref={(node) => {
        setNodeRef(node);
        headerRef.current = node;
      }}
      style={{ ...style, ...dropIndicatorStyle }}
      className={`relative ${isLast ? "border-b" : "border-r border-b"} bg-tertiary-background border-secondary-accent h-12 px-3 text-left tracking-wider select-none ${
        isDragging ? "z-10" : ""
      } ${isOver ? "opacity-50" : ""} ${dropIndicatorClass} ${
        showDropIndicator && tableHeight
          ? "[&::after]:!h-[var(--drop-indicator-height)]"
          : ""
      } ${column.locked ? "border-r-[3px]" : ""}`}
      scope="col"
    >
      <div className="flex items-center justify-between">
        <div
          {...(column.draggable && !disableColumnDragging && !isResizing
            ? attributes
            : {})}
          {...(column.draggable && !disableColumnDragging && !isResizing
            ? listeners
            : {})}
          className={`text-secondary-text flex-1 truncate ${TITLE_PADDING[spacingVariant]} ${TITLE_ALIGN[alignVariant]}`}
          tabIndex={0}
        >
          <span className={`body2 font-medium uppercase ${tableHeaderClass}`}>
            {column.title}
          </span>
        </div>
        <div
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          className="flex flex-shrink-0 items-center gap-1"
        >
          {column.headerAction}
          {sortIcon && (
            <div className="flex items-center justify-center">{sortIcon}</div>
          )}
          {showKebabMenu && (
            <KebabMenu
              id={`header-menu-${column.id}`}
              position={getMenuPosition()}
              anchorButton={{
                "aria-label":
                  getKebabMenuAriaLabel && getKebabMenuAriaLabel(column.title),
              }}
              menuItems={menuItems}
              className={{
                anchorElement: "hover:bg-secondary-accent",
              }}
              isOpen={openKebabMenuId === `header-menu-${column.id}`}
              onToggle={(isOpen) => {
                onKebabMenuToggle?.(`header-menu-${column.id}`, isOpen);
              }}
            />
          )}
        </div>
      </div>
      {hasSubContent && (
        <div className={`pt-0.5 pb-1.5 ${SUB_CONTENT_ALIGN[alignVariant]}`}>
          {column.headerSubContent}
        </div>
      )}

      {column.resizable && (
        <div
          className="absolute top-0 right-0 h-full w-2 cursor-col-resize"
          onMouseDown={handleMouseDown}
        />
      )}
    </th>
  );
};

export default SortableHeader;
