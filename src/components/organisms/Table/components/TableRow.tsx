import React from "react";
import { TableColumn, TableRowType, TableVariant } from "../types";
import { calculateFlexStyle } from "./Utils/calculateFlexStyles";
import { getHeaderText } from "./Utils/headerUtils";

interface TableRowProps<T extends TableRowType> {
  row: T;
  index: number;
  columns: TableColumn<T>[];
  renderCellContent: (
    column: TableColumn<T>,
    row: T,
    index: number,
  ) => React.ReactNode;
  onRowClick?: (row: T, index: number) => void;
  rowAriaLabel?: (row: T, index: number, columns: TableColumn<T>[]) => string;
  variant?: TableVariant;
}

function TableRow<T extends TableRowType>({
  row,
  index,
  columns,
  renderCellContent,
  onRowClick,
  rowAriaLabel,
  variant = TableVariant.DEFAULT,
}: TableRowProps<T>) {
  const getRowClassName = () => {
    if (variant === TableVariant.CARD) {
      // Card variant: Individual row with border and spacing
      const baseClass =
        "bg-white focus:bg-gray-50 focus:outline-none focus:ring-1 transition-all duration-200 rounded-lg shadow-sm border border-gray-200 w-full flex min-w-0";

      const interactiveClass = onRowClick
        ? "cursor-pointer hover:bg-gray-50 hover:shadow-md hover:border-gray-300"
        : "";

      return `${baseClass} ${interactiveClass}`;
    } else {
      // Default variant: Keep exactly as original - no changes
      const baseClass =
        "bg-gray-50 focus:bg-gray-100 focus:outline-none transition-colors rounded border-b-2 border-gray-100";

      const interactiveClass = onRowClick
        ? "cursor-pointer hover:bg-gray-100"
        : "";

      return `${baseClass} ${interactiveClass}`;
    }
  };

  // Calculate flex distribution for card variant

  const getCellClassName = (column: TableColumn<T>) => {
    if (variant === TableVariant.CARD) {
      const baseClass = `body1 px-4 py-3 min-w-0 ${column.className || ""}`;
      return `${baseClass} flex items-center`;
    } else {
      // Default variant: Keep exactly as original - no changes
      return `body1 px-4 py-3 ${column.className || ""}`;
    }
  };

  const handleClick = () => {
    if (onRowClick) {
      onRowClick(row, index);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (onRowClick && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      onRowClick(row, index);
    }
  };

  // Generate comprehensive row description for screen readers
  const generateRowAriaLabel = () => {
    if (rowAriaLabel) {
      return rowAriaLabel(row, index, columns);
    }

    // Create a narrative description
    const rowNumber = `Row ${index + 1}`;
    const cellDescriptions = columns
      .filter((column) => column.key !== "actions") // Skip actions column for cleaner reading
      .map((column) => {
        const value = row[column.key as keyof T];
        const cellContent = column.getCellAriaLabel
          ? column.getCellAriaLabel(value, row, index)
          : `${getHeaderText(column)}: ${renderCellContent(column, row, index)}`;
        return cellContent;
      })
      .join(", ");

    return `${rowNumber}, ${cellDescriptions}`;
  };

  return (
    <tr
      key={row.id}
      className={getRowClassName()}
      tabIndex={0}
      role="row"
      aria-rowindex={index + 2} // The +2 adjusts the index to account for the header row and converts it to a 1-based index for accessibility
      data-row-index={index}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      aria-label={generateRowAriaLabel()}
    >
      {columns.map((column, colIndex) => (
        <td
          key={`cell-${row.id}-${column.key.toString()}`}
          className={getCellClassName(column)}
          style={calculateFlexStyle(column, variant)}
          role="gridcell"
          aria-colindex={colIndex + 1}
        >
          {renderCellContent(column, row, index)}
        </td>
      ))}
    </tr>
  );
}

export default TableRow;
