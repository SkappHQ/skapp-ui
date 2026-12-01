import React from "react";
import { InputField, type InputFieldProps } from "../../molecules/InputField";
import { Dropdown, type DropdownProps } from "../../molecules/Dropdown";
import { ViewToggle, type ViewToggleProps } from "../../molecules/ViewToggle";
import { SearchIcon, ExportArrowIcon, FilterListIcon } from "../../../icons";
import {
  ButtonV2,
  IconButton,
  type ButtonV2Props,
  type IconButtonProps,
} from "../../atoms";

/**
 * Each sub-component is configured through its own nested prop bag, typed as
 * that component's own props and spread straight onto it. A sub-component only
 * renders when its bag is provided (e.g. pass `searchBar={{}}` to show the
 * search bar). TableToolBar supplies sensible defaults that the bag can
 * override. The filter button's `icon` is controlled by the toolbar.
 */
export interface TableToolBarProps {
  searchBar?: InputFieldProps;
  dropdown?: DropdownProps;
  exportButton?: Omit<ButtonV2Props, "size">;
  filterButton?: Omit<IconButtonProps, "icon">;
  viewToggle?: ViewToggleProps;
  className?: string;
}

const TableToolBar: React.FC<TableToolBarProps> = ({
  searchBar,
  dropdown,
  exportButton,
  filterButton,
  viewToggle,
  className = "",
}) => {
  return (
    <div
      className={`flex w-full flex-row items-center justify-between gap-3 ${className}`}
    >
      <div className="flex h-[41px] flex-row items-center justify-start gap-3">
        {searchBar && (
          <div className="w-[330px]">
            <InputField
              type="search"
              variant="sm"
              leftIcon={<SearchIcon />}
              className="w-full rounded-lg"
              {...searchBar}
            />
          </div>
        )}

        {dropdown && (
          <Dropdown
            variant="secondary"
            size="sm"
            width="140px"
            className="rounded-lg"
            {...dropdown}
          />
        )}

        {exportButton && (
          <ButtonV2
            variant="tertiary"
            icon={<ExportArrowIcon />}
            iconPosition="end"
            className="h-[41px]"
            {...exportButton}
          />
        )}
      </div>

      <div className="flex flex-row items-center gap-3">
        {filterButton && (
          <IconButton
            icon={<FilterListIcon />}
            shape="square"
            variant="transparent"
            {...filterButton}
          />
        )}

        {viewToggle && <ViewToggle {...viewToggle} />}
      </div>
    </div>
  );
};

export default TableToolBar;
