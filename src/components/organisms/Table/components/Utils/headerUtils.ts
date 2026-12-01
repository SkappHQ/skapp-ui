import { TableColumn } from "../../types";

// Whether the column renders visible header content (non-empty string or any custom node)
export function hasVisibleHeader<T>(column: TableColumn<T>): boolean {
  const { header } = column;
  if (header === null || header === undefined || header === false) return false;
  if (typeof header === "string") return header.trim() !== "";
  return true;
}

// Plain-text form of the header for aria labels; non-string headers fall back to columnAriaLabel
export function getHeaderText<T>(column: TableColumn<T>): string {
  if (typeof column.header === "string") return column.header;
  if (typeof column.header === "number") return String(column.header);
  return column.columnAriaLabel || "";
}
