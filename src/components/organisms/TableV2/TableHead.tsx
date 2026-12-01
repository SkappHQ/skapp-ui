import React, { FC } from "react";

import { GridColumnAlign, GridHeader, TableV2Variant } from "./types";

const alignTextClass = (align?: GridColumnAlign): string => {
  if (align === "right") return "text-right";
  if (align === "center") return "text-center";
  return "text-left";
};

interface Props {
  headers: GridHeader[];
  variant?: TableV2Variant;
}

/**
 * Renders the grid's sticky `<thead>` row from column definitions.
 *
 * @param headers - Column definitions for the grid
 * @param variant - Visual style of the grid. `list` renders the head as a
 *   standalone rounded bar above the row cards
 */
const TableHead: FC<Props> = ({ headers, variant = "default" }) => {
  const isList = variant === "list";

  const cellClass = isList
    ? "bg-tertiary-background first:rounded-l-sm last:rounded-r-sm"
    : "";
  const labelClass = isList ? "uppercase tracking-wide" : "";

  return (
    <thead
      className={`sticky top-0 z-20 ${isList ? "" : "bg-tertiary-background"}`}
      tabIndex={0}
    >
      <tr role="row">
        {headers.map((header, index) => (
          <th
            key={header.id}
            role="columnheader"
            scope="col"
            aria-colindex={index + 1}
            style={header.width ? { width: header.width } : undefined}
            className={`px-4 py-3 ${alignTextClass(header.align)} ${cellClass} ${
              header.className ?? ""
            }`}
          >
            <span className={`body2 text-secondary-text ${labelClass}`}>
              {header.label}
            </span>
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHead;
