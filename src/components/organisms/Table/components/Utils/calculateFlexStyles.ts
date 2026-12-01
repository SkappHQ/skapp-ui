import { TableColumn, TableRowType, TableVariant } from "../../types";

/**
 * Calculate flex style for table columns based on variant and column configuration
 * @param column - The table column configuration
 * @param variant - Table variant (default or card)
 * @returns Style object for the column
 */
export function calculateFlexStyle<T extends TableRowType>(
  column: TableColumn<T>,
  variant: TableVariant = TableVariant.DEFAULT,
): React.CSSProperties {
  // Default variant uses table layout

  const baseStyle = column.width
    ? {
        width: column.width,
        maxWidth: column.width,
        minWidth: column.width,
      }
    : {};

  if (variant === TableVariant.CARD) {
    return {
      ...baseStyle,
      flexShrink: 0,
    };
  }

  return baseStyle;
}
