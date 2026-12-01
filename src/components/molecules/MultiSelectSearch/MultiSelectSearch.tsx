import React, {
  useState,
  ReactNode,
  useRef,
  useEffect,
  forwardRef,
} from "react";
import { CloseIcon, SearchIcon } from "../../../icons";
import { FontFamily } from "@tiptap/extension-text-style";

export interface OptionType {
  id: string | number;
  label: string;
}

export interface MultiSelectSearchProps {
  options: OptionType[];
  customDropdown?: ReactNode;
  renderCustomChip?: (option: OptionType, onRemove: () => void) => ReactNode;
  showDropdown?: boolean;
  isMultiSelect?: boolean;
  onOptionSelect?: (selectedOptions: OptionType[]) => void;
  onSearchChange?: (searchText: string) => void;
  selectedOptions?: OptionType[];
  placeholder: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
  emptyResultsMessage?: string;
  searchInputId?: string;
  className?: string;
  dropdownClassName?: string;
  chipClassName?: string;
  clearSearchOnSelect?: boolean;
  searchText?: string;
  showClearAllButton?: boolean;
}

const MultiSelectSearch = forwardRef<HTMLInputElement, MultiSelectSearchProps>(
  (
    {
      options,
      customDropdown,
      renderCustomChip,
      showDropdown = true,
      isMultiSelect = true,
      onOptionSelect,
      onSearchChange,
      selectedOptions: externalSelectedOptions,
      placeholder,
      ariaLabel,
      ariaLabelledBy,
      ariaDescribedBy,
      emptyResultsMessage,
      searchInputId,
      className = "",
      dropdownClassName = "",
      chipClassName = "",
      searchText: externalSearchText,
      showClearAllButton = true,
    },
    ref,
  ) => {
    const [internalSelectedOptions, setInternalSelectedOptions] = useState<
      OptionType[]
    >([]);
    const selectedOptions = externalSelectedOptions ?? internalSelectedOptions;
    const [internalSearchText, setInternalSearchText] = useState<string>("");
    const searchText = externalSearchText ?? internalSearchText;
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const actualRef = (ref as React.RefObject<HTMLInputElement>) || inputRef;

    const updateSelectedOptions = (newSelectedOptions: OptionType[]) => {
      if (externalSelectedOptions) {
        if (onOptionSelect) {
          onOptionSelect(newSelectedOptions);
        }
      } else {
        setInternalSelectedOptions(newSelectedOptions);
        if (onOptionSelect) {
          onOptionSelect(newSelectedOptions);
        }
      }
    };

    const updateSearchText = (newSearchText: string) => {
      if (externalSearchText !== undefined) {
        if (onSearchChange) {
          onSearchChange(newSearchText);
        }
      } else {
        setInternalSearchText(newSearchText);
        if (onSearchChange) {
          onSearchChange(newSearchText);
        }
      }
    };

    const selectOption = (optionId: string | number) => {
      const option = options.find((opt) => opt.id === optionId);
      if (!option) return;

      if (isMultiSelect) {
        if (!selectedOptions.some((item) => item.id === option.id)) {
          updateSelectedOptions([...selectedOptions, option]);
        }
      } else {
        updateSelectedOptions([option]);
      }

      updateSearchText("");
    };

    const filterOptions = options.filter((option) =>
      option.label.toLowerCase().includes(searchText.toLowerCase()),
    );

    const removeOption = (option: OptionType) => {
      const newOptions = selectedOptions.filter(
        (item) => item.id !== option.id,
      );
      updateSelectedOptions(newOptions);
      updateSearchText("");
    };

    const clearInputFields = () => {
      updateSelectedOptions([]);
      updateSearchText("");
      actualRef.current?.focus();
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (
        e.key === "Backspace" &&
        searchText === "" &&
        selectedOptions.length
      ) {
        removeOption(selectedOptions[selectedOptions.length - 1]);
      }
      if (e.key === "Escape") {
        clearInputFields();
      }

      if (
        showDropdown &&
        (e.key === "ArrowDown" || e.key === "ArrowUp") &&
        dropdownRef.current
      ) {
        e.preventDefault();
        const focusableItems = Array.from(
          dropdownRef.current.querySelectorAll('[role="option"]'),
        ) as HTMLElement[];
        if (focusableItems.length) {
          const targetIndex =
            e.key === "ArrowDown" ? 0 : focusableItems.length - 1;
          (focusableItems[targetIndex] as HTMLElement).focus();
        }
      }
    };

    useEffect(() => {
      const handleDropdownKeyNav = (e: KeyboardEvent) => {
        if (!showDropdown || !dropdownRef.current) return;

        const focusableItems = Array.from(
          dropdownRef.current.querySelectorAll('[role="option"]'),
        ) as HTMLElement[];

        if (!focusableItems.length) return;

        const currentIndex = focusableItems.findIndex(
          (item) => item === document.activeElement,
        );
        if (currentIndex === -1) return;

        if (e.key === "ArrowDown" && currentIndex < focusableItems.length - 1) {
          e.preventDefault();
          focusableItems[currentIndex + 1].focus();
        } else if (e.key === "ArrowUp" && currentIndex > 0) {
          e.preventDefault();
          focusableItems[currentIndex - 1].focus();
        }
      };

      document.addEventListener("keydown", handleDropdownKeyNav);
      return () => {
        document.removeEventListener("keydown", handleDropdownKeyNav);
      };
    }, [showDropdown]);

    const renderChip = (option: OptionType, index: number) => {
      if (renderCustomChip) {
        return renderCustomChip(option, () => removeOption(option));
      }

      return (
        <div
          key={index}
          className={`flex max-w-full flex-shrink items-center gap-1 rounded-full bg-[var(--color-secondary-accent)] px-2 py-1 text-sm ${chipClassName}`}
          role="listitem"
        >
          <span
            className="truncate font-[var(--font-family-sans)]"
            style={{
              fontFamily: "var(--font-family-sans)",
            }}
          >
            {option.label}
          </span>
          <button
            type="button"
            onClick={() => removeOption(option)}
            aria-label={`Remove ${option.label}`}
            className="flex h-4 w-4 flex-shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--color-tertiary-background)] focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:outline-none"
          >
            <CloseIcon className="h-3 w-3" />
          </button>
        </div>
      );
    };

    return (
      <div
        className={`flex flex-col gap-4 font-[var(--font-family-sans)] ${className}`}
      >
        <div
          className="bg-tertiary-background relative flex items-center rounded-md px-3 py-2"
          role={isMultiSelect ? "combobox" : "search"}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          aria-expanded={showDropdown && filterOptions.length > 0}
          aria-haspopup="listbox"
          tabIndex={0}
        >
          <div
            className="flex max-h-24 flex-1 flex-wrap gap-2 overflow-y-auto pr-10"
            role={
              isMultiSelect && selectedOptions.length > 0 ? "list" : undefined
            }
            aria-label={
              selectedOptions.length > 0 ? "Selected options" : undefined
            }
          >
            {selectedOptions.map((option, index) => renderChip(option, index))}

            <input
              type="text"
              id={searchInputId}
              style={{
                fontFamily: "var(--font-family-sans)",
              }}
              placeholder={selectedOptions.length > 0 ? "" : placeholder}
              className="h-8 max-w-full min-w-[60px] flex-1 border-0 bg-transparent leading-normal font-[var(--font-family-sans)] tracking-wide outline-none placeholder:font-[var(--font-family-sans)]"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                const newValue = e.target.value;
                updateSearchText(newValue);
              }}
              onKeyDown={handleKeyDown}
              value={searchText}
              ref={actualRef}
              aria-autocomplete="list"
              aria-controls={showDropdown ? "search-dropdown" : undefined}
            />
          </div>
          <div className="absolute top-1/2 right-5 z-10 flex -translate-y-1/2 items-center justify-center text-black">
            {selectedOptions.length && showClearAllButton ? (
              <button
                type="button"
                onClick={clearInputFields}
                className="flex h-6 w-6 min-w-[20px] cursor-pointer items-center justify-center rounded-full hover:bg-[var(--color-secondary-accent)] focus:ring-2 focus:ring-[var(--color-primary-accent)] focus:outline-none"
                aria-label="Clear all selected options"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            ) : (
              <span
                className="flex h-6 w-6 min-w-[20px] items-center justify-center"
                aria-hidden="true"
              >
                <SearchIcon className="h-5 w-5" />
              </span>
            )}
          </div>
        </div>

        {searchText.length > 0 && showDropdown && (
          <div
            className={`mt-1 max-h-60 overflow-auto rounded-md border border-[var(--color-secondary-accent)] bg-white shadow-lg ${dropdownClassName}`}
            id="search-dropdown"
            role="listbox"
            aria-label="Search options"
            ref={dropdownRef}
            style={{
              fontFamily: "var(--font-family-sans)",
            }}
          >
            {customDropdown ? (
              customDropdown
            ) : (
              <>
                {filterOptions.length ? (
                  filterOptions.map((option, index) => {
                    const isSelected = selectedOptions.some(
                      (item) => item.id === option.id,
                    );
                    return (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-2 hover:bg-[var(--color-secondary-accent)] ${isSelected ? "bg-[var(--color-tertiary-background)]" : ""}`}
                        role="option"
                        aria-selected={isSelected}
                        tabIndex={0}
                        onClick={() => selectOption(option.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            selectOption(option.id);
                          }
                        }}
                      >
                        <span className="cursor-pointer font-[var(--font-family-sans)]">
                          {option.label}
                        </span>
                        {isMultiSelect && (
                          <input
                            type="checkbox"
                            className="ml-2"
                            onChange={() => selectOption(option.id)}
                            checked={isSelected}
                            tabIndex={-1}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div
                    className="p-3 text-center font-[var(--font-family-sans)] text-[var(--color-secondary-text)]"
                    role="status"
                  >
                    {emptyResultsMessage}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    );
  },
);
export default MultiSelectSearch;
