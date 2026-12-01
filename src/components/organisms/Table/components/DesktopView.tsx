import React from "react";
import {
  TableColumn,
  TableRowType,
  EmptyStateConfig,
  EmptyStateType,
  TableVariant,
} from "../types";
import TableHeader from "./TableHeader";
import TableRow from "./TableRow";
import EmptyState from "./EmptyState";
import LoadingIndicator from "./LoadingIndicator";
import { calculateFlexStyle } from "./Utils/calculateFlexStyles";
import { hasVisibleHeader } from "./Utils/headerUtils";

interface DesktopViewProps<T extends TableRowType> {
  columns: TableColumn<T>[];
  rows: T[];
  isLoading?: boolean;
  isLoadingMore?: boolean;
  loadingMessage: string;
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

function DesktopView<T extends TableRowType>({
  columns,
  rows,
  isLoading = false,
  isLoadingMore = false,
  loadingMessage,
  emptyStateType = "no-data",
  noDataState,
  noSearchResultsState,
  renderCellContent,
  onRowClick,
  rowAriaLabel,
  ariaLabel,
  ariaDescription,
  variant = TableVariant.DEFAULT,
}: DesktopViewProps<T>) {
  const renderRows = () =>
    rows.map((row, index) => (
      <TableRow
        key={row.id}
        row={row}
        index={index}
        columns={columns}
        renderCellContent={renderCellContent}
        onRowClick={onRowClick}
        rowAriaLabel={rowAriaLabel}
        variant={variant}
      />
    ));

  const renderLoadingIndicator = () => {
    if (!(isLoading || isLoadingMore)) return null;

    const loadingComponent = (
      <LoadingIndicator
        loadingMessage={loadingMessage}
        isMobile={false}
        colSpan={columns.length}
      />
    );

    return variant === TableVariant.CARD ? (
      <div className="flex items-center justify-center py-8">
        {loadingComponent}
      </div>
    ) : (
      loadingComponent
    );
  };

  if (variant === TableVariant.CARD) {
    return (
      <div className="space-y-3">
        {/* Card variant header - using flex layout to match row layout with sticky positioning */}
        <div className="sticky top-0 z-20 mb-4 flex min-w-0 bg-gray-100 px-4 py-4">
          {columns.map((column) => {
            return (
              <div
                key={`header-${column.key.toString()}`}
                className={`body2 text-secondary-text flex items-center px-0 leading-none tracking-wide ${column.className || ""}`}
                style={calculateFlexStyle(column, variant)}
              >
                {column.header}
                {!hasVisibleHeader(column) &&
                  column.columnAriaLabel && (
                    <span className="sr-only">{column.columnAriaLabel}</span>
                  )}
              </div>
            );
          })}
        </div>

        {rows.length === 0 && !isLoading ? (
          <div className="flex h-[480px] flex-col items-center justify-center gap-6 py-8">
            <EmptyState
              emptyStateType={emptyStateType}
              noDataState={noDataState}
              noSearchResultsState={noSearchResultsState}
            />
          </div>
        ) : (
          <>
            {renderRows()}
            {renderLoadingIndicator()}
          </>
        )}
      </div>
    );
  } else {
    // Default table layout
    return (
      <table
        className="w-full table-fixed rounded-xl"
        role="table"
        aria-labelledby={ariaLabel}
        aria-describedby={ariaDescription}
        aria-rowcount={rows.length}
        aria-colcount={columns.length}
      >
        <TableHeader columns={columns} />

        <tbody aria-live="polite" aria-busy={isLoadingMore}>
          {rows.length === 0 && !isLoading ? (
            <tr role="row">
              <td
                colSpan={columns.length}
                className="text-center"
                role="gridcell"
              >
                <div className="flex h-[480px] flex-col items-center justify-center gap-6 py-8">
                  <EmptyState
                    emptyStateType={emptyStateType}
                    noDataState={noDataState}
                    noSearchResultsState={noSearchResultsState}
                  />
                </div>
              </td>
            </tr>
          ) : (
            renderRows()
          )}

          {(isLoading || isLoadingMore) && renderLoadingIndicator()}
        </tbody>
      </table>
    );
  }
}

export default DesktopView;
