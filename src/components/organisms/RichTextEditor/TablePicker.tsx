import React, {
  FC,
  useMemo,
  useRef,
  useState,
  useEffect,
  ReactNode,
} from "react";

export interface TableDimensions {
  rows: number;
  cols: number;
}

export interface TablePickerProps {
  onSelect: (dimensions: TableDimensions) => void;
  onClose?: () => void;
  maxDimensions?: TableDimensions;
  initialDimensions?: TableDimensions;
  showLabel?: boolean;
  renderLabel?: (dimensions: TableDimensions) => ReactNode;
  ariaLabel?: string;
  autoExpand?: boolean;
}

const TablePicker: FC<TablePickerProps> = ({
  onSelect,
  onClose,
  maxDimensions = { rows: 20, cols: 20 },
  initialDimensions = { rows: 5, cols: 10 },
  showLabel = true,
  renderLabel,
  ariaLabel = "",
  autoExpand = true,
}) => {
  const [hover, setHover] = useState<TableDimensions>({ rows: 1, cols: 1 });
  const [visibleDimensions, setVisibleDimensions] = useState<TableDimensions>({
    rows: Math.min(initialDimensions.rows, maxDimensions.rows),
    cols: Math.min(initialDimensions.cols, maxDimensions.cols),
  });
  const rootRef = useRef<HTMLDivElement>(null);

  // Handle keyboard events
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose?.();
        rootRef.current?.dispatchEvent(new CustomEvent("close"));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const totalCells = useMemo(
    () => visibleDimensions.cols * visibleDimensions.rows,
    [visibleDimensions],
  );

  const cells = useMemo(() => Array.from({ length: totalCells }), [totalCells]);

  const handleCellEnter = (row: number, col: number) => {
    setHover({ rows: row, cols: col });

    if (!autoExpand) return;

    // Expand dimensions when hovering the visible edges, up to max
    const newDimensions = { ...visibleDimensions };

    if (
      col === visibleDimensions.cols &&
      visibleDimensions.cols < maxDimensions.cols
    ) {
      newDimensions.cols = Math.min(
        maxDimensions.cols,
        visibleDimensions.cols + 1,
      );
    }

    if (
      row === visibleDimensions.rows &&
      visibleDimensions.rows < maxDimensions.rows
    ) {
      newDimensions.rows = Math.min(
        maxDimensions.rows,
        visibleDimensions.rows + 1,
      );
    }

    setVisibleDimensions(newDimensions);
  };

  const handleCellClick = (row: number, col: number) => {
    onSelect({ rows: row, cols: col });
  };

  const getCellClassName = (row: number, col: number) => {
    const isActive = row <= hover.rows && col <= hover.cols;
    const baseClasses =
      "h-4 w-4 rounded-[3px] border cursor-pointer transition-colors";
    const activeClasses = "border-blue-300 bg-blue-100";
    const inactiveClasses = "border-gray-300 bg-white hover:bg-gray-50";

    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  const renderDefaultLabel = (dimensions: TableDimensions) => (
    <div className="mt-2 text-center text-xs text-gray-600">
      {dimensions.rows} × {dimensions.cols}
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={`rounded-lg border border-gray-200 bg-white p-2 shadow-lg select-none`}
      onKeyDown={(e) => e.stopPropagation()}
      role="grid"
      aria-label={ariaLabel}
    >
      <div
        className="grid gap-[3px]"
        style={{
          gridTemplateColumns: `repeat(${visibleDimensions.cols}, 16px)`,
        }}
      >
        {cells.map((_, i) => {
          const row = Math.floor(i / visibleDimensions.cols) + 1;
          const col = (i % visibleDimensions.cols) + 1;

          return (
            <div
              key={i}
              role="gridcell"
              tabIndex={0}
              aria-label={`${row} x ${col} table`}
              className={getCellClassName(row, col)}
              onMouseEnter={() => handleCellEnter(row, col)}
              onClick={() => handleCellClick(row, col)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleCellClick(row, col);
                }
              }}
            />
          );
        })}
      </div>

      {showLabel &&
        (renderLabel ? renderLabel(hover) : renderDefaultLabel(hover))}
    </div>
  );
};

export default TablePicker;
