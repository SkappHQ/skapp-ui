import React from "react";
import { TableColumn, TableRowType } from "../types";
import { hasVisibleHeader } from "./Utils/headerUtils";

interface TableHeaderProps<T extends TableRowType> {
  columns: TableColumn<T>[];
}

function TableHeader<T extends TableRowType>({ columns }: TableHeaderProps<T>) {
  function validateColumnWidths<T>(columns: TableColumn<T>[]): boolean {
    const total = columns.reduce((sum, col) => {
      if (!col.width) return sum;
      const match = col.width.match(/^(\d+(?:\.\d+)?)%$/);
      if (!match) return sum;
      return sum + parseFloat(match[1]);
    }, 0);
    return Math.abs(total - 100) < 0.01;
  }
  // Warn if widths do not sum to 100%
  if (!validateColumnWidths(columns)) {
    console.warn("[Table] Column widths do not sum to 100%.");
  }

  return (
    <thead className="sticky top-0 z-20 bg-gray-100">
      <tr className="w-full rounded-t-sm" role="row">
        {columns.map((column, index) => {
          const headerId = `header-${column.key.toString()}-${index}`;

          return (
            <th
              key={`header-${column.key.toString()}`}
              className={`px-4 py-3 text-left ${column.className || ""} ${index === 0 ? "rounded-tl-sm" : ""
                } ${index === columns.length - 1 ? "rounded-tr-sm" : ""}`}
              style={
                column.width
                  ? {
                    width: column.width,
                    maxWidth: column.width,
                    minWidth: column.width,
                  }
                  : {}
              }
              role="columnheader"
              aria-colindex={index + 1}
              aria-labelledby={headerId}
            >
              <span
                id={headerId}
                className="body2 text-secondary-text leading-none tracking-wide"
              >
                {column.header}
              </span>
              {(!hasVisibleHeader(column)) &&
                column.columnAriaLabel && (
                  <span className="sr-only">{column.columnAriaLabel}</span>
                )}
            </th>
          );
        })}
      </tr>
    </thead>
  );
}

export default TableHeader;
