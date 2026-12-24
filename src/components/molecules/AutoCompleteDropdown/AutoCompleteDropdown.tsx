import React, { useState, useEffect, useRef, useId } from "react";
import Checkbox from "../../atoms/Checkbox/Checkbox";
import { Card } from "../../atoms/Card";
import InputField from "../InputField/InputField";
import { InfoIcon } from "../../../icons";

export interface SelectableItem {
  id: string;
  isSelected?: boolean;
  content: React.ReactNode;
  ariaLabel?: string;
}

export interface AccessibilityTexts {
  resultsAvailableText?: string;
  resultAvailableText?: string;
  dropdownClosedText?: string;
  focusReturnedText?: string;
  selectedText?: string;
  removedText?: string;
  itemText?: string;
  noMoreItemsText?: string;
  noResultsFoundText?: string;
}

export interface AriaLabels {
  searchResultsAriaLabel?: string;
  selectedItemsAriaLabel?: string;
  selectedItemsRemoveAriaLabel?: string;
  availableOptionsAriaLabel?: string;
  removeItemAriaLabel?: string;
}

export interface AutoCompleteDropdownProps {
  // Basic props
  label?: string;
  placeholder?: string;
  className?: string;
  isOpen?: boolean;
  searchInputId?: string;
  inputAriaLabel?: string;

  // Data props
  results?: React.ReactNode[];
  selectedItems?: React.ReactNode[];
  selectableResults?: SelectableItem[];

  // Multi-select props
  multiSelect?: boolean;
  selectedItemsLabel?: string;
  maximumSelectCount?: number;
  maximumReachedMessage?: string;

  // Styling props
  maxHeight?: string;
  hasCard?: boolean;
  popperWidth?: string;

  /**
   * "default" – input optionally in a Card (controlled by `hasCard`), popper floats as an absolute overlay.
   * "combined" – both the input and the dropdown results live inside one shared wrapper.
   *   When `hasCard` is true (default) that wrapper is a Card; when `hasCard` is false it is a plain div.
   */
  variant?: "default" | "combined";

  // Event handlers
  onSearch?: (searchTerm: string) => void;
  onItemSelect?: (item: SelectableItem) => void;
  onItemDeselect?: (item: SelectableItem) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  onClose?: () => void;

  // Accessibility
  accessibilityTexts?: AccessibilityTexts;
  ariaLabels?: AriaLabels;
}

const AutoCompleteDropdown: React.FC<AutoCompleteDropdownProps> = ({
  // Basic props
  label = "",
  placeholder = "",
  className = "",
  isOpen,
  searchInputId: searchInputIdProp,
  inputAriaLabel,

  // Data props
  results = [],
  selectedItems = [],
  selectableResults = [],
  maximumSelectCount,
  maximumReachedMessage = "",

  // Multi-select props
  multiSelect = false,
  selectedItemsLabel = "",

  // Styling props
  maxHeight = "20rem", // Default to 320px (max-h-80)
  hasCard = true,
  popperWidth,
  variant = "default",

  // Event handlers
  onSearch,
  onItemSelect,
  onItemDeselect,
  onFocus,
  onBlur,
  onClose,

  // Accessibility
  accessibilityTexts = {},
  ariaLabels = {},
}) => {
  // Extract accessibility texts with defaults
  const {
    resultsAvailableText = "",
    resultAvailableText = "",
    dropdownClosedText = "",
    selectedText = "",
    removedText = "",
    itemText = "",
    noMoreItemsText = "",
    noResultsFoundText = "",
  } = accessibilityTexts;

  // Extract aria labels with defaults
  const {
    searchResultsAriaLabel = "",
    selectedItemsAriaLabel = "",
    selectedItemsRemoveAriaLabel = "",
    availableOptionsAriaLabel = "",
  } = ariaLabels;
  const [searchTerm, setSearchTerm] = useState("");
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [announcement, setAnnouncement] = useState("");
  const [confirmedSelectedItems, setConfirmedSelectedItems] = useState<
    SelectableItem[]
  >([]);
  const [limitReached, setLimitReached] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);
  const selectableResultsRef = useRef(selectableResults);
  const id = useId();

  // Keep ref updated with current selectableResults
  selectableResultsRef.current = selectableResults;

  const dropdownIsOpen = isOpen !== undefined ? isOpen : internalIsOpen;

  // Helper function to extract text content from SelectableItem
  const getContentText = (
    item: SelectableItem,
    fallbackText: string,
  ): string => {
    return typeof item.content === "string" ? item.content : fallbackText;
  };

  const getNavigableItems = () => {
    if (multiSelect && selectableResults.length > 0) {
      // Filter out confirmed selected items from navigable items
      return selectableResults.filter(
        (item) =>
          !confirmedSelectedItems.some((confirmed) => confirmed.id === item.id),
      );
    }
    return results.map((_, index) => ({
      id: `result-${index}`,
      content: null,
    }));
  };

  const navigableItems = getNavigableItems();
  const totalItems = navigableItems.length;

  const comboboxId = `autocomplete-${id}`;
  const listboxId = `${comboboxId}-listbox`;
  const selectedItemsId = `${comboboxId}-selected`;
  const searchInputId = searchInputIdProp ?? `${comboboxId}-search`;
  const isCheckboxList = multiSelect && selectableResults.length > 0;

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setFocusedIndex(-1);
    onSearch?.(value);

    const count = navigableItems.length;
    if (count === 0) {
      setAnnouncement(noResultsFoundText);
    } else {
      setAnnouncement(
        `${count} ${count === 1 ? resultAvailableText : resultsAvailableText}`,
      );
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (!dropdownIsOpen) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        setInternalIsOpen(true);
        setFocusedIndex(0);
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setFocusedIndex((prev) => {
          const nextIndex = prev < totalItems - 1 ? prev + 1 : 0;
          announceItem(nextIndex);
          return nextIndex;
        });
        break;

      case "ArrowUp":
        event.preventDefault();
        setFocusedIndex((prev) => {
          const nextIndex = prev > 0 ? prev - 1 : totalItems - 1;
          announceItem(nextIndex);
          return nextIndex;
        });
        break;

      case "Enter":
        event.preventDefault();
        if (focusedIndex >= 0 && focusedIndex < totalItems) {
          if (multiSelect && selectableResults.length > 0) {
            const item = navigableItems[focusedIndex];
            const selectableItem = selectableResults.find(
              (si) => si.id === item.id,
            );
            if (selectableItem) {
              handleItemClick(selectableItem);
              const contentText = getContentText(selectableItem, itemText);
              setAnnouncement(
                selectableItem.isSelected
                  ? `${removedText} ${contentText}`
                  : `${selectedText} ${contentText}`,
              );
            }
          } else {
            setAnnouncement(`${selectedText} ${itemText} ${focusedIndex + 1}`);
          }
        }
        break;

      case "Escape":
        event.preventDefault();
        setInternalIsOpen(false);
        setFocusedIndex(-1);
        setAnnouncement(dropdownClosedText);
        break;

      case "Tab":
        if (dropdownIsOpen && focusedIndex >= 0 && focusedIndex < totalItems) {
          event.preventDefault();
          const targetId = isCheckboxList
            ? `${comboboxId}-option-${navigableItems[focusedIndex]?.id}-checkbox`
            : `${comboboxId}-option-${focusedIndex}`;
          document.getElementById(targetId)?.focus();
        } else {
          setInternalIsOpen(false);
          setFocusedIndex(-1);
        }
        break;

      case "Home":
        event.preventDefault();
        if (totalItems > 0) {
          setFocusedIndex(0);
          announceItem(0);
        }
        break;

      case "End":
        event.preventDefault();
        if (totalItems > 0) {
          setFocusedIndex(totalItems - 1);
          announceItem(totalItems - 1);
        }
        break;
    }
  };

  const announceItem = (index: number) => {
    if (index >= 0 && index < totalItems) {
      const item = navigableItems[index];
      if (multiSelect && selectableResults.length > 0) {
        const selectableItem = selectableResults.find(
          (si) => si.id === item.id,
        );
        if (selectableItem) {
          const textContent = getContentText(
            selectableItem,
            `${itemText} ${index + 1} of ${totalItems}`,
          );
          setAnnouncement(textContent);
        }
      } else {
        setAnnouncement(`${itemText} ${index + 1} of ${totalItems}`);
      }
    }
  };

  const handleInputFocus = () => {
    setInternalIsOpen(true);

    // If there's no search term when focusing, notify parent to clear results
    if (!searchTerm.trim()) {
      onSearch?.("");
    }

    onFocus?.();
  };

  const handleInputBlur = (e: React.FocusEvent) => {
    if (
      !e.relatedTarget ||
      containerRef.current?.contains(e.relatedTarget as Node)
    ) {
      return;
    }
    setInternalIsOpen(false);
    setSearchTerm("");
    onSearch?.("");

    // Move currently selected items to confirmed selected items when dropdown loses focus
    if (multiSelect && selectableResultsRef.current.length > 0) {
      const currentlySelected = selectableResultsRef.current.filter(
        (item) => item.isSelected,
      );
      setConfirmedSelectedItems(currentlySelected);
    }

    onBlur?.();
  };

  // Initialize confirmed selected items with initially selected items only on mount
  useEffect(() => {
    if (multiSelect && selectableResults.length > 0) {
      const initiallySelected = selectableResults.filter(
        (item) => item.isSelected,
      );
      setConfirmedSelectedItems(initiallySelected);
    }
  }, [multiSelect]); // Remove selectableResults dependency to prevent real-time updates

  // Check if limit is reached initially and when selection changes
  useEffect(() => {
    if (multiSelect && maximumSelectCount) {
      const currentSelectedCount = selectableResults.filter(
        (item) => item.isSelected,
      ).length;
      setLimitReached(currentSelectedCount >= maximumSelectCount);
    } else {
      setLimitReached(false);
    }
  }, [multiSelect, dropdownIsOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setInternalIsOpen(false);
        setSearchTerm(""); // Clear the input field when clicking outside

        // Move currently selected items to confirmed selected items when clicking outside
        if (multiSelect && selectableResultsRef.current.length > 0) {
          const currentlySelected = selectableResultsRef.current.filter(
            (item) => item.isSelected,
          );
          setConfirmedSelectedItems(currentlySelected);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []); // Remove dependencies to prevent re-running when selectableResults changes

  useEffect(() => {
    if (dropdownIsOpen && focusedIndex >= 0 && listboxRef.current) {
      const optionId =
        multiSelect && selectableResults.length > 0
          ? `${comboboxId}-option-${navigableItems[focusedIndex]?.id}`
          : `${comboboxId}-option-${focusedIndex}`;

      const targetElement = document.getElementById(optionId);
      if (targetElement) {
        targetElement.scrollIntoView({
          block: "nearest",
          behavior: "smooth",
        });
      }
    }
  }, [
    focusedIndex,
    dropdownIsOpen,
    comboboxId,
    multiSelect,
    selectableResults.length,
    navigableItems,
  ]);

  const handleItemClick = (item: SelectableItem, event?: React.MouseEvent) => {
    event?.stopPropagation();

    const totalSelectedCount = selectableResults.filter(
      (i) => i.isSelected,
    ).length;

    if (
      !item.isSelected &&
      multiSelect &&
      maximumSelectCount &&
      totalSelectedCount >= maximumSelectCount
    ) {
      setLimitReached(true);
      return;
    }

    if (item.isSelected) {
      onItemDeselect?.(item);
    } else {
      onItemSelect?.(item);
    }

    // Recalculate after each change
    const nextCount = item.isSelected
      ? totalSelectedCount - 1
      : totalSelectedCount + 1;

    if (multiSelect && maximumSelectCount) {
      setLimitReached(nextCount >= maximumSelectCount);
    } else {
      setLimitReached(false);
    }
  };

  const handleConfirmedItemRemove = (
    item: SelectableItem,
    event?: React.MouseEvent,
  ) => {
    event?.stopPropagation();
    // Also call the deselect handler to update the parent state
    onItemDeselect?.(item);

    // Update confirmed selected items to reflect the deselection
    // but keep the item in the confirmed list until dropdown closes
    // This allows reselection without reordering
    setConfirmedSelectedItems((prev) =>
      prev.map((confirmedItem) =>
        confirmedItem.id === item.id
          ? { ...confirmedItem, isSelected: false }
          : confirmedItem,
      ),
    );
  };

  const renderResults = () => {
    if (multiSelect && selectableResults.length > 0) {
      // Filter out confirmed selected items from the results
      const availableItems = selectableResults.filter(
        (item) =>
          !confirmedSelectedItems.some((confirmed) => confirmed.id === item.id),
      );

      if (availableItems.length === 0) {
        return (
          <div className="text-secondary-text p-4 text-center text-sm">
            {noMoreItemsText}
          </div>
        );
      }

      return availableItems.map((item) => {
        const actualIndex = selectableResults.findIndex(
          (si) => si.id === item.id,
        );
        const isHighlighted = focusedIndex === actualIndex;
        const isDisabled = limitReached && !item.isSelected;

        return (
          <div
            key={item.id}
            id={`${comboboxId}-option-${item.id}`}
            className={`focus-within:bg-primary-background inline-flex items-center justify-start gap-2.5 self-stretch rounded-lg p-2 ${
              isDisabled
                ? "cursor-not-allowed opacity-50"
                : "hover:bg-secondary-background cursor-pointer"
            } ${isHighlighted ? "bg-primary-background" : ""}`}
            onClick={(e) => handleItemClick(item, e)}
            tabIndex={-1}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleItemClick(item);
              } else if (e.key === "Escape") {
                e.preventDefault();
                // Return focus to input
                const inputElement =
                  containerRef.current?.querySelector("input");
                if (inputElement) {
                  inputElement.focus();
                }
              }
            }}
          >
            <Checkbox
              id={`${comboboxId}-option-${item.id}-checkbox`}
              checked={item.isSelected || false}
              disabled={isDisabled}
              ariaLabel={item.ariaLabel}
            />
            <div className="flex-1">{item.content}</div>
          </div>
        );
      });
    } else {
      if (results.length === 0) {
        return (
          <div
            className="text-secondary-text p-4 text-center text-sm"
            role="option"
            aria-selected={false}
          >
            {noResultsFoundText}
          </div>
        );
      }

      return results.map((result, index) => {
        const isHighlighted = focusedIndex === index;

        return (
          <div
            key={`result-${index}`}
            id={`${comboboxId}-option-${index}`}
            className={`focus:bg-primary-background hover:bg-secondary-background cursor-pointer p-2 ${
              isHighlighted ? "bg-primary-background" : ""
            }`}
            onClick={() => {
              setAnnouncement(`${selectedText} ${itemText} ${index + 1}`);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setAnnouncement(`${selectedText} ${itemText} ${index + 1}`);
              } else if (e.key === "Escape") {
                e.preventDefault();
                // Return focus to input
                const inputElement =
                  containerRef.current?.querySelector("input");
                if (inputElement) {
                  inputElement.focus();
                }
              }
            }}
            role="option"
            aria-selected={false}
            tabIndex={-1}
          >
            {result}
          </div>
        );
      });
    }
  };

  const renderSelectedItems = () => {
    if (multiSelect && selectableResults.length > 0) {
      // Use confirmed selected items instead of real-time selected items

      return confirmedSelectedItems.map((item) => {
        const currentItem = selectableResults.find((si) => si.id === item?.id);
        // Check if this item is currently selected in the parent state
        // If the item has isSelected: false in confirmedSelectedItems, it was deselected locally
        const isCurrentlySelected =
          item.isSelected !== false && currentItem?.isSelected !== false;

        return (
          <div key={`selected-${item.id}`} className="flex w-full items-center">
            <div
              className="hover:bg-secondary-background flex w-full cursor-pointer items-center justify-start gap-2.5 rounded-lg p-2"
              tabIndex={-1}
              onClick={(e) => {
                if (isCurrentlySelected) {
                  handleConfirmedItemRemove(item, e);
                } else {
                  // If it's deselected, reselect it
                  onItemSelect?.(item);
                  setConfirmedSelectedItems((prev) =>
                    prev.map((confirmedItem) =>
                      confirmedItem.id === item.id
                        ? { ...confirmedItem, isSelected: true }
                        : confirmedItem,
                    ),
                  );
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  if (isCurrentlySelected) {
                    handleConfirmedItemRemove(item);
                  } else {
                    // If it's deselected, reselect it
                    onItemSelect?.(item);
                    setConfirmedSelectedItems((prev) =>
                      prev.map((confirmedItem) =>
                        confirmedItem.id === item.id
                          ? { ...confirmedItem, isSelected: true }
                          : confirmedItem,
                      ),
                    );
                  }
                }
              }}
            >
              <Checkbox
                checked={isCurrentlySelected}
                ariaLabel={item.ariaLabel}
              />
              <div className="flex-1">{item.content}</div>
            </div>
          </div>
        );
      });
    } else {
      return selectedItems.map((item, index) => (
        <div key={`selected-${index}`} className="flex items-center">
          {item}
        </div>
      ));
    }
  };

  const hasSelectedItems =
    multiSelect && selectableResults.length > 0
      ? confirmedSelectedItems.length > 0
      : selectedItems.length > 0;

  const renderInputComponent = () => (
    <>
      {label && (
        <span id={`${comboboxId}-label`} className="subtitle3">
          {label}
        </span>
      )}

      <InputField
        id={searchInputId}
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => handleSearch(e.target.value)}
        onFocus={handleInputFocus}
        onKeyDown={handleKeyDown}
        variant="sm"
        className="w-full self-stretch"
        aria-controls={dropdownIsOpen ? listboxId : undefined}
        aria-activedescendant={
          focusedIndex >= 0 && dropdownIsOpen && !isCheckboxList
            ? `${comboboxId}-option-${focusedIndex}`
            : undefined
        }
        aria-label={inputAriaLabel}
        aria-labelledby={
          label && !inputAriaLabel ? `${comboboxId}-label` : undefined
        }
      />
    </>
  );

  const renderPopperContent = () => (
    <div>
      {multiSelect && limitReached && (
        <div
          className={`${variant === "combined" ? "relative" : "absolute top-0 w-full"} z-10 mr-4 flex gap-1 bg-white/75 px-2 pr-2`}
        >
          <InfoIcon
            width={16}
            height={16}
            className="text-semantic-red-accent"
          />
          <div className="text-semantic-red-text font-family-sans body3">
            {maximumReachedMessage}
          </div>
        </div>
      )}
      <div
        className="flex-col self-stretch overflow-x-hidden overflow-y-auto"
        style={{ maxHeight }}
      >
        {multiSelect && hasSelectedItems && (
          <>
            <div
              id={selectedItemsId}
              className={`inline-flex flex-shrink-0 items-center justify-start gap-2.5 self-stretch rounded-lg px-2 ${variant === "combined" ? "pt-4" : "pt-2"}`}
              role="group"
              aria-label={
                selectedItemsLabel || selectedItemsAriaLabel || undefined
              }
            >
              <div className="flex items-start justify-start gap-1">
                <div className="flex items-center justify-center gap-2 overflow-hidden rounded-[64px] py-0.5 pr-4">
                  <div className="text-secondary-text body3 justify-start leading-none">
                    {selectedItemsLabel}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="flex flex-shrink-0 flex-col gap-1 self-stretch p-2"
              role="group"
              aria-label={selectedItemsRemoveAriaLabel}
            >
              {renderSelectedItems()}
            </div>

            <div
              className="border-secondary-accent h-0 w-full flex-shrink-0 border-t"
              role="separator"
            ></div>
          </>
        )}

        <div
          id={listboxId}
          ref={listboxRef}
          role={isCheckboxList ? "group" : "listbox"}
          aria-multiselectable={isCheckboxList ? undefined : multiSelect}
          aria-label={label || searchResultsAriaLabel}
        >
          <div
            className="flex flex-col self-stretch p-2"
            role="group"
            aria-label={availableOptionsAriaLabel}
          >
            {renderResults()}
          </div>
        </div>
      </div>
    </div>
  );

  const isCombined = variant === "combined";

  return (
    <div
      ref={containerRef}
      className={`${isCombined ? "" : "relative"}inline-flex w-72 flex-col items-start justify-start gap-2 ${className}`}
      role="combobox"
      aria-expanded={dropdownIsOpen}
      aria-haspopup={isCheckboxList ? "dialog" : "listbox"}
      aria-controls={dropdownIsOpen ? listboxId : undefined}
      aria-owns={dropdownIsOpen ? listboxId : undefined}
      onBlur={handleInputBlur}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !dropdownIsOpen) return;
        setInternalIsOpen(false);
        setFocusedIndex(-1);
        setAnnouncement(dropdownClosedText);
        if (onClose) {
          e.stopPropagation();
          onClose();
        }
      }}
    >
      {/* Screen reader announcements */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only absolute h-1 w-1 overflow-hidden"
      >
        {announcement}
      </div>

      {isCombined ? (
        hasCard ? (
          <Card className="w-full overflow-hidden bg-white">
            {renderInputComponent()}
            {dropdownIsOpen && renderPopperContent()}
          </Card>
        ) : (
          <div className="w-full overflow-hidden">
            {renderInputComponent()}
            {dropdownIsOpen && renderPopperContent()}
          </div>
        )
      ) : (
        <>
          {/* Input Section */}
          {hasCard ? (
            <Card className="self-stretch bg-white">
              {renderInputComponent()}
            </Card>
          ) : (
            <div className="w-full">{renderInputComponent()}</div>
          )}

          {/* Results Section */}
          {dropdownIsOpen && (
            <div
              className={`absolute top-full left-0 z-50 mt-1 ${popperWidth || "w-full"} overflow-hidden rounded-lg bg-white shadow-lg`}
              style={{ maxHeight }}
            >
              {renderPopperContent()}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AutoCompleteDropdown;
