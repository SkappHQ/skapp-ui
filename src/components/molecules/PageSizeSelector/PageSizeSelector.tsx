import React, { FC } from "react";

import { ChevronDownIcon } from "../../../icons";
import { Dropdown } from "../Dropdown";

export interface PageSizeSelectorProps {
  id: string;
  value: number;
  options: number[];
  onChange: (pageSize: number) => void;
  label?: string;
  isDisabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * Page-size ("results per page") picker for a table footer. Label props are used
 * as-is (no built-in i18n defaults) — pass translated strings from the consuming app.
 *
 * @param id - Unique ID for the underlying dropdown
 * @param value - Currently selected page size
 * @param options - Selectable page sizes, in display order
 * @param onChange - Called with the newly selected page size
 * @param label - Text rendered before the dropdown, e.g. "Results per page:"
 * @param isDisabled - Disables the dropdown, e.g. while there are no results
 * @param ariaLabel - ARIA label for the dropdown trigger
 * @param className - CSS class name for the container
 */
const PageSizeSelector: FC<PageSizeSelectorProps> = ({
  id,
  value,
  options,
  onChange,
  label,
  isDisabled = false,
  ariaLabel,
  className = "",
}) => {
  const dropdownOptions = options.map((option) => ({
    id: String(option),
    label: String(option),
    value: String(option),
  }));

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {label ? (
        <span className="body2 text-secondary-text">{label}</span>
      ) : null}

      <Dropdown
        id={id}
        options={dropdownOptions}
        value={String(value)}
        onChange={(selected) => onChange(Number(selected))}
        variant={isDisabled ? "secondary-disabled" : "secondary"}
        ariaLabel={ariaLabel}
        width="80px"
        height="h-[36px]"
        padding="px-3 py-3"
        className="rounded-lg"
        arrowIcon={<ChevronDownIcon className="size-3" />}
      />
    </div>
  );
};

export default PageSizeSelector;
