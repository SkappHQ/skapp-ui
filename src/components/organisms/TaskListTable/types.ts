import React from "react";

// Generic row data type that requires an id field for drag and drop functionality
export interface BaseRowData {
  id: string;
  [key: string]: React.ReactNode;
}

// Sort direction type
export type SortDirection = "ASC" | "DESC";

// Sort configuration for a column
export interface SortConfig {
  columnId: string;
  direction: SortDirection;
}

// Group data structure for the new grouped data approach
export interface GroupData<T extends BaseRowData = BaseRowData> {
  groupId?: number;
  groupHeader?: React.ReactNode;
  items: T[];
}

// Generic column interface
export interface Column<T extends BaseRowData = BaseRowData> {
  id: string;
  title: string;
  field: keyof T;
  width: number;
  minWidth: number;
  resizable: boolean;
  draggable: boolean;
  visible: boolean;
  sortable?: boolean;
  locked?: boolean;
  isRowHeader?: boolean;
  headerAction?: React.ReactNode;
  headerSubContent?: React.ReactNode;
  headerAlign?: "left" | "center";
}
