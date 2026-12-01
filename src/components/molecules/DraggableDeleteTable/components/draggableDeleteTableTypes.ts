export interface DraggableTableColumn {
  key: string;
  label: string;
  editable?: boolean;
  width?: string;
  /**
   * Text alignment for this column's header and cells
   * @default "left"
   */
  textAlign?: "left" | "center" | "right";
}

export interface DraggableTableData {
  [key: string]: any;
  id: string;
  description?: string;
}

export interface DraggableDeleteTableProps {
  /**
   * Data to display in the table
   */
  data: DraggableTableData[];
  /**
   * Column definitions for the table
   */
  columns: DraggableTableColumn[];
  /**
   * Called when rows are reordered
   */
  onReorder?: (items: DraggableTableData[]) => void;
  /**
   * Called when a cell value changes
   */
  onCellChange?: (rowId: string, columnKey: string, value: any) => void;
  /**
   * Called when a row is deleted
   */
  onDelete?: (rowId: string) => void;

  /**
   * Whether to show the delete icon
   * @default true
   */
  showDeleteIcon?: boolean;
  /**
   * CSS class name for the table container
   */
  className?: string;
  /**
   * CSS class name for the table element
   */
  tableClassName?: string;

  roundBottomRow?: boolean;

  /**
   * Height for editable rows
   */
  editHeight?: string;

  /**
   * Text alignment for table headers
   */
  headerTextAlign: "left" | "center" | "right";

  /**
   * Accessibility label for drag handle button
   */
  dragAriaLabel: string;

  /**
   * Accessibility label for delete button
   */
  deleteAriaLabel: string;

  /**
   * Keyboard instructions for screen readers
   */
  keyboardInstructions: string;

  /**
   * Drag instructions for screen readers
   */
  dragInstructions: string;

  /**
   * Label for the reorder column header (screen reader only)
   */
  reorderColumnLabel: string;

  /**
   * Label for the actions column header (screen reader only)
   */
  actionsColumnLabel: string;

  /**
   * Content to show when no data is available
   * Can be a string or a React component
   */
  noDataContent?: React.ReactNode;

  /**
   * Custom render function for cells
   * @param rowId - ID of the row
   * @param columnKey - Key of the column
   * @param value - Value of the cell
   * @returns React node to render in the cell
   */

  /**
  * Control horizontal padding 
  */
  paddingLeft?: string | number;

  paddingRight?: string | number;

  /**
  * Control the padding of the data cells
  */
  rowCellClassName?: {
    dataCellPadding?: string;
    rowCellInnerContainerPadding?: string;
  };

  tableHeaderClassName?: {
    headerPadding?: string;
  };

  renderCell?: (
    rowId: string,
    columnKey: string,
    value: any,
  ) => React.ReactNode;
}
