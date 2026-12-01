import React, { useState, useId, useEffect } from "react";
import { DropdownArrowIcon, SearchIcon } from "../../../icons";
import { InputField } from "../InputField";

export interface AdvancedAccordionContentItem {
  id: string;
  filterId: string;
  label: React.ReactNode;
  value: string;
  isSelected?: boolean;
  disabled?: boolean;
  onClick?: (item: AdvancedAccordionContentItem) => void;
}

export interface AdvancedAccordionItem {
  id: string;
  header: React.ReactNode;
  content?: React.ReactNode;
  contentItems?: AdvancedAccordionContentItem[];
  disabled?: boolean;
  badge?: React.ReactNode;
  contentSearchPlaceholder?: string;
  /** Accessible name for the content search input */
  contentSearchAriaLabel?: string;
  /** Text to show when no content items are found after search */
  noContentItemsFoundText?: string;
  /** Text to show when no content items are available */
  noContentItemsAvailableText?: string;
  /** Whether to show the content search input */
  contentSearchable?: boolean;
  /** Number of content items to show by default when not searching */
  defaultVisibleCount?: number;
  /** Lets custom `content` overflow the panel while it is expanded, so popovers and menus inside it are not clipped. The panel then opens and closes without the height animation. Overflowing content paints over the items below it, so give a popover its own z-index; an ancestor that clips or scrolls still clips it. No effect on `contentItems` */
  contentOverflowVisible?: boolean;
  /** Classes for the wrapper around custom `content`, replacing the default `p-4` entirely rather than adding to it, so include padding in it (e.g. `px-4 pb-4` to align the content with the header); an empty string removes all padding. No effect on `contentItems` */
  contentClassName?: string;
}

export interface AdvancedAccordionProps {
  /** Array of accordion items */
  items: AdvancedAccordionItem[];
  /** Whether multiple panels can be open at once */
  allowMultiple?: boolean;
  /** Initially expanded panel IDs */
  defaultExpandedIds?: string[];
  /** Controlled expanded panel IDs */
  expandedIds?: string[];
  /** Callback when expansion state changes */
  onExpandedChange?: (expandedIds: string[]) => void;
  /** Custom class name for the accordion container */
  className?: string;
  /** Custom class name for individual accordion items */
  itemClassName?: string;
  /** Custom expand icon */
  expandIcon?: React.ReactNode;
  /** Accessibility label for the accordion */
  ariaLabel?: string;
  /** Custom search/filter functionality */
  searchable?: boolean;
  /** Search placeholder text */
  searchPlaceholder?: string;
  /** Search value for controlled search */
  searchValue?: string;
  /** Search change callback */
  onSearchChange?: (value: string) => void;
  /** Text to show when no items are found after search */
  noItemsFoundText?: string;
  /** Text to show when no items are available */
  noItemsAvailableText?: string;
  /** Accessibility label for search input when items are found */
  searchAriaLabelFound?: string;
  /** Accessibility label for search input when items are available */
  searchAriaLabelAvailable?: string;
  /** Custom class name to override the background color of a selected content item */
  selectedContentItemClassName?: string;
}

const panelVariant = {
  expanded:
    "max-h-[2000px] overflow-hidden opacity-100 transition-all duration-300 ease-in-out",
  collapsed:
    "max-h-0 overflow-hidden opacity-0 transition-all duration-300 ease-in-out",
  overflowExpanded: "overflow-visible",
  overflowCollapsed: "max-h-0 overflow-hidden opacity-0",
};

const AdvancedAccordion: React.FC<AdvancedAccordionProps> = ({
  items,
  allowMultiple = false,
  defaultExpandedIds = [],
  expandedIds,
  onExpandedChange,
  className = "",
  itemClassName = "",
  expandIcon,
  ariaLabel,
  searchable = false,
  searchPlaceholder,
  searchValue,
  onSearchChange,
  noItemsFoundText,
  noItemsAvailableText,
  searchAriaLabelFound,
  searchAriaLabelAvailable,
  selectedContentItemClassName = "bg-tertiary-background",
}) => {
  const [internalExpandedIds, setInternalExpandedIds] =
    useState<string[]>(defaultExpandedIds);
  const [internalSearchValue, setInternalSearchValue] = useState("");
  const [contentSearchValues, setContentSearchValues] = useState<
    Record<string, string>
  >({});
  const accordionId = useId();

  // Helper function to extract text content from React nodes
  const getTextContent = (node: React.ReactNode): string => {
    if (typeof node === "string" || typeof node === "number") {
      return String(node);
    }
    if (React.isValidElement(node)) {
      const props = (node as { props?: { children?: React.ReactNode } }).props;
      if (props?.children) {
        return React.Children.toArray(props.children)
          .map(getTextContent)
          .join("");
      }
    }
    if (Array.isArray(node)) {
      return node.map(getTextContent).join("");
    }
    return "";
  };

  const currentExpandedIds =
    expandedIds !== undefined ? expandedIds : internalExpandedIds;
  const currentSearchValue =
    searchValue !== undefined ? searchValue : internalSearchValue;

  // Filter items based on search - purely local text search
  const filteredItems = (() => {
    if (!searchable || !currentSearchValue.trim()) {
      return items;
    }

    const searchTerm = currentSearchValue.toLowerCase().trim();

    return items.filter((item) => {
      // Search in header text
      const headerText = getTextContent(item.header).toLowerCase();
      if (headerText.includes(searchTerm)) {
        return true;
      }

      // Search in content text
      const contentText = getTextContent(item.content).toLowerCase();
      if (contentText.includes(searchTerm)) {
        return true;
      }

      // Search in content items labels
      if (item.contentItems) {
        return item.contentItems.some((contentItem) => {
          const labelText = getTextContent(contentItem.label).toLowerCase();
          return labelText.includes(searchTerm);
        });
      }

      return false;
    });
  })();

  const handleToggle = (itemId: string) => {
    const isExpanded = currentExpandedIds.includes(itemId);
    let newExpandedIds: string[];

    if (allowMultiple) {
      newExpandedIds = isExpanded
        ? currentExpandedIds.filter((id) => id !== itemId)
        : [...currentExpandedIds, itemId];
    } else {
      newExpandedIds = isExpanded ? [] : [itemId];
    }

    if (expandedIds === undefined) {
      setInternalExpandedIds(newExpandedIds);
    }
    onExpandedChange?.(newExpandedIds);
  };

  const handleKeyDown = (event: React.KeyboardEvent, itemId: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleToggle(itemId);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const currentIndex = filteredItems.findIndex(
        (item) => item.id === itemId,
      );
      const nextIndex =
        event.key === "ArrowDown"
          ? Math.min(currentIndex + 1, filteredItems.length - 1)
          : Math.max(currentIndex - 1, 0);

      const nextButton = document.getElementById(
        `${accordionId}-button-${filteredItems[nextIndex]?.id}`,
      );
      nextButton?.focus();
    }
  };

  const handleSearchChange = (value: string) => {
    // Always update internal state for local search functionality
    if (searchValue === undefined) {
      setInternalSearchValue(value);
    }
    // Still call the callback if provided for external handling
    onSearchChange?.(value);
  };

  const handleContentSearchChange = (itemId: string, value: string) => {
    setContentSearchValues((prev) => ({
      ...prev,
      [itemId]: value,
    }));
  };

  const getFilteredContentItems = (item: AdvancedAccordionItem) => {
    if (!item.contentItems) return [];

    const searchValue =
      contentSearchValues[item.id]?.toLowerCase().trim() || "";
    if (!searchValue) {
      if (
        item.defaultVisibleCount !== undefined &&
        item.defaultVisibleCount > 0
      ) {
        return item.contentItems.slice(0, item.defaultVisibleCount);
      }
      return item.contentItems;
    }

    return item.contentItems.filter((contentItem) => {
      const labelText = getTextContent(contentItem.label).toLowerCase();
      return labelText.includes(searchValue);
    });
  };

  useEffect(() => {
    // Announce changes to screen readers
    const expandedCount = currentExpandedIds.length;
    const totalCount = filteredItems.length;

    // This could be enhanced with a live region for announcements
    if (expandedCount > 0) {
      const _message = `${expandedCount} of ${totalCount} accordion ${expandedCount === 1 ? "panel" : "panels"} expanded`;
      // You could implement a live region here for announcements using _message
    }
  }, [currentExpandedIds, filteredItems.length]);

  return (
    <div
      className={`accordion-container ${className}`}
      role="region"
      aria-label={ariaLabel}
    >
      {searchable && (
        <div className="accordion-search-container mb-2">
          <InputField
            value={currentSearchValue}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder={searchPlaceholder}
            rightIcon={<SearchIcon />}
            type="search"
            variant="md"
            className="w-full"
            aria-label={
              filteredItems.length > 0 && currentSearchValue
                ? searchAriaLabelFound
                : searchAriaLabelAvailable
            }
          />
        </div>
      )}

      <div className="accordion-items flex flex-col gap-2">
        {filteredItems.length === 0 ? (
          <div
            className="text-secondary-text py-8 text-center"
            role="status"
            aria-live="polite"
          >
            {searchable && currentSearchValue
              ? noItemsFoundText
              : noItemsAvailableText}
          </div>
        ) : (
          filteredItems.map((item) => {
            const isExpanded = currentExpandedIds.includes(item.id);
            const isOverflowMode =
              item.contentOverflowVisible && !item.contentItems;
            let panelStateClasses = panelVariant.collapsed;
            if (isOverflowMode) {
              panelStateClasses = isExpanded
                ? panelVariant.overflowExpanded
                : panelVariant.overflowCollapsed;
            } else if (isExpanded) {
              panelStateClasses = panelVariant.expanded;
            }
            const buttonId = `${accordionId}-button-${item.id}`;
            const contentId = `${accordionId}-content-${item.id}`;

            return (
              <div
                key={item.id}
                className={`accordion-item ${itemClassName} ${item.disabled ? "opacity-50" : ""}`}
              >
                <button
                  id={buttonId}
                  type="button"
                  disabled={item.disabled}
                  className={`accordion-header hover:bg-secondary-background focus:ring-secondary-accent border-secondary-accent w-full rounded-t-lg border bg-white px-4 py-3 text-left transition-colors duration-200 ease-in-out focus:ring-1 focus:outline-none focus:ring-inset ${!isExpanded ? "rounded-b-lg" : ""} ${isExpanded ? "border-primary-accent border-b-0" : ""} ${item.disabled ? "bg-secondary-background cursor-not-allowed" : "cursor-pointer"} `}
                  aria-expanded={isExpanded}
                  aria-controls={contentId}
                  aria-disabled={item.disabled}
                  onClick={() => !item.disabled && handleToggle(item.id)}
                  onKeyDown={(e) => !item.disabled && handleKeyDown(e, item.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex flex-1 items-center gap-3">
                      <div className="accordion-header-content flex-1">
                        {item.header}
                      </div>
                      {item.badge && (
                        <div className="accordion-badge" aria-hidden="true">
                          {item.badge}
                        </div>
                      )}
                    </div>
                    <div className="accordion-icon ml-2" aria-hidden="true">
                      {expandIcon || (
                        <DropdownArrowIcon
                          className={`size-3 flex-shrink-0 transform transition-transform duration-200 ease-in-out ${
                            isExpanded ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      )}
                    </div>
                  </div>
                </button>

                <div
                  id={contentId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`accordion-content border-secondary-accent border-r border-l ${panelStateClasses} rounded-b-lg border-b`}
                  aria-hidden={!isExpanded}
                >
                  <div
                    className={`bg-white ${isOverflowMode ? "rounded-b-lg" : ""} ${isExpanded ? "block" : "hidden"}`}
                  >
                    {item.contentItems ? (
                      <div className="flex flex-col">
                        {item.contentItems &&
                          item.contentSearchable !== false && (
                            <div className="border-secondary-accent p-2">
                              <InputField
                                value={contentSearchValues[item.id] || ""}
                                onChange={(e) =>
                                  handleContentSearchChange(
                                    item.id,
                                    e.target.value,
                                  )
                                }
                                placeholder={item.contentSearchPlaceholder}
                                rightIcon={<SearchIcon />}
                                type="search"
                                variant="sm"
                                className="w-full"
                                aria-label={item.contentSearchAriaLabel}
                              />
                            </div>
                          )}
                        {getFilteredContentItems(item).length === 0 ? (
                          <div className="text-secondary-text p-4 text-center text-sm">
                            {contentSearchValues[item.id]
                              ? item.noContentItemsFoundText
                              : item.noContentItemsAvailableText}
                          </div>
                        ) : (
                          <div role="list">
                            {getFilteredContentItems(item).map(
                              (contentItem) => (
                                <div key={contentItem.id} role="listitem">
                                  <button
                                    type="button"
                                    disabled={contentItem.disabled}
                                    aria-pressed={contentItem.isSelected}
                                    className={`${
                                      contentItem.isSelected
                                        ? selectedContentItemClassName
                                        : "hover:bg-secondary-background"
                                    } w-full p-3 text-left transition-colors duration-200 ease-in-out last:border-b-0 ${
                                      contentItem.disabled
                                        ? "cursor-not-allowed opacity-50"
                                        : "cursor-pointer focus:outline-none"
                                    }`}
                                    onClick={() =>
                                      !contentItem.disabled &&
                                      contentItem.onClick?.(contentItem)
                                    }
                                  >
                                    <div className="flex min-w-0 items-center justify-between">
                                      <span className="min-w-0 flex-1">
                                        {contentItem.label}
                                      </span>
                                    </div>
                                  </button>
                                </div>
                              ),
                            )}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className={item.contentClassName ?? "p-4"}>
                        {item.content}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default AdvancedAccordion;
