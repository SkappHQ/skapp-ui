import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  UniqueIdentifier,
  MeasuringStrategy,
  DragOverEvent,
  closestCenter,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { EmptyDataView, Checkbox, IconButton } from "../../atoms";
import {
  MultiSelectOptionMenu,
  MultiSelectOptionMenuItemProps,
} from "../../molecules/MultiSelectOptionMenu";
import { MenuItemProps } from "../../molecules/KebabMenu";
import {
  CirclePlusIcon,
  ChevronDownIcon,
  SortAscendingIcon,
  SortDescendingIcon,
  HideIcon,
} from "../../../icons";
import {
  Column,
  BaseRowData,
  SortConfig,
  SortDirection,
  GroupData,
} from "./types";
import SortableRow from "./components/SortableRow";
import SortableHeader from "./components/SortableHeader";
import InfiniteScrollLoader, {
  type LoaderVariant,
} from "./components/InfiniteScrollLoader";

const DEFAULT_HEADER_HEIGHT_PX = 52;

const CONTAINER_CORNER_CLASSES = {
  rounded: "rounded-lg",
  square: "",
};

const SCROLLBAR_TRACK_CORNER_CLASSES = {
  rounded: "[&::-webkit-scrollbar-track]:rounded-lg",
  square: "",
};

export interface ListTableMenuLabels {
  sortAscending?: string;
  sortDescending?: string;
  hideField?: string;
}

export interface ListTableProps<T extends BaseRowData = BaseRowData> {
  data: GroupData<T>[];
  columnHeaders: Column<T>[];
  onRowReorder?: (
    movingId: string,
    previousId?: string,
    nextId?: string,
  ) => void;
  onColumnReorder?: (columns: Column<T>[]) => void;
  onColumnResize?: (columnId: string, width: number) => void;
  onColumnVisibilityChange?: (columns: Column<T>[]) => void;
  showColumnVisibilityToggle?: boolean;
  showKebabMenu?: boolean;
  emptyStateTitle?: string;
  emptyStateDescription?: string;
  collapsedGroups?: Record<string, boolean>;
  onGroupToggle?: (groupKey: string, isCollapsed: boolean) => void;
  rowDragColumn?: keyof T;
  getKebabMenuAriaLabel?: (columnTitle: string) => string;
  sortIcons?: { columnId: string; icon: React.ReactNode }[];
  menuLabels?: ListTableMenuLabels;
  // Group header data mapping
  groupHeaderData?: Record<string, Record<string, React.ReactNode>>;
  // Sorting props
  sortConfig?: SortConfig[];
  onSort?: (sortConfig: SortConfig[]) => void;
  // Infinite scrolling props
  onLoadMore?: () => Promise<void> | void;
  hasMore?: boolean;
  scrollThreshold?: number;
  infiniteScrollLoadingMessage?: string;
  loaderVariant?: LoaderVariant;
  disableColumnDragging?: boolean;
  // Focus column prop
  focusColumnId?: string;
  focusScrollBehavior?: ScrollBehavior;
  // Custom class name for table headers
  tableHeaderClassName?: string;
  /** Height class for the header row. Replaces the default `h-12`, e.g. `h-15` for a 60px header. */
  tableHeaderHeightClassName?: string;
  /** Hides the vertical scrollbar and keeps the horizontal one, e.g. when a sibling scroller drives vertical scrolling. */
  isVerticalScrollbarHidden?: boolean;
  /** Rounds the corners of the scroll container. Turn it off when a parent already rounds and clips them, so no gap shows at a square edge next to the table. */
  isRounded?: boolean;
  customGroupHeaderClassName?: string;
  // Column spanning per row: rowId → columnId → colSpan
  rowColSpans?: Record<string, Record<string, number>>;
  // Row spanning per row: rowId → columnId → rowSpan
  rowRowSpans?: Record<string, Record<string, number>>;
  expandGroupAriaLabel?: string;
  collapseGroupAriaLabel?: string;
  focusableCells?: boolean;
}

const ListTable = <T extends BaseRowData = BaseRowData>({
  data,
  columnHeaders,
  onRowReorder,
  onColumnReorder,
  onColumnResize,
  onColumnVisibilityChange,
  showColumnVisibilityToggle = true,
  showKebabMenu = true,
  emptyStateTitle,
  emptyStateDescription,
  collapsedGroups = {},
  onGroupToggle,
  rowDragColumn,
  getKebabMenuAriaLabel,
  sortIcons,
  menuLabels = {},
  groupHeaderData,
  sortConfig = [],
  onSort,
  onLoadMore,
  hasMore = false,
  scrollThreshold = 0.8,
  infiniteScrollLoadingMessage,
  loaderVariant = "skeleton",
  disableColumnDragging = false,
  focusColumnId,
  focusScrollBehavior = "smooth",
  tableHeaderClassName = "",
  tableHeaderHeightClassName = "h-12",
  isVerticalScrollbarHidden = false,
  isRounded = true,
  customGroupHeaderClassName = "",
  rowColSpans,
  rowRowSpans,
  expandGroupAriaLabel,
  collapseGroupAriaLabel,
  focusableCells = false,
}: ListTableProps<T>) => {
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [groupedData, setGroupedData] = useState<GroupData<T>[]>(data);
  const [columns, setColumns] = useState<Column<T>[]>(columnHeaders);
  const [activeId, setActiveId] = useState<UniqueIdentifier | null>(null);
  const [overId, setOverId] = useState<UniqueIdentifier | null>(null);
  const [dragType, setDragType] = useState<"row" | "column" | null>(null);
  const [dragDirection, setDragDirection] = useState<"before" | "after" | null>(
    null,
  );
  const [isDraggingBetweenGroups, setIsDraggingBetweenGroups] =
    useState<boolean>(false);
  const [internalCollapsedGroups, setInternalCollapsedGroups] = useState<
    Record<string, boolean>
  >({});
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [internalSortConfig, setInternalSortConfig] =
    useState<SortConfig[]>(sortConfig);
  const [openKebabMenuId, setOpenKebabMenuId] = useState<string | null>(null);
  const [measuredHeaderHeight, setMeasuredHeaderHeight] = useState(
    DEFAULT_HEADER_HEIGHT_PX,
  );
  const theadRef = useRef<HTMLTableSectionElement>(null);

  useEffect(() => {
    const thead = theadRef.current;
    if (!thead) return;
    const observer = new ResizeObserver(() => {
      setMeasuredHeaderHeight(thead.offsetHeight);
    });
    observer.observe(thead);
    return () => observer.disconnect();
  }, []);

  // Use external sortConfig if provided, otherwise use internal state
  const effectiveSortConfig = onSort ? sortConfig : internalSortConfig;

  // Use external collapsedGroups if provided, otherwise use internal state
  const effectiveCollapsedGroups = onGroupToggle
    ? collapsedGroups
    : internalCollapsedGroups;

  // Use external columnHeaders if provided with onColumnReorder, otherwise use internal state
  // For resize operations, always use internal columns to allow real-time width updates
  const effectiveColumns = onColumnReorder
    ? // When external column reorder is provided, merge external order with internal width changes
      columnHeaders.map((extCol) => {
        const intCol = columns.find((c) => c.id === extCol.id);
        return intCol ? { ...extCol, width: intCol.width } : extCol;
      })
    : columns;

  // Check if data has groups (contains groupId or groupHeader)
  const hasGroups = groupedData.some(
    (group) => group.groupId !== undefined || group.groupHeader !== undefined,
  );

  // Flatten all items for drag and drop operations
  const items = React.useMemo(() => {
    return groupedData.flatMap((group) => group.items);
  }, [groupedData]);

  // Sync data when prop changes (for infinite scroll updates)
  useEffect(() => {
    setGroupedData(data);
  }, [data]);

  // Sync columns when prop changes
  useEffect(() => {
    setColumns(columnHeaders);
  }, [columnHeaders]);

  // Infinite scroll handler
  const handleScrollLogic = useCallback(
    async (scrollTop: number, scrollHeight: number, clientHeight: number) => {
      if (!onLoadMore || isLoadingMore || !hasMore) return;

      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;

      // Load more when scrolled to the specified threshold of the content
      // OR when the content height is less than the container height (not enough content to fill the view)
      if (scrollPercentage > scrollThreshold || scrollHeight <= clientHeight) {
        setIsLoadingMore(true);
        try {
          await onLoadMore();
        } finally {
          setIsLoadingMore(false);
        }
      }
    },
    [onLoadMore, isLoadingMore, hasMore, scrollThreshold],
  );

  // Monitor collapse state changes and check if more data is needed
  useEffect(() => {
    if (onLoadMore && hasMore && tableContainerRef.current) {
      if (tableContainerRef.current) {
        const { scrollTop, scrollHeight, clientHeight } =
          tableContainerRef.current;
        handleScrollLogic(scrollTop, scrollHeight, clientHeight);
      }
    }
  }, [effectiveCollapsedGroups]);

  const handleGroupToggle = useCallback(
    (groupKey: string) => {
      const checkAndLoadMore = () => {
        // Check if we need to load more data after the toggle
        if (onLoadMore && hasMore) {
          if (tableContainerRef.current) {
            const { scrollTop, scrollHeight, clientHeight } =
              tableContainerRef.current;
            handleScrollLogic(scrollTop, scrollHeight, clientHeight);
          }
        }
      };

      if (onGroupToggle) {
        // Use external state management
        const isCurrentlyCollapsed = collapsedGroups[groupKey] || false;
        onGroupToggle(groupKey, !isCurrentlyCollapsed);

        // Check if we need to load more data after toggle (both expand and collapse)
        checkAndLoadMore();
      } else {
        // Use internal state management
        setInternalCollapsedGroups((prev) => {
          const isCurrentlyCollapsed = prev[groupKey] || false;
          const newState = {
            ...prev,
            [groupKey]: !isCurrentlyCollapsed,
          };

          // Check if we need to load more data after toggle (both expand and collapse)
          checkAndLoadMore();

          return newState;
        });
      }
    },
    [collapsedGroups, onGroupToggle, onLoadMore, hasMore, handleScrollLogic],
  );

  //handle keyDown for the group header to toggle on Enter or Space key press

  const handleGroupToggleKeyDown = useCallback(
    (event: React.KeyboardEvent, groupKey: string) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleGroupToggle(groupKey);
      }
    },
    [handleGroupToggle],
  );

  // Handle kebab menu open/close to ensure only one is open at a time
  const handleKebabMenuToggle = useCallback(
    (menuId: string, isOpen: boolean) => {
      setOpenKebabMenuId(isOpen ? menuId : null);
    },
    [],
  );

  // Scroll handler wrapper
  const handleScroll = useCallback(async () => {
    if (!tableContainerRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } = tableContainerRef.current;
    await handleScrollLogic(scrollTop, scrollHeight, clientHeight);
  }, [handleScrollLogic]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8, // Require 8px of movement before drag starts
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const measuring = {
    droppable: {
      strategy: MeasuringStrategy.Always,
    },
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id);
    setOverId(event.active.id);

    // Determine if we're dragging a row or column
    const isColumn = effectiveColumns.some((col) => col.id === event.active.id);
    setDragType(isColumn ? "column" : "row");
    setDragDirection(null);
  };

  const handleDragOver = (event: DragOverEvent) => {
    setOverId(event.over?.id ?? null);

    // Calculate drag direction based on active and over items
    if (
      event.active.id &&
      event.over?.id &&
      event.active.id !== event.over.id
    ) {
      if (dragType === "row") {
        const activeIndex = items.findIndex(
          (task) => task.id === event.active.id,
        );
        const overIndex = items.findIndex((task) => task.id === event.over!.id);
        setDragDirection(activeIndex < overIndex ? "after" : "before");

        // Check if dragging between different groups (only if data has groups)
        if (hasGroups) {
          const activeTask = items[activeIndex];
          const overTask = items[overIndex];

          // Find which groups these tasks belong to
          const activeGroup = groupedData.find((group) =>
            group.items.some((item) => item.id === activeTask?.id),
          );
          const overGroup = groupedData.find((group) =>
            group.items.some((item) => item.id === overTask?.id),
          );

          const isDraggingBetweenDifferentGroups = activeGroup !== overGroup;
          setIsDraggingBetweenGroups(isDraggingBetweenDifferentGroups);
        } else {
          setIsDraggingBetweenGroups(false);
        }
      } else if (dragType === "column") {
        const activeIndex = effectiveColumns.findIndex(
          (col) => col.id === event.active.id,
        );
        const overIndex = effectiveColumns.findIndex(
          (col) => col.id === event.over!.id,
        );
        setDragDirection(activeIndex < overIndex ? "after" : "before");
        setIsDraggingBetweenGroups(false);
      }
    } else {
      setIsDraggingBetweenGroups(false);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      setActiveId(null);
      setOverId(null);
      setDragType(null);
      setDragDirection(null);
      setIsDraggingBetweenGroups(false);
      return;
    }

    if (dragType === "row") {
      const oldIndex = items.findIndex((task) => task.id === active.id);
      const newIndex = items.findIndex((task) => task.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        // If grouping is enabled, prevent dragging between different groups
        if (hasGroups) {
          const activeTask = items[oldIndex];
          const overTask = items[newIndex];

          // Find which groups these tasks belong to
          const activeGroup = groupedData.find((group) =>
            group.items.some((item) => item.id === activeTask?.id),
          );
          const overGroup = groupedData.find((group) =>
            group.items.some((item) => item.id === overTask?.id),
          );

          if (activeGroup !== overGroup) {
            setActiveId(null);
            setOverId(null);
            setDragType(null);
            setIsDraggingBetweenGroups(false);
            return;
          }
        }

        const newItems = arrayMove(items, oldIndex, newIndex);

        // Calculate previous and next IDs at the new position
        const movingId = String(active.id);
        const previousId =
          newIndex > 0 ? String(newItems[newIndex - 1].id) : undefined;
        const nextId =
          newIndex < newItems.length - 1
            ? String(newItems[newIndex + 1].id)
            : undefined;

        // Update the grouped data structure
        const newGroupedData = groupedData.map((group) => {
          // Get the items that belong to this group in the new order
          const groupItemIds = new Set(group.items.map((item) => item.id));
          const newGroupItems = newItems.filter((item) =>
            groupItemIds.has(item.id),
          );

          return {
            ...group,
            items: newGroupItems,
          };
        });

        setGroupedData(newGroupedData);
        onRowReorder?.(movingId, previousId, nextId);
      }
    } else if (dragType === "column") {
      // Only allow dragging between draggable columns
      const activeCol = effectiveColumns.find((col) => col.id === active.id);
      const overCol = effectiveColumns.find((col) => col.id === over.id);

      if (activeCol?.draggable && overCol?.draggable) {
        const oldIndex = effectiveColumns.findIndex(
          (col) => col.id === active.id,
        );
        const newIndex = effectiveColumns.findIndex(
          (col) => col.id === over.id,
        );

        if (oldIndex !== -1 && newIndex !== -1) {
          const newColumns = arrayMove(effectiveColumns, oldIndex, newIndex);

          // Only update internal state if no external callback provided
          if (!onColumnReorder) {
            setColumns(newColumns);
          }

          onColumnReorder?.(newColumns);
        }
      }
    }

    setActiveId(null);
    setOverId(null);
    setDragType(null);
    setDragDirection(null);
    setIsDraggingBetweenGroups(false);
  };

  const handleColumnResize = useCallback(
    (columnId: string, width: number, isComplete = false) => {
      // Always update internal state during resize for immediate visual feedback
      setColumns((prev) =>
        prev.map((col) => (col.id === columnId ? { ...col, width } : col)),
      );

      // Only call external callback when resize is complete to avoid excessive API calls
      if (isComplete) {
        onColumnResize?.(columnId, width);
      }
    },
    [onColumnResize],
  );

  const handleColumnVisibilityToggle = useCallback(
    (columnId: string) => {
      // Calculate new columns with visibility toggled
      const newColumns = effectiveColumns.map((col) =>
        col.id === columnId ? { ...col, visible: !col.visible } : col,
      );

      // Only update internal state if no external callback provided
      if (!onColumnReorder) {
        setColumns(newColumns);
      }

      onColumnVisibilityChange?.(newColumns);
    },
    [onColumnVisibilityChange, onColumnReorder, effectiveColumns],
  );

  // Handle sorting for a specific column
  const handleSort = useCallback(
    (columnId: string, direction: SortDirection) => {
      const newSortConfig = [...effectiveSortConfig];
      const existingIndex = newSortConfig.findIndex(
        (config) => config.columnId === columnId,
      );

      if (existingIndex !== -1) {
        // Update existing sort
        newSortConfig[existingIndex] = { columnId, direction };
      } else {
        // Add new sort
        newSortConfig.push({ columnId, direction });
      }

      if (onSort) {
        // Use external state management
        onSort(newSortConfig);
      } else {
        // Use internal state management
        setInternalSortConfig(newSortConfig);
      }
    },
    [effectiveSortConfig, onSort],
  );

  // Remove sorting for a specific column
  const handleRemoveSort = useCallback(
    (columnId: string) => {
      const newSortConfig = effectiveSortConfig.filter(
        (config) => config.columnId !== columnId,
      );

      if (onSort) {
        // Use external state management
        onSort(newSortConfig);
      } else {
        // Use internal state management
        setInternalSortConfig(newSortConfig);
      }
    },
    [effectiveSortConfig, onSort],
  );

  const visibleColumns = effectiveColumns
    .filter((col) => col.visible)
    .sort((a, b) => {
      // Keep non-draggable columns at the beginning
      if (!a.draggable && b.draggable) return -1;
      if (a.draggable && !b.draggable) return 1;
      return 0;
    });
  const draggableColumns = visibleColumns.filter((col) => col.draggable);

  // Calculate sticky left offsets for locked columns
  const lockedColumnLeftOffsets = React.useMemo(() => {
    const offsets: number[] = [];
    let currentOffset = 0;

    visibleColumns.forEach((column, index) => {
      if (column.locked) {
        offsets[index] = currentOffset;
        currentOffset += column.width;
      } else {
        offsets[index] = 0; // Non-locked columns don't need offset
      }
    });

    return offsets;
  }, [visibleColumns]);

  // Scroll to focused column when focusColumnId changes
  useEffect(() => {
    if (focusColumnId && tableContainerRef.current) {
      const focusColumn = visibleColumns.find(
        (col) => col.id === focusColumnId,
      );

      if (focusColumn) {
        const focusColumnIndex = visibleColumns.findIndex(
          (col) => col.id === focusColumnId,
        );

        // Calculate the left position of the focused column
        let leftPosition = 0;
        for (let i = 0; i < focusColumnIndex; i++) {
          leftPosition += visibleColumns[i].width;
        }

        // Calculate locked columns width
        const lockedColumnsWidth = visibleColumns
          .filter((col) => col.locked)
          .reduce((sum, col) => sum + col.width, 0);

        // Calculate target scroll position
        let targetScrollLeft;

        if (focusColumn.locked) {
          targetScrollLeft = Math.max(0, leftPosition);
        } else {
          targetScrollLeft = Math.max(0, leftPosition - lockedColumnsWidth);
        }

        // Always scroll to the target position when focusColumnId changes
        tableContainerRef.current.scrollTo({
          left: targetScrollLeft,
          behavior: focusScrollBehavior,
        });
      }
    }
  }, [focusColumnId]);

  // Helper function to get sort icon for a specific column
  const getSortIconForColumn = (columnId: string): React.ReactNode => {
    return sortIcons?.find((item) => item.columnId === columnId)?.icon || null;
  };

  // Generate menu items for a specific column
  const getColumnMenuItems = useCallback(
    (column: Column<T>): MenuItemProps[] => {
      const currentSort = effectiveSortConfig.find(
        (config) => config.columnId === column.id,
      );
      const menuItems: MenuItemProps[] = [];

      // Add sorting options if column is sortable
      if (column.sortable !== false) {
        menuItems.push(
          {
            id: "sort-asc",
            label: menuLabels.sortAscending || "",
            onClick: () => {
              if (currentSort?.direction === "ASC") {
                // Remove sort if already sorting ascending
                handleRemoveSort(column.id);
              } else {
                // Apply ascending sort
                handleSort(column.id, "ASC");
              }
            },
            icon: {
              start: <SortAscendingIcon />,
            },
            activeBehavior:
              currentSort?.direction === "ASC" ? "bg-primary-background" : "",
          },
          {
            id: "sort-desc",
            label: menuLabels.sortDescending || "",
            onClick: () => {
              if (currentSort?.direction === "DESC") {
                // Remove sort if already sorting descending
                handleRemoveSort(column.id);
              } else {
                // Apply descending sort
                handleSort(column.id, "DESC");
              }
            },
            icon: {
              start: <SortDescendingIcon />,
            },
            activeBehavior:
              currentSort?.direction === "DESC" ? "bg-primary-background" : "",
          },
        );
      }

      // Add hide field option (only if this column is not the row drag column)
      if (column.id !== rowDragColumn) {
        menuItems.push({
          id: "hide-field",
          label: menuLabels.hideField || "",
          onClick: () => handleColumnVisibilityToggle(column.id),
          icon: {
            start: <HideIcon />,
          },
        });
      }

      return menuItems;
    },
    [
      effectiveSortConfig,
      handleSort,
      handleRemoveSort,
      handleColumnVisibilityToggle,
      menuLabels,
      rowDragColumn,
    ],
  );

  const columnVisibilityMenuItems: MultiSelectOptionMenuItemProps[] =
    effectiveColumns
      .filter((column) => column.id !== rowDragColumn)
      .map((column) => ({
        id: `toggle-${column.id}`,
        content: (
          <div
            className="flex w-full items-center gap-3"
            onClick={(e) => {
              const target = e.target as HTMLElement;
              const isCheckboxClick =
                target.getAttribute("role") === "checkbox" ||
                target.closest('[role="checkbox"]');

              if (!isCheckboxClick) {
                e.stopPropagation();
                handleColumnVisibilityToggle(column.id);
              }
            }}
          >
            <Checkbox
              checked={column.visible}
              onChange={() => handleColumnVisibilityToggle(column.id)}
            />
            <span className="text-sm font-normal">{column.title}</span>
          </div>
        ),
        onClick: () => {},
        activeBehavior: column.visible ? "bg-primary-background" : "",
      }));

  const totalTableWidth =
    visibleColumns.reduce((sum, col) => sum + col.width, 0) +
    (showColumnVisibilityToggle ? 25 : 0); // +25 for the plus icon column if enabled

  // Calculate total table height including header and all visible rows
  const calculateTotalTableHeight = () => {
    const headerHeight = measuredHeaderHeight;
    const rowHeight = 60;
    const groupHeaderHeight = 60;

    let totalHeight = headerHeight;

    if (hasGroups) {
      // Calculate height for grouped tables
      groupedData.forEach((group, index) => {
        const groupKey =
          group.groupId !== undefined
            ? `group-${group.groupId}`
            : `group-${index}`;
        totalHeight += groupHeaderHeight; // Group header
        const isCollapsed = effectiveCollapsedGroups[groupKey] || false;
        if (!isCollapsed) {
          totalHeight += (group.items?.length || 0) * rowHeight; // Group tasks
        }
      });
    } else {
      // Calculate height for non-grouped tables
      totalHeight += (items?.length || 0) * rowHeight;
    }

    return totalHeight;
  };

  const totalTableHeight = calculateTotalTableHeight();

  return (
    <div
      ref={tableContainerRef}
      className={`h-full overflow-auto ${CONTAINER_CORNER_CLASSES[isRounded ? "rounded" : "square"]} ${
        isVerticalScrollbarHidden
          ? `[&::-webkit-scrollbar-thumb]:bg-disabled-text [&::-webkit-scrollbar-track]:bg-secondary-accent [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar]:w-0 [&::-webkit-scrollbar-thumb]:rounded-lg ${SCROLLBAR_TRACK_CORNER_CLASSES[isRounded ? "rounded" : "square"]}`
          : ""
      }`}
      onScroll={handleScroll}
      aria-busy={isLoadingMore}
    >
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        measuring={measuring}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <table
          className="border-secondary-accent border-separate border-spacing-0 border-r"
          style={{
            width: `${totalTableWidth}px`,
            tableLayout: "fixed",
            minWidth: `${totalTableWidth}px`,
          }}
          role="grid"
        >
          <thead ref={theadRef} className="sticky top-0 z-20">
            <tr>
              <SortableContext
                items={draggableColumns.map((col) => col.id)}
                strategy={horizontalListSortingStrategy}
              >
                {visibleColumns.map((column, index) => (
                  <SortableHeader<T>
                    key={column.id}
                    column={column}
                    columnIndex={index}
                    onResize={handleColumnResize}
                    isLast={
                      !showColumnVisibilityToggle &&
                      index === visibleColumns.length - 1
                    }
                    menuItems={getColumnMenuItems(column)}
                    overId={overId}
                    activeId={activeId}
                    dragType={dragType}
                    dragDirection={dragDirection}
                    getKebabMenuAriaLabel={getKebabMenuAriaLabel}
                    tableHeight={totalTableHeight}
                    sortIcon={getSortIconForColumn(column.id)}
                    openKebabMenuId={openKebabMenuId}
                    onKebabMenuToggle={handleKebabMenuToggle}
                    showKebabMenu={showKebabMenu}
                    disableColumnDragging={disableColumnDragging}
                    stickyLeftOffset={lockedColumnLeftOffsets[index]}
                    tableHeaderClass={tableHeaderClassName}
                    tableHeaderHeightClass={tableHeaderHeightClassName}
                  />
                ))}
                {/* Column visibility toggle header */}
                {showColumnVisibilityToggle && (
                  <th className="bg-tertiary-background border-secondary-accent text-secondary-text sticky right-0 z-10 w-[25px] border-b border-l-[2px]">
                    <div className="flex items-center justify-center py-[14px]">
                      <MultiSelectOptionMenu
                        id="column-visibility-menu"
                        position="bottom-right"
                        icon={<CirclePlusIcon />}
                        anchorButton={{
                          "aria-label": "Toggle column visibility",
                        }}
                        menuItems={columnVisibilityMenuItems}
                        className={{
                          multiSelectOptionMenu: {
                            wrapper: "max-h-[250px] shadow-lg",
                            container: "overflow-y-auto",
                            menuItem: {
                              container: "body3",
                            },
                          },
                        }}
                      />
                    </div>
                  </th>
                )}
              </SortableContext>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 ? (
              <tr>
                <td
                  colSpan={
                    visibleColumns.length + (showColumnVisibilityToggle ? 1 : 0)
                  }
                  className="relative p-0"
                >
                  <div className="sticky right-0 left-0 max-w-screen overflow-hidden">
                    <EmptyDataView
                      title={emptyStateTitle || ""}
                      description={emptyStateDescription || ""}
                    />
                  </div>
                </td>
              </tr>
            ) : hasGroups ? (
              // Render grouped tasks
              groupedData.map((group, groupIndex) => {
                const groupKey =
                  group.groupId !== undefined
                    ? `group-${group.groupId}`
                    : `group-${groupIndex}`;
                const isCollapsed = effectiveCollapsedGroups[groupKey] || false;

                return (
                  <React.Fragment key={groupKey}>
                    {/* Group Header Row */}
                    {groupHeaderData && groupHeaderData[groupKey] ? (
                      // Render individual cells when custom data is provided
                      <tr className={`h-[60px] ${customGroupHeaderClassName}`}>
                        {(() => {
                          const renderedColumns = new Set<string>();
                          const elements: React.ReactNode[] = [];

                          for (
                            let index = 0;
                            index < visibleColumns.length;
                            index++
                          ) {
                            const column = visibleColumns[index];
                            if (renderedColumns.has(column.id)) continue;

                            const isFirstColumn = index === 0;
                            const stickyLeftOffset =
                              lockedColumnLeftOffsets[index];
                            const headerData = groupHeaderData[groupKey];

                            // --- 1️. Detect if this column is part of a span ---
                            let spanColumns = [column.id];
                            let spanContent = headerData[column.id];

                            // Instead of scanning all entries, prefilter those with commas
                            const spanEntry = Object.entries(headerData).find(
                              ([key]) => {
                                if (!key.includes(",")) return false;
                                const cols = key
                                  .split(",")
                                  .map((id) => id.trim());
                                return cols.includes(column.id);
                              },
                            );

                            if (spanEntry) {
                              const [key, value] = spanEntry;
                              spanColumns = key
                                .split(",")
                                .map((id) => id.trim());
                              spanContent = value;
                            }

                            // --- 2. Filter visible span columns & compute total width ---
                            const visibleSpanCols = spanColumns.filter(
                              (colId) =>
                                visibleColumns.some((col) => col.id === colId),
                            );
                            const colSpan = visibleSpanCols.length;
                            visibleSpanCols.forEach((colId) =>
                              renderedColumns.add(colId),
                            );

                            // --- 3. Compute styles ---
                            const isLocked = column.locked;
                            const tdStyle = {
                              left: isLocked
                                ? `${stickyLeftOffset}px`
                                : undefined,
                            };

                            // --- 4. Render cell ---
                            elements.push(
                              <td
                                key={column.id}
                                colSpan={colSpan}
                                className={[
                                  `border-secondary-accent cursor-default border-b px-3 ${customGroupHeaderClassName}`,
                                  index !== visibleColumns.length - 1 &&
                                  colSpan === 1
                                    ? "border-r"
                                    : "",
                                  isLocked
                                    ? "sticky z-10 border-r-[3px] bg-white"
                                    : "",
                                ].join(" ")}
                                style={tdStyle}
                                {...(focusableCells &&
                                  !isFirstColumn && { tabIndex: 0 })}
                              >
                                {isFirstColumn ? (
                                  <div
                                    className="flex cursor-pointer items-center gap-2"
                                    onClick={() => handleGroupToggle(groupKey)}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={
                                      isCollapsed
                                        ? expandGroupAriaLabel
                                        : collapseGroupAriaLabel
                                    }
                                    aria-expanded={!isCollapsed}
                                    onKeyDown={(e) =>
                                      handleGroupToggleKeyDown(e, groupKey)
                                    }
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="hover:bg-tertiary-background flex h-6 w-6 items-center justify-center rounded transition-colors"
                                    >
                                      <ChevronDownIcon
                                        className={`h-4 w-4 transition-transform ${!isCollapsed ? "-rotate-180" : ""}`}
                                      />
                                    </span>
                                    <div className="min-w-0 text-sm select-none">
                                      {spanContent || group.groupHeader}
                                    </div>
                                  </div>
                                ) : (
                                  <div className="text-secondary-text min-w-0 text-sm">
                                    {spanContent || ""}
                                  </div>
                                )}
                              </td>,
                            );
                          }

                          return elements;
                        })()}
                        {/* Column visibility toggle cell for group header */}
                        {showColumnVisibilityToggle && (
                          <td
                            className="border-secondary-accent sticky right-0 z-10 w-[25px] border-b border-l-[1px] bg-white"
                            role="presentation"
                          ></td>
                        )}
                      </tr>
                    ) : (
                      // Render spanned row when no custom data is provided (original behavior)
                      <tr className="h-[60px]">
                        <td
                          colSpan={
                            visibleColumns.length +
                            (showColumnVisibilityToggle ? 1 : 0)
                          }
                          className="border-secondary-accent border-b px-3"
                        >
                          <div className="flex items-center gap-2">
                            <IconButton
                              onClick={() => handleGroupToggle(groupKey)}
                              className="hover:bg-tertiary-background flex h-6 w-6 cursor-pointer items-center justify-center rounded transition-colors"
                              aria-label={
                                isCollapsed
                                  ? expandGroupAriaLabel
                                  : collapseGroupAriaLabel
                              }
                              icon={
                                <ChevronDownIcon
                                  className={`h-1 w-1 transition-transform ${
                                    !isCollapsed ? "-rotate-180" : ""
                                  }`}
                                />
                              }
                            />
                            {group.groupHeader}
                          </div>
                        </td>
                      </tr>
                    )}
                    {/* Group Tasks */}
                    {!isCollapsed && (
                      <SortableContext
                        items={group.items.map((task: T) => task.id)}
                        strategy={verticalListSortingStrategy}
                      >
                        {group.items.map((task: T) => (
                          <SortableRow<T>
                            key={task.id}
                            task={task}
                            columns={visibleColumns}
                            showColumnVisibilityToggle={
                              showColumnVisibilityToggle
                            }
                            rowDragColumn={rowDragColumn}
                            overId={overId}
                            activeId={activeId}
                            dragType={dragType}
                            dragDirection={dragDirection}
                            isDraggingBetweenGroups={isDraggingBetweenGroups}
                            lockedColumnLeftOffsets={lockedColumnLeftOffsets}
                            colSpans={rowColSpans?.[task.id]}
                            rowSpans={rowRowSpans?.[task.id]}
                            focusableCells={focusableCells}
                          />
                        ))}
                      </SortableContext>
                    )}
                  </React.Fragment>
                );
              })
            ) : (
              // Render ungrouped tasks
              <SortableContext
                items={items.map((task) => task.id)}
                strategy={verticalListSortingStrategy}
              >
                {items.map((task) => (
                  <SortableRow<T>
                    key={task.id}
                    task={task}
                    columns={visibleColumns}
                    showColumnVisibilityToggle={showColumnVisibilityToggle}
                    rowDragColumn={rowDragColumn}
                    overId={overId}
                    activeId={activeId}
                    dragType={dragType}
                    dragDirection={dragDirection}
                    isDraggingBetweenGroups={isDraggingBetweenGroups}
                    lockedColumnLeftOffsets={lockedColumnLeftOffsets}
                    colSpans={rowColSpans?.[task.id]}
                    rowSpans={rowRowSpans?.[task.id]}
                    focusableCells={focusableCells}
                  />
                ))}
              </SortableContext>
            )}
            {/* Infinite scroll loading indicator */}
            <InfiniteScrollLoader
              hasMore={hasMore}
              isLoadingMore={isLoadingMore}
              visibleColumnsCount={visibleColumns.length}
              showColumnVisibilityToggle={showColumnVisibilityToggle}
              infiniteScrollLoadingMessage={infiniteScrollLoadingMessage}
              loaderVariant={loaderVariant}
            />
          </tbody>
        </table>
      </DndContext>
    </div>
  );
};

export default ListTable;
