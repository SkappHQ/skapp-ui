import React from "react";
import {
  TableColumn,
  TableRowType,
  EmptyStateConfig,
  EmptyStateType,
  TableVariant,
} from "../types";
import MobileCard from "./MobileCard";
import EmptyState from "./EmptyState";
import LoadingIndicator from "./LoadingIndicator";

interface MobileViewProps<T extends TableRowType> {
  columns: TableColumn<T>[];
  rows: T[];
  loading?: boolean;
  isLoadingMore?: boolean;
  loadingMessage?: string;
  emptyStateType?: EmptyStateType;
  noDataState?: EmptyStateConfig;
  noSearchResultsState?: EmptyStateConfig;
  renderCellContent: (
    column: TableColumn<T>,
    row: T,
    index: number,
  ) => React.ReactNode;
  onRowClick?: (row: T, index: number) => void;
  rowAriaLabel?: (row: T, index: number, columns: TableColumn<T>[]) => string;
  ariaLabel?: string;
  ariaDescription?: string;
  variant?: TableVariant;
}

function MobileView<T extends TableRowType>({
  columns,
  rows,
  loading = false,
  isLoadingMore = false,
  loadingMessage = "",
  emptyStateType = "no-data",
  noDataState,
  noSearchResultsState,
  renderCellContent,
  onRowClick,
  rowAriaLabel,
  ariaLabel,
  ariaDescription,
  variant = TableVariant.DEFAULT,
}: MobileViewProps<T>) {
  return (
    <div
      className={"space-y-3 p-4"}
      role="grid"
      aria-labelledby={ariaLabel ? "table-label" : undefined}
      aria-describedby={ariaDescription ? "table-description" : undefined}
      aria-rowcount={rows.length}
      aria-colcount={columns.length}
    >
      {rows.length === 0 && !loading ? (
        <div className="flex h-[480px] flex-col items-center justify-center gap-6 py-8">
          <EmptyState
            emptyStateType={emptyStateType}
            noDataState={noDataState}
            noSearchResultsState={noSearchResultsState}
          />
        </div>
      ) : (
        rows.map((row, index) => (
          <MobileCard
            key={row.id}
            row={row}
            index={index}
            columns={columns}
            renderCellContent={renderCellContent}
            onRowClick={onRowClick}
            rowAriaLabel={rowAriaLabel}
            variant={variant}
          />
        ))
      )}

      {(loading || isLoadingMore) && (
        <LoadingIndicator loadingMessage={loadingMessage} isMobile={true} />
      )}
    </div>
  );
}

export default MobileView;
