import React from "react";
import { TableColumn, TableRowType, TableVariant } from "../types";
import { getHeaderText, hasVisibleHeader } from "./Utils/headerUtils";

interface MobileCardProps<T extends TableRowType> {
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

function MobileCard<T extends TableRowType>({
  row,
  index,
  columns,
  renderCellContent,
  onRowClick,
  rowAriaLabel,
  variant = TableVariant.DEFAULT,
}: MobileCardProps<T>) {
  const getMobileCardClassName = () => {
    if (variant === TableVariant.CARD) {
      // Enhanced card variant with more spacing and visual separation
      const baseClass =
        "bg-white hover:bg-gray-50 focus:bg-gray-50 hover:shadow-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 rounded-lg p-5 mb-4 border border-gray-200 shadow-md";

      const interactiveClass = onRowClick
        ? "cursor-pointer hover:border-gray-300"
        : "";

      return `${baseClass} ${interactiveClass}`;
    }

    // Default variant
    const baseClass =
      "bg-white hover:bg-gray-50 focus:bg-gray-50 hover:shadow-md focus:shadow-md focus:outline-none transition-all duration-200 rounded-lg p-4 mb-3 border border-gray-200 shadow-sm";

    const interactiveClass = onRowClick ? "cursor-pointer" : "";

    return `${baseClass} ${interactiveClass}`;
  };

  const handleClick = () => {
    if (onRowClick) {
      onRowClick(row, index);
    }
  };

  // Generate comprehensive row description for screen readers (mobile)
  const generateRowAriaLabel = () => {
    if (rowAriaLabel) {
      return rowAriaLabel(row, index, columns);
    }

    // Default implementation: create a narrative description for mobile
    const rowNumber = `Row ${index + 1}`;
    const cellDescriptions = columns
      .filter((column) => hasVisibleHeader(column) && column.key !== "actions") // Skip empty headers and actions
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
    <div
      key={row.id}
      className={getMobileCardClassName()}
      tabIndex={0}
      role="row"
      aria-rowindex={index + 2} // The +2 adjusts the index to account for the header row and converts it to a 1-based index for accessibility
      data-row-index={index}
      onClick={handleClick}
      aria-label={generateRowAriaLabel()}
    >
      <div className="space-y-3">
        {columns.map((column, colIndex) => {
          // Skip empty header columns (like actions)
          if (!hasVisibleHeader(column)) {
            return (
              <div
                key={`mobile-cell-${row.id}-${column.key.toString()}`}
                className="flex justify-end"
                role="gridcell"
                aria-colindex={colIndex + 1}
              >
                <div className="text-gray-700">
                  {renderCellContent(column, row, index)}
                </div>
              </div>
            );
          }

          return (
            <div
              key={`mobile-cell-${row.id}-${column.key.toString()}`}
              className="flex flex-col space-y-1"
              role="gridcell"
              aria-colindex={colIndex + 1}
            >
              <div className="text-xs font-medium tracking-wide text-gray-500 uppercase">
                {column.header}
              </div>
              <div className="text-sm leading-relaxed font-medium text-gray-900">
                {renderCellContent(column, row, index)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MobileCard;
