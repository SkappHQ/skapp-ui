import React, { useRef, useCallback, useState, useEffect } from "react";
import {
  EmptyStateConfig,
  EmptyStateType,
  TableColumn,
  TableRowType,
  TableVariant,
} from "../types";
import DesktopView from "./DesktopView";
import MobileView from "./MobileView";

export interface TableProps<T extends TableRowType> {
  columns: TableColumn<T>[];
  data: T[];
  onLoadMore?: () => Promise<void> | void;
  hasMore?: boolean;
  isLoading?: boolean;
  className?: string;
  infiniteScrollLoadingMessage?: string;
  tableAriaLabel?: string;
  tableAriaDescription?: string;
  height?: string;
  scrollThreshold?: number;
  emptyStateType?: EmptyStateType;
  noDataState?: EmptyStateConfig;
  noSearchResultsState?: EmptyStateConfig;
  customSkeletonLoader?: React.ReactNode;
  onRowClick?: (row: T, index: number) => void;
  generateRowAriaLabel?: (
    row: T,
    index: number,
    columns: TableColumn<T>[],
  ) => string;
  variant?: TableVariant;
}

function Table<T extends TableRowType>({
  columns,
  data,
  onLoadMore,
  hasMore = false,
  isLoading = false,
  className = "",
  infiniteScrollLoadingMessage = "",
  tableAriaLabel = "",
  tableAriaDescription,
  height = "33.5625rem",
  scrollThreshold = 0.8,
  emptyStateType = "no-data",
  noDataState,
  noSearchResultsState,
  customSkeletonLoader,
  onRowClick,
  generateRowAriaLabel,
  variant = TableVariant.DEFAULT,
}: TableProps<T>) {
  const tableRef = useRef<HTMLDivElement>(null);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Infinite scroll handler
  const handleScrollLogic = useCallback(
    async (scrollTop: number, scrollHeight: number, clientHeight: number) => {
      if (!onLoadMore || isLoadingMore || !hasMore) return;

      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;

      // Load more when scrolled to the specified threshold of the content
      if (scrollPercentage > scrollThreshold) {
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

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      const activeElement = document.activeElement as HTMLElement;

      // Only handle if we're within the table
      if (!tableRef.current?.contains(activeElement)) return;

      const focusableRows = Array.from(
        tableRef.current.querySelectorAll(
          '[role="row"][tabindex="0"], tr[tabindex="0"], div[tabindex="0"]',
        ),
      ) as HTMLElement[];

      const currentIndex = focusableRows.indexOf(activeElement);

      if (currentIndex === -1) return;

      switch (event.key) {
        case "ArrowDown": {
          event.preventDefault();
          const nextRow = focusableRows[currentIndex + 1];
          if (nextRow) {
            nextRow.focus();
          }
          break;
        }
        case "ArrowUp": {
          event.preventDefault();
          const prevRow = focusableRows[currentIndex - 1];
          if (prevRow) {
            prevRow.focus();
          }
          break;
        }
        case "Home": {
          event.preventDefault();
          if (focusableRows[0]) {
            focusableRows[0].focus();
          }
          break;
        }
        case "End": {
          event.preventDefault();
          const lastRow = focusableRows[focusableRows.length - 1];
          if (lastRow) {
            lastRow.focus();
          }
          break;
        }
        case "Enter":
        case " ": {
          if (onRowClick) {
            event.preventDefault();
            const rowElement = activeElement.closest(
              "[data-row-index]",
            ) as HTMLElement;
            if (rowElement) {
              const rowIndex = parseInt(
                rowElement.getAttribute("data-row-index") || "0",
                10,
              );
              const row = data[rowIndex];
              if (row) {
                onRowClick(row, rowIndex);
              }
            }
          }
          break;
        }
      }
    },
    [onRowClick, data],
  );

  // Scroll handler wrapper
  const handleScroll = useCallback(async () => {
    if (!tableRef.current) return;

    const { scrollTop, scrollHeight, clientHeight } = tableRef.current;
    await handleScrollLogic(scrollTop, scrollHeight, clientHeight);
  }, [handleScrollLogic]);

  // Render cell content
  const renderCellContent = useCallback(
    (column: TableColumn<T>, row: T, index: number) => {
      const value = row[column.key as keyof T];

      if (column.render) {
        return column.render(value, row, index);
      }

      return value?.toString() || "";
    },
    [],
  );

  return (
    <div
      className={`flex w-full flex-col overflow-hidden rounded-xl ${
        variant === TableVariant.CARD ? "bg-transparent" : "bg-gray-100"
      } ${className}`}
      style={{
        height: height,
      }}
      role="region"
      aria-labelledby={tableAriaLabel ? "table-label" : undefined}
      aria-describedby={tableAriaDescription ? "table-description" : undefined}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {tableAriaLabel && (
        <div id="table-label" className="sr-only" aria-hidden="false">
          {tableAriaLabel}
        </div>
      )}
      {tableAriaDescription && (
        <div id="table-description" className="sr-only" aria-hidden="false">
          {tableAriaDescription}
        </div>
      )}

      <div
        ref={tableRef}
        className={`table-custom-scroll w-full flex-1 ${
          (data.length === 0 && !isLoading) ||
          (isLoading && data.length === 0 && customSkeletonLoader)
            ? "overflow-hidden"
            : "overflow-y-auto"
        }`}
        onScroll={handleScroll}
        aria-busy={isLoading || isLoadingMore}
        tabIndex={-1}
      >
        {/* Show custom skeleton loader for initial loading */}
        {isLoading && data.length === 0 && customSkeletonLoader ? (
          customSkeletonLoader
        ) : (
          <>
            {isMobile ? (
              <MobileView
                columns={columns}
                rows={data}
                loading={isLoading}
                isLoadingMore={isLoadingMore}
                loadingMessage={infiniteScrollLoadingMessage}
                emptyStateType={emptyStateType}
                noDataState={noDataState}
                noSearchResultsState={noSearchResultsState}
                renderCellContent={renderCellContent}
                onRowClick={onRowClick}
                rowAriaLabel={generateRowAriaLabel}
                ariaLabel={tableAriaLabel}
                ariaDescription={tableAriaDescription}
                variant={variant}
              />
            ) : (
              <DesktopView
                columns={columns}
                rows={data}
                isLoading={isLoading}
                isLoadingMore={isLoadingMore}
                loadingMessage={infiniteScrollLoadingMessage}
                emptyStateType={emptyStateType}
                noDataState={noDataState}
                noSearchResultsState={noSearchResultsState}
                renderCellContent={renderCellContent}
                onRowClick={onRowClick}
                rowAriaLabel={generateRowAriaLabel}
                ariaLabel={tableAriaLabel}
                ariaDescription={tableAriaDescription}
                variant={variant}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Table;
