import React, { FC, UIEvent, useCallback } from "react";

import { PageSizeSelector } from "../../molecules/PageSizeSelector";
import { Pagination } from "../../molecules/Pagination";
import TableBody from "./TableBody";
import TableHead from "./TableHead";
import TableSkeleton from "./TableSkeleton";
import { TableV2Props, TableV2Variant } from "./types";

const CONTAINER_VARIANT_CLASS_NAMES: Record<TableV2Variant, string> = {
  default: "border-secondary-accent rounded-xl border",
  list: "",
};

const FULL_HEIGHT_CLASS_NAME = "min-h-0 flex-1";

const TableV2: FC<TableV2Props> = ({
  tableName,
  ariaLabel,
  variant = "default",
  headers,
  rows,
  isLoading,
  loader,
  emptyState,
  skeletonRows = 4,
  onRowClick,
  className = "",
  height,
  isFullHeight = false,
  hasMore,
  isFetchingNextPage,
  onLoadMore,
  scrollThreshold = 0.8,
  totalPages,
  currentPage,
  onPageChange,
  pageSizeSelector,
}) => {
  const isList = variant === "list";

  const handleScroll = useCallback(
    (event: UIEvent<HTMLDivElement>): void => {
      if (!onLoadMore || !hasMore || isFetchingNextPage || isLoading) return;

      const element = event.currentTarget;
      const scrolled = element.scrollTop + element.clientHeight;
      if (scrolled >= element.scrollHeight * scrollThreshold) {
        onLoadMore();
      }
    },
    [onLoadMore, hasMore, isFetchingNextPage, isLoading, scrollThreshold],
  );

  const fullHeightClassName = isFullHeight ? FULL_HEIGHT_CLASS_NAME : "";

  const containerClassName = `w-full overflow-auto ${CONTAINER_VARIANT_CLASS_NAMES[variant]} ${fullHeightClassName} ${className}`;

  const isPaginationVisible =
    totalPages !== undefined &&
    totalPages > 1 &&
    currentPage !== undefined &&
    onPageChange !== undefined;

  const isPageSizeVisible =
    pageSizeSelector !== undefined && pageSizeSelector.options.length > 0;

  return (
    <div className={`flex flex-col ${fullHeightClassName}`} tabIndex={0}>
      <div
        aria-label={ariaLabel?.regionAriaLabel ?? tableName}
        className={containerClassName}
        style={height ? { maxHeight: height } : undefined}
        onScroll={onLoadMore ? handleScroll : undefined}
      >
        <table
          className={`w-full table-fixed ${
            isList ? "border-separate border-spacing-y-2" : "border-collapse"
          }`}
          role="table"
          aria-label={tableName}
        >
          <TableHead headers={headers} variant={variant} />
          <TableBody
            headers={headers}
            rows={rows}
            isLoading={isLoading}
            loader={loader ?? <TableSkeleton rows={skeletonRows} />}
            emptyState={emptyState}
            isFetchingNextPage={isFetchingNextPage}
            onRowClick={onRowClick}
            variant={variant}
          />
        </table>
      </div>

      {(isPaginationVisible || isPageSizeVisible) && (
        <div className="flex items-center justify-between gap-4 py-2">
          <div>
            {isPageSizeVisible && (
              <PageSizeSelector
                ariaLabel={ariaLabel?.pageSizeAriaLabel}
                {...pageSizeSelector}
              />
            )}
          </div>

          {isPaginationVisible && (
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              onChange={onPageChange}
              ariaLabel={ariaLabel?.paginationAriaLabel}
              previousPageLabel={ariaLabel?.previousPageLabel}
              nextPageLabel={ariaLabel?.nextPageLabel}
              getPageAriaLabel={ariaLabel?.getPageAriaLabel}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default TableV2;
