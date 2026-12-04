import React, {
  useState,
  useRef,
  useEffect,
  useId,
  KeyboardEvent,
  cloneElement,
  isValidElement,
} from "react";
import DropdownArrowIcon from "../../../icons/DropdownArrowIcon";
import { SearchIcon, PlusIcon } from "../../../icons";
import InputField from "../InputField/InputField";
import { Button } from "../../atoms";

export interface DropdownOption {
  label: React.ReactNode | string;
  value: string | number;
  id: string | number;
}

export type DropdownValue = string | number | DropdownOption;

export interface TriggerProps {
  onClick: () => void;
  onKeyDown: (event: KeyboardEvent) => void;
  ref: React.RefObject<HTMLElement | null>;
  "aria-expanded": boolean;
  "aria-haspopup": "listbox";
  "aria-controls"?: string;
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
  "aria-invalid"?: boolean;
  "aria-required"?: boolean;
  "aria-errormessage"?: string;
}

export interface DropdownWithSearchablePopupProps {
  // Data props
  options?: DropdownValue[];
  value?: DropdownValue | null;
  onChange?: (value: DropdownValue | null) => void;
  onSearch?: (searchTerm: string) => void;

  // Display props
  placeholder?: string;
  searchPlaceholder?: string;
  noResultsText?: string;

  // Accessibility props
  label?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
  ariaInvalid?: boolean;
  ariaRequired?: boolean;
  ariaErrorMessage?: string;

  // Screen reader texts
  screenReaderTexts?: {
    dropdownButton?: string; // e.g., "Open dropdown"
    dropdownButtonCollapsed?: string; // e.g., "Dropdown collapsed"
    dropdownButtonExpanded?: string; // e.g., "Dropdown expanded"
    searchInput?: string; // e.g., "Search options"
    optionsAvailable?: string; // e.g., "options available"
    optionSelected?: string; // e.g., "selected"
    noOptions?: string; // e.g., "No options available"
    useArrowKeys?: string; // e.g., "Use arrow keys to navigate options"
    pressEnterToSelect?: string; // e.g., "Press Enter to select"
    pressEscapeToClose?: string; // e.g., "Press Escape to close"
  };

  // Layout props
  width?: string;
  popupWidth?: string;
  popupAlignment?: "left" | "right" | "center";
  /**
   * Custom pixel nudge applied to the popup on top of `popupAlignment`.
   * `x` moves horizontally (positive = right, negative = left) and `y`
   * moves vertically (positive = down, negative = up). Works in both the
   * default absolute mode and `useFixedPosition` mode.
   */
  popupOffset?: { x?: number; y?: number };
  maxHeight?: string;
  useFixedPosition?: boolean;

  // Feature toggles
  searchable?: boolean;
  clearable?: boolean;
  disabled?: boolean;

  // Footer action props
  showAction?: boolean;
  actionText?: string;
  actionIcon?: React.ReactNode;
  onAction?: () => void;
  actionFixed?: boolean;

  // Footer secondary action props
  showSecondaryAction?: boolean;
  secondaryActionText?: string;
  secondaryActionIcon?: React.ReactNode;
  onSecondaryAction?: () => void;
  secondaryActionFixed?: boolean;

  // Recent items section
  showRecentItems?: boolean;
  recentItems?: DropdownValue[];
  recentItemsLabel?: string;

  // Styling props
  triggerClassName?: string;
  dropdownClassName?: string;
  optionClassName?: string;

  // Custom renderers
  renderTrigger?: (
    value: DropdownValue | null,
    isOpen: boolean,
    disabled: boolean,
    triggerProps: TriggerProps,
  ) => React.ReactNode;
  renderOption?:
    | ((
        option: DropdownValue,
        index: number,
        onSelect: (option: DropdownValue) => void,
      ) => React.ReactNode)
    | null;
  renderNoResults?: (searchTerm: string) => React.ReactNode;
}

export const DropdownWithSearchablePopup: React.FC<
  DropdownWithSearchablePopupProps
> = ({
  // Data props
  options = [],
  value = null,
  onChange = () => {},
  onSearch = () => {},

  // Display props
  placeholder,
  searchPlaceholder,
  noResultsText,

  // Accessibility props
  label,
  ariaLabel,
  ariaLabelledBy,
  ariaDescribedBy,
  ariaInvalid = false,
  ariaRequired = false,
  ariaErrorMessage,
  screenReaderTexts = {},

  // Layout props
  width = "w-full",
  popupWidth = "w-full", // Independent popup width
  popupAlignment = "left", // "left", "right", "center"
  popupOffset, // Custom { x, y } pixel nudge on top of popupAlignment
  maxHeight = "max-h-64",
  useFixedPosition = false,

  // Feature toggles
  searchable = true,
  disabled = false,

  // Footer action props
  showAction = false,
  actionText = "",
  actionIcon = null,
  onAction = () => {},
  actionFixed = true,

  // Footer secondary action props
  showSecondaryAction = false,
  secondaryActionText = "",
  secondaryActionIcon = null,
  onSecondaryAction = () => {},
  secondaryActionFixed = true,

  // Recent items section
  showRecentItems = false,
  recentItems = [],

  // Styling props
  triggerClassName = "",
  dropdownClassName = "",
  optionClassName = "",

  // Custom renderers
  renderTrigger = null,
  renderOption = null,
  renderNoResults = null,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [announceText, setAnnounceText] = useState("");
  const [dropdownPosition, setDropdownPosition] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLDivElement>(null);

  // Generate unique IDs for accessibility
  const dropdownId = useId();
  const listboxId = `${dropdownId}-listbox`;
  const searchId = `${dropdownId}-search`;
  const labelId = `${dropdownId}-label`;
  const announceId = `${dropdownId}-announce`;

  // Filter options based on search term
  const filteredOptions =
    searchable && searchTerm
      ? options.filter((option) => {
          const searchValue =
            typeof option === "object" && option !== null
              ? typeof option.label === "string"
                ? option.label
                : String(option.value)
              : String(option);
          return searchValue.toLowerCase().includes(searchTerm.toLowerCase());
        })
      : options;

  const isShowingRecentItems =
    showRecentItems && recentItems.length > 0 && !searchTerm;
  const visibleOptions = isShowingRecentItems ? recentItems : filteredOptions;

  const getOptionId = (index: number) => `${listboxId}-option-${index}`;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchTerm("");
        setFocusedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset focused index when options change but not when search term changes
  useEffect(() => {
    setFocusedIndex(-1);
  }, [filteredOptions.length]);

  useEffect(() => {
    if (!isOpen || document.activeElement !== document.body) return;

    if (searchable) {
      document.getElementById(searchId)?.focus();
    } else {
      listboxRef.current?.focus();
    }
  }, [options, recentItems, searchTerm, isOpen, searchable, searchId]);

  // Calculate dropdown position when it opens (only for fixed positioning)
  useEffect(() => {
    if (!useFixedPosition) return;

    const updateDropdownPosition = () => {
      if (dropdownRef.current) {
        const rect = dropdownRef.current.getBoundingClientRect();
        setDropdownPosition({
          top: rect.bottom,
          left: rect.left,
          width: rect.width,
        });
      }
    };

    updateDropdownPosition();
  }, [isOpen, useFixedPosition]);

  // Shared keyboard navigation logic
  const handleKeyboardNavigation = (
    event: KeyboardEvent | KeyboardEvent<HTMLInputElement>,
    context: "trigger" | "search",
  ) => {
    if (disabled) return;

    switch (event.key) {
      case "Enter": {
        event.preventDefault();
        if (context === "trigger" && !isOpen) {
          openDropdown();
        } else if (focusedIndex >= 0 && focusedIndex < visibleOptions.length) {
          const selectedOption = visibleOptions[focusedIndex];
          handleSelectOption(selectedOption);
        } else if (visibleOptions.length > 0 && context === "search") {
          // Select first option if no option is focused (search only)
          handleSelectOption(visibleOptions[0]);
        }
        break;
      }
      case " ": {
        // Space key only applies to trigger button, not search input
        if (context === "trigger") {
          event.preventDefault();
          if (!isOpen) {
            openDropdown();
          } else if (
            focusedIndex >= 0 &&
            focusedIndex < visibleOptions.length
          ) {
            const selectedOption = visibleOptions[focusedIndex];
            handleSelectOption(selectedOption);
          }
        }
        break;
      }
      case "Escape": {
        if (isOpen) {
          event.preventDefault();
          event.nativeEvent.stopImmediatePropagation();
          closeDropdown();
          buttonRef.current?.focus();
        }
        break;
      }
      case "ArrowDown": {
        event.preventDefault();
        if (context === "trigger" && !isOpen) {
          openDropdown();
        } else if (visibleOptions.length > 0) {
          const nextIndex =
            focusedIndex < visibleOptions.length - 1 ? focusedIndex + 1 : 0;
          focusOptionAt(nextIndex);
        }
        break;
      }
      case "ArrowUp": {
        event.preventDefault();
        if (context === "trigger" && !isOpen) {
          openDropdown();
        } else if (visibleOptions.length > 0) {
          const prevIndex =
            focusedIndex > 0 ? focusedIndex - 1 : visibleOptions.length - 1;
          focusOptionAt(prevIndex);
        }
        break;
      }
      case "Home": {
        if (context !== "search" && isOpen && visibleOptions.length > 0) {
          event.preventDefault();
          focusOptionAt(0);
        }
        break;
      }
      case "End": {
        if (context !== "search" && isOpen && visibleOptions.length > 0) {
          event.preventDefault();
          focusOptionAt(visibleOptions.length - 1);
        }
        break;
      }
      case "Tab": {
        if (isOpen) {
          closeDropdown();
        }
        break;
      }
    }
  };

  // Handle keyboard navigation for trigger button
  const handleKeyDown = (event: KeyboardEvent) => {
    handleKeyboardNavigation(event, "trigger");
  };

  // Handle keyboard navigation for search input
  const handleSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (
      (event.key === "ArrowDown" || event.key === "ArrowUp") &&
      visibleOptions.length > 0
    ) {
      event.preventDefault();
      focusOptionAt(event.key === "ArrowDown" ? 0 : visibleOptions.length - 1);
      return;
    }

    handleKeyboardNavigation(event, "search");
  };

  const focusOptionAt = (index: number) => {
    const option = document.getElementById(getOptionId(index));
    if (!option) return;

    setFocusedIndex(index);
    option.focus();
  };

  const focusSearchInput = () => {
    setFocusedIndex(-1);
    document.getElementById(searchId)?.focus();
  };

  const handleListboxKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target === listboxRef.current) {
      handleKeyboardNavigation(event, "trigger");
      return;
    }

    const currentIndex = visibleOptions.findIndex(
      (_, index) => getOptionId(index) === target.id,
    );
    if (currentIndex === -1) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusOptionAt((currentIndex + 1) % visibleOptions.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusOptionAt(
          (currentIndex - 1 + visibleOptions.length) % visibleOptions.length,
        );
        break;
      case "Home":
        event.preventDefault();
        focusOptionAt(0);
        break;
      case "End":
        event.preventDefault();
        focusOptionAt(visibleOptions.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        target.click();
        break;
      case "Escape":
        event.preventDefault();
        event.nativeEvent.stopImmediatePropagation();
        closeDropdown();
        buttonRef.current?.focus();
        break;
      case "Tab":
        if (event.shiftKey && searchable) {
          event.preventDefault();
          focusSearchInput();
        } else {
          closeDropdown();
        }
        break;
    }
  };

  // Open dropdown with accessibility announcements
  const openDropdown = () => {
    setIsOpen(true);
    setFocusedIndex(-1);

    // Announce dropdown opened and available options
    const optionCount = filteredOptions.length;
    let announcement = screenReaderTexts.dropdownButtonExpanded || "";
    if (optionCount > 0 && screenReaderTexts.optionsAvailable) {
      announcement += ` ${optionCount} ${screenReaderTexts.optionsAvailable}`;
    }
    if (screenReaderTexts.useArrowKeys) {
      announcement += ` ${screenReaderTexts.useArrowKeys}`;
    }
    setAnnounceText(announcement);

    // Focus search input if searchable, otherwise focus the listbox
    setTimeout(() => {
      if (searchable) {
        const searchInput = document.getElementById(
          searchId,
        ) as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        }
      } else if (listboxRef.current) {
        listboxRef.current.focus();
      }
    }, 100);
  };

  // Close dropdown
  const closeDropdown = () => {
    setIsOpen(false);
    setSearchTerm("");
    setFocusedIndex(-1);
    setAnnounceText(screenReaderTexts.dropdownButtonCollapsed || "");
  };

  // Get display value for selected option (for trigger display)
  const getDisplayValue = (option: DropdownValue | null): React.ReactNode => {
    if (!option) return placeholder;

    if (typeof option === "object" && option !== null) {
      // For DropdownOption objects, use the label property
      if (option.label) {
        return option.label;
      }

      // Fallback to value if label is empty
      const valueValue = String(option.value);
      if (valueValue && valueValue !== "") return valueValue;

      // Last resort - return empty string
      return "";
    }

    // For primitive values (string, number)
    return String(option);
  };

  // Get option value
  const getOptionValue = (option: DropdownValue) => {
    return typeof option === "object" && option !== null
      ? option.value || option
      : option;
  };

  // Check if option is selected
  const isOptionSelected = (option: DropdownValue): boolean => {
    if (!value) return false;
    return getOptionValue(option) === getOptionValue(value);
  };

  // Handle option selection
  const handleSelectOption = (option: DropdownValue) => {
    onChange?.(option);
    setAnnounceText(
      `${getDisplayValue(option)} ${screenReaderTexts.optionSelected || ""}`,
    );
    closeDropdown();

    // Return focus to trigger
    setTimeout(() => {
      buttonRef.current?.focus();
    }, 100);
  };

  // Get popup alignment classes
  const getPopupAlignment = () => {
    switch (popupAlignment) {
      case "right":
        return "right-0";
      case "center":
        return "left-1/2 transform -translate-x-1/2";
      case "left":
      default:
        return "left-0";
    }
  };

  // Custom pixel nudge applied on top of popupAlignment
  const offsetX = popupOffset?.x ?? 0;
  const offsetY = popupOffset?.y ?? 0;
  const hasOffset = offsetX !== 0 || offsetY !== 0;

  // Build the popup's inline style for both positioning modes, folding in the offset.
  const getPopupStyle = (): React.CSSProperties | undefined => {
    // Fixed mode already positions via measured top/left; just add the offset.
    if (useFixedPosition) {
      if (!dropdownPosition) return undefined;
      return {
        top: `${dropdownPosition.top + offsetY}px`,
        left: `${dropdownPosition.left + offsetX}px`,
        width: `${dropdownPosition.width}px`,
      };
    }

    // Absolute mode is positioned via alignment classes; apply the offset with a
    // transform. Preserve the centering translate when popupAlignment is "center".
    if (!hasOffset) return undefined;

    if (popupAlignment === "center") {
      const sign = offsetX >= 0 ? "+" : "-";
      return {
        transform: `translate(calc(-50% ${sign} ${Math.abs(offsetX)}px), ${offsetY}px)`,
      };
    }

    return { transform: `translate(${offsetX}px, ${offsetY}px)` };
  };

  // Default trigger renderer
  const defaultTriggerRenderer = () => {
    const displayValue = getDisplayValue(value);
    return (
      <div className="w-full">
        <Button
          variant="tertiary"
          size="md"
          icon={
            <div
              className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
            >
              <DropdownArrowIcon className="text-secondary-text size-4" />
            </div>
          }
          iconPosition="end"
          className={`w-full justify-between rounded-lg focus:ring-inset ${triggerClassName}`}
          onClick={() =>
            !disabled && (isOpen ? closeDropdown() : openDropdown())
          }
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={isOpen ? listboxId : undefined}
          aria-describedby={ariaDescribedBy}
          aria-labelledby={label ? labelId : ariaLabelledBy}
          aria-label={
            ariaLabel || (!label ? screenReaderTexts.dropdownButton : undefined)
          }
          aria-invalid={ariaInvalid}
          aria-required={ariaRequired}
          aria-errormessage={
            ariaInvalid && ariaErrorMessage ? ariaErrorMessage : undefined
          }
        >
          {typeof displayValue === "string" ? (
            <span
              className="min-w-0 flex-1 truncate text-left"
              title={displayValue}
            >
              {displayValue}
            </span>
          ) : (
            displayValue
          )}
        </Button>
      </div>
    );
  };

  // Default option renderer
  const defaultOptionRenderer = (option: DropdownValue, index: number) => {
    const isObject = typeof option === "object" && option !== null;
    const displayContent = isObject
      ? typeof option.label === "string"
        ? option.label
        : String(option.value)
      : String(option);

    const isSelected = isOptionSelected(option);
    const isFocused = focusedIndex === index;
    const optionId = getOptionId(index);

    return (
      <div
        key={String(getOptionValue(option)) || index}
        id={optionId}
        role="option"
        aria-selected={isSelected}
        title={displayContent}
        className={`min-w-0 cursor-pointer truncate px-3 py-2 text-sm transition-colors ${isFocused ? "bg-[var(--color-primary-background)] text-[var(--color-primary-text)]" : "hover:bg-[var(--color-secondary-background)]"} ${isSelected ? "font-medium" : ""} ${optionClassName}`}
        onClick={() => handleSelectOption(option)}
        onMouseEnter={() => setFocusedIndex(index)}
        onFocus={() => setFocusedIndex(index)}
        tabIndex={-1}
      >
        {displayContent}
        {isSelected && (
          <span className="sr-only">{screenReaderTexts.optionSelected}</span>
        )}
      </div>
    );
  };

  const renderOptionAt = (option: DropdownValue, index: number) => {
    if (!renderOption) return defaultOptionRenderer(option, index);

    const element = renderOption(option, index, handleSelectOption);
    if (!isValidElement<React.HTMLAttributes<HTMLElement>>(element)) {
      return element;
    }

    const optionId = getOptionId(index);

    if (typeof element.type === "string") {
      return cloneElement(element, {
        id: optionId,
        tabIndex: element.props.tabIndex ?? -1,
      });
    }

    const isFocused = focusedIndex === index;

    const handleWrappedOptionClick = (
      event: React.MouseEvent<HTMLDivElement>,
    ) => {
      if (event.target !== event.currentTarget) return;

      const content = event.currentTarget.firstElementChild;
      if (content instanceof HTMLElement) content.click();
    };

    return (
      <div
        key={element.key ?? String(getOptionValue(option))}
        id={optionId}
        role="option"
        aria-selected={isOptionSelected(option)}
        tabIndex={-1}
        className={`focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-black ${isFocused ? "bg-[var(--color-primary-background)] text-[var(--color-primary-text)]" : ""}`}
        onFocus={() => setFocusedIndex(index)}
        onClick={handleWrappedOptionClick}
      >
        {element}
      </div>
    );
  };

  // Default no results renderer
  const defaultNoResultsRenderer = () => (
    <div className="self-stretch px-4 py-3 text-center font-sans text-sm font-normal text-[var(--color-secondary-icon)]">
      {noResultsText}
    </div>
  );

  return (
    <div
      className={`${width} relative inline-flex flex-col items-end justify-start gap-2`}
      ref={dropdownRef}
    >
      {/* Label */}
      {label && (
        <label id={labelId} className="subtitle1 self-start text-black">
          {label}
          {ariaRequired && (
            <span className="text-semantic-red-text ml-1" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      {/* Live region for announcements */}
      <div
        id={announceId}
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {announceText}
      </div>

      {/* Trigger */}
      <div className="inline-flex items-start justify-start self-stretch">
        <div
          className={`inline-flex flex-1 flex-col items-start justify-start gap-1 overflow-hidden rounded-lg ${renderTrigger ? "p-1" : ""}`}
        >
          {renderTrigger
            ? renderTrigger(value, isOpen, disabled, {
                onClick: () =>
                  !disabled && (isOpen ? closeDropdown() : openDropdown()),
                onKeyDown: handleKeyDown,
                ref: buttonRef,
                "aria-expanded": isOpen,
                "aria-haspopup": "listbox",
                "aria-controls": isOpen ? listboxId : undefined,
                "aria-describedby": ariaDescribedBy,
                "aria-labelledby": label ? labelId : ariaLabelledBy,
                "aria-label":
                  ariaLabel ||
                  (!label ? screenReaderTexts.dropdownButton : undefined),
                "aria-invalid": ariaInvalid,
                "aria-required": ariaRequired,
                "aria-errormessage":
                  ariaInvalid && ariaErrorMessage
                    ? ariaErrorMessage
                    : undefined,
              })
            : defaultTriggerRenderer()}
        </div>
      </div>

      {/* Dropdown panel */}
      {isOpen && !disabled && (useFixedPosition ? dropdownPosition : true) && (
        <div
          className={`${popupWidth} ${useFixedPosition ? "fixed" : "absolute top-full"} z-50 mt-1 flex flex-col overflow-hidden rounded-xl bg-white shadow-lg ${!useFixedPosition ? getPopupAlignment() : ""} ${dropdownClassName}`}
          style={getPopupStyle()}
          role="dialog"
          aria-labelledby={label ? labelId : undefined}
          aria-label={
            !label ? ariaLabel || screenReaderTexts.dropdownButton : undefined
          }
        >
          {/* Search input - Fixed at top, not scrollable */}
          {searchable && (
            <div className="self-stretch bg-white px-4 pt-3 pb-2">
              <div className="flex-1">
                <InputField
                  id={searchId}
                  type="search"
                  placeholder={searchPlaceholder}
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    onSearch(e.target.value);
                  }}
                  onKeyDown={handleSearchKeyDown}
                  variant="sm"
                  className="w-full rounded-lg border-none bg-zinc-100"
                  rightIcon={<SearchIcon />}
                  aria-label={screenReaderTexts.searchInput}
                  aria-controls={listboxId}
                  {...(focusedIndex >= 0 && {
                    "aria-activedescendant": getOptionId(focusedIndex),
                  })}
                />
              </div>
            </div>
          )}

          {/* Main content container */}
          <div className={`flex flex-col ${actionFixed ? "flex-1" : ""}`}>
            {/* Options list - Scrollable container */}
            <div
              ref={listboxRef}
              id={listboxId}
              role="listbox"
              aria-multiselectable="false"
              {...(focusedIndex >= 0 && {
                "aria-activedescendant": getOptionId(focusedIndex),
              })}
              className={`${actionFixed ? "flex-1" : ""} overflow-x-hidden overflow-y-auto ${maxHeight} focus:outline-none`}
              tabIndex={searchable ? -1 : 0}
              onKeyDown={handleListboxKeyDown}
            >
              {/* Render recent items first if no search term */}
              {isShowingRecentItems && (
                <>
                  {recentItems.map((item, index) =>
                    renderOptionAt(item, index),
                  )}
                </>
              )}

              {/* Render filtered options */}
              {searchTerm
                ? // When searching, show filtered results or no results
                  filteredOptions.length > 0
                  ? filteredOptions.map((option, index) =>
                      renderOptionAt(option, index),
                    )
                  : renderNoResults
                    ? renderNoResults(searchTerm)
                    : defaultNoResultsRenderer()
                : // When not searching, show all options (unless recent items are shown instead)
                  !isShowingRecentItems &&
                  filteredOptions.map((option, index) =>
                    renderOptionAt(option, index),
                  )}

              {/* Secondary action button - scrollable with content */}
              {showSecondaryAction && !secondaryActionFixed && (
                <button
                  type="button"
                  onClick={() => {
                    onSecondaryAction();
                    closeDropdown();
                  }}
                  className="body3 hover:bg-secondary-background flex w-full items-center gap-2 rounded px-4 py-3 transition-colors"
                >
                  {secondaryActionIcon}
                  {secondaryActionText}
                </button>
              )}

              {/* Action button - scrollable with content */}
              {showAction && !actionFixed && (
                <button
                  type="button"
                  onClick={() => {
                    onAction();
                    closeDropdown();
                  }}
                  className="body3 hover:bg-secondary-background flex w-full items-center gap-2 rounded px-4 py-3 transition-colors"
                >
                  {actionIcon || <PlusIcon />}
                  {actionText}
                </button>
              )}
            </div>

            {/* Secondary action button - fixed at bottom */}
            {showSecondaryAction && secondaryActionFixed && (
              <button
                type="button"
                onClick={() => {
                  onSecondaryAction();
                  closeDropdown();
                }}
                className="body3 hover:bg-secondary-background flex w-full items-center gap-2 rounded px-4 py-3 transition-colors"
              >
                {secondaryActionIcon}
                {secondaryActionText}
              </button>
            )}

            {/* Action button - fixed at bottom */}
            {showAction && actionFixed && (
              <button
                type="button"
                onClick={() => {
                  onAction();
                  closeDropdown();
                }}
                className="body3 hover:bg-secondary-background flex w-full items-center gap-2 rounded px-4 py-3 transition-colors"
              >
                {actionIcon || <PlusIcon />}
                {actionText}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DropdownWithSearchablePopup;
