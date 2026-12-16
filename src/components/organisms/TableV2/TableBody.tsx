import React, { FC, KeyboardEvent, ReactNode } from "react";

import {
  GridColumnAlign,
  GridHeader,
  GridRow,
  TableEmptyStateConfig,
  TableV2RowHighlight,
  TableV2Variant,
} from "./types";
import TableEmptyState from "./TableEmptyState";

const alignTextClass = (align?: GridColumnAlign): string => {
  if (align === "right") return "text-right";
  if (align === "center") return "text-center";
  return "text-left";
};

const listCellClass =
  "border-secondary-accent border-y first:border-l last:border-r first:rounded-l-sm last:rounded-r-sm";

const highlightBackgroundClass: Record<TableV2RowHighlight, string> = {
  [TableV2RowHighlight.AMBER]: "bg-semantic-amber-background",
  [TableV2RowHighlight.RED]: "bg-semantic-red-background",
};

/**
 * @param isList - Whether the grid is in the `list` variant
 * @param isClickable - Whether the row responds to clicks
 * @param highlight - Background colour that marks the row
 */
const rowClassName = (
  isList: boolean,
  isClickable: boolean,
  highlight?: TableV2RowHighlight,
): string => {
  if (isList) {
    if (isClickable) return "group cursor-pointer";
    return "group";
  }

  if (highlight) {
    const highlightRowClass = `border-secondary-accent border-y ${highlightBackgroundClass[highlight]}`;
    if (isClickable) return `${highlightRowClass} cursor-pointer`;
    return highlightRowClass;
  }

  if (isClickable) {
    return "border-secondary-accent hover:bg-secondary-background cursor-pointer border-y";
  }
  return "border-secondary-accent border-y";
};

/**
 * @param isClickable - Whether the row responds to clicks
 * @param highlight - Background colour that marks the row
 */
const listCellBackgroundClass = (
  isClickable: boolean,
  highlight?: TableV2RowHighlight,
): string => {
  if (highlight) return highlightBackgroundClass[highlight];
  if (isClickable) return "bg-white group-hover:bg-secondary-background";
  return "bg-white";
};

interface Props {
  headers: GridHeader[];
  rows: GridRow[];
  isLoading?: boolean;
  loader?: ReactNode;
  emptyState?: TableEmptyStateConfig;
  isFetchingNextPage?: boolean;
  onRowClick?: (row: GridRow, id: string | number) => void;
  variant?: TableV2Variant;
}

/**
 * Renders the grid's `<tbody>`: the loader while loading, rows once loaded,
 * or the built-in empty state when there are none.
 *
 * @param headers - Column definitions for the grid
 * @param rows - Row data for the grid
 * @param isLoading - Shows `loader` instead of rows
 * @param loader - Node rendered in place of rows while `isLoading`
 * @param emptyState - Content for the built-in empty state, shown when `rows` is empty
 * @param isFetchingNextPage - Marks the body as busy while the next page is fetched
 * @param onRowClick - Called when a row is clicked or activated via keyboard. Receives the row and its `id`
 * @param variant - Visual style of the grid. `list` renders each row as a separate card
 */
const TableBody: FC<Props> = ({
  headers,
  rows,
  isLoading,
  loader,
  emptyState,
  isFetchingNextPage,
  onRowClick,
  variant = "default",
}) => {
  const colSpan = headers.length;
  const isList = variant === "list";

  const handleKeyDown = (
    event: KeyboardEvent<HTMLTableRowElement>,
    row: GridRow,
  ): void => {
    if (!onRowClick) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onRowClick(row, row.id);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      (event.currentTarget.previousElementSibling as HTMLElement)?.focus();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      (event.currentTarget.nextElementSibling as HTMLElement)?.focus();
    }
  };

  return (
    <tbody aria-live="polite" aria-busy={isLoading || isFetchingNextPage}>
      {isLoading ? (
        <tr role="row">
          <td colSpan={colSpan} className="p-0">
            {loader}
          </td>
        </tr>
      ) : rows.length ? (
        rows.map((row) => (
          <tr
            key={row.id}
            role="row"
            aria-label={row.ariaLabel}
            tabIndex={0}
            onClick={onRowClick ? () => onRowClick(row, row.id) : undefined}
            onKeyDown={(event) => handleKeyDown(event, row)}
            className={rowClassName(isList, Boolean(onRowClick), row.highlight)}
          >
            {headers.map((header, colIndex) => (
              <td
                key={header.id}
                role="gridcell"
                aria-colindex={colIndex + 1}
                className={`px-4 py-3 align-middle ${alignTextClass(
                  header.align,
                )} ${
                  isList
                    ? `${listCellClass} transition-colors ${listCellBackgroundClass(
                        Boolean(onRowClick),
                        row.highlight,
                      )}`
                    : ""
                } ${header.className ?? ""}`}
              >
                {row[header.id]}
              </td>
            ))}
          </tr>
        ))
      ) : (
        <tr role="row">
          <td colSpan={colSpan} className="p-0">
            <TableEmptyState
              icon={emptyState?.icon}
              title={emptyState?.title}
              description={emptyState?.description}
              actions={emptyState?.actions}
            />
          </td>
        </tr>
      )}
    </tbody>
  );
};

export default TableBody;
