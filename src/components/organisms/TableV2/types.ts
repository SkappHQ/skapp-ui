import { ReactNode } from "react";

import { PageSizeSelectorProps } from "../../molecules/PageSizeSelector";
import { TableEmptyStateAction } from "./TableEmptyState";

/**
 * Column alignment for a grid column. Applied to both the header cell and the
 * body cells of that column.
 */
export type GridColumnAlign = "left" | "center" | "right";

/**
 * Visual style of the grid. `default` renders rows inside a single bordered
 * container; `list` renders each row as a separate card beneath a standalone
 */
export type TableV2Variant = "default" | "list";

/**
 * Background colour that marks a row, for example a holiday or a leave day.
 * Works in both variants: `default` colours the row and `list` colours the
 * row's cells. A highlighted row keeps its colour on hover.
 */
export enum TableV2RowHighlight {
  AMBER = "AMBER",
  RED = "RED",
}

/**
 * A single column definition for the grid. `id` is matched against the same key
 * on each row to pull that cell's content. `label` is header content (usually a
 * string, but any node, e.g. a select-all checkbox); `width` is a CSS width
 * such as "20%" or "12rem" and works with the table's fixed layout.
 */
export type GridHeader = {
  id: string | number;
  label?: ReactNode;
  align?: GridColumnAlign;
  width?: string;
  className?: string;
};

/**
 * A row of data. Beyond the required `id`, every other key holds that cell's
 * content (usually a JSX node). `ariaLabel` is used as the row's accessible
 * label when the row is focusable. `highlight` colours the row; the colour is
 * visual only, so also state its meaning in `ariaLabel` or a cell. `id`,
 * `ariaLabel` and `highlight` are reserved keys, so don't use them as column
 * ids.
 */
export type GridRow = {
  id: string | number;
  ariaLabel?: string;
  highlight?: TableV2RowHighlight;
  [key: string]: ReactNode;
};

export interface TableV2AriaLabels {
  regionAriaLabel?: string;
  paginationAriaLabel?: string;
  previousPageLabel?: string;
  nextPageLabel?: string;
  getPageAriaLabel?: (page: number) => string;
  pageSizeAriaLabel?: string;
}

/** Content for the built-in empty state. Configured via data, not a custom node. */
export interface TableEmptyStateConfig {
  icon?: ReactNode;
  title?: string;
  description?: string;
  actions?: TableEmptyStateAction[];
}

/**
 * Props for TableV2. `isFullHeight` makes the table fill the height its parent gives it: the parent must be a flex column with a bounded height, because the wrapper and the scroll container take `min-h-0 flex-1`. When `height` is also set, it still caps the scroll container as a max height.
 */
export interface TableV2Props {
  tableName?: string;
  ariaLabel?: TableV2AriaLabels;
  variant?: TableV2Variant;
  headers: GridHeader[];
  rows: GridRow[];
  isLoading?: boolean;
  loader?: ReactNode;
  emptyState?: TableEmptyStateConfig;
  skeletonRows?: number;
  onRowClick?: (row: GridRow, id: string | number) => void;
  className?: string;
  height?: string;
  isFullHeight?: boolean;

  // Infinite scroll
  hasMore?: boolean;
  isFetchingNextPage?: boolean;
  onLoadMore?: () => void;
  scrollThreshold?: number;

  // Pagination
  totalPages?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  pageSizeSelector?: PageSizeSelectorProps;
}
