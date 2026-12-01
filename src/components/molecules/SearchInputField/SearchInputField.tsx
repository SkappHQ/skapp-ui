import React, { useRef, useState, useEffect, useCallback } from "react";
import { InputField } from "../InputField";
import { SearchIcon } from "../../../icons";

export interface SearchInputFieldProps<T> {
  searchText: string;
  onSearchTextChange: (value: string) => void;
  filteredResults: T[];
  onItemSelect: (item: T | null) => void;
  renderItem: (item: T) => React.ReactNode;
  selectedItemText: string;
  placeholder?: string;
  classNames?: {
    container?: string;
    responseContainer?: string;
    inputField?: string;
    resultItem?: string;
  };
  listboxId?: string;
  inputId?: string;
  descriptionId?: string;
  ariaLabelClearButton?: string;
  ariaLabelSearch?: string;
  ariaLabelSearchResults?: string;
  instructionText?: string;
  noResultsText?: string;
  resultsAvailableText?: string;
  itemSelectedText?: string;
  searchClearedText?: string;
  resultCountText?: (current: number, total: number) => string;
  resultPopoverMaxHeight?: number;
}

function SearchInputField<T>({
  searchText = "",
  onSearchTextChange,
  filteredResults = [],
  onItemSelect,
  renderItem,
  selectedItemText,
  placeholder = "",
  classNames = {
    container: "",
    responseContainer: "",
    inputField: "",
    resultItem: "",
  },
  listboxId = "search-results",
  inputId = "search-input",
  descriptionId = "search-description",
  ariaLabelClearButton = "clear-search-input",
  ariaLabelSearch = "search-input",
  ariaLabelSearchResults = "search-results",
  instructionText = "When results are available, use up and down arrow keys to navigate and enter to select.",
  noResultsText = "No results found",
  resultsAvailableText = "Results available. Use up and down arrow keys to navigate.",
  itemSelectedText = "Item selected",
  searchClearedText = "Search cleared",
  resultCountText = (current: number, total: number) =>
    `${current} of ${total}`,
  resultPopoverMaxHeight = 60,
}: SearchInputFieldProps<T>): React.ReactElement {
  const resultsRefs = useRef<Array<HTMLDivElement | null>>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const [announcement, setAnnouncement] = useState("");
  const [clickedOutside, setClickedOutside] = useState(false);

  const hasResults = Boolean(searchText && filteredResults.length > 0);
  const activeDescendant =
    hasResults && focusedIndex >= 0
      ? `${listboxId}-option-${focusedIndex}`
      : undefined;

  // Close menu and reset search
  const closeMenu = useCallback(() => {
    onSearchTextChange(selectedItemText || "");
    setFocusedIndex(-1);
    if (searchRef.current) {
      searchRef.current.focus();
    }
  }, [onSearchTextChange, selectedItemText]);

  useEffect(() => {
    if (focusedIndex >= 0 && resultsRefs.current[focusedIndex]) {
      resultsRefs.current[focusedIndex]?.focus();
    }
  }, [focusedIndex]);

  useEffect(() => {
    const listboxElement = document.getElementById(listboxId);
    if (listboxElement && hasResults) {
      const focusableElements = listboxElement.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );

      focusableElements.forEach((element) => {
        (element as HTMLElement).setAttribute("tabindex", "-1");
      });
    }
  }, [hasResults, listboxId, filteredResults]);

  useEffect(() => {
    if (filteredResults.length > 0) {
      setAnnouncement(`${filteredResults.length} ${resultsAvailableText}`);
    } else {
      setAnnouncement(noResultsText);
    }
  }, [filteredResults.length, resultsAvailableText, noResultsText]);

  useEffect(() => {
    setFocusedIndex(-1);
  }, [searchText, filteredResults.length]);

  // Close menu and reset search when clicking outside the component
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        event.target &&
        !searchRef.current.contains(event.target as Node)
      ) {
        closeMenu();
        setClickedOutside(true);
      }
    };

    if (hasResults && !clickedOutside) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [hasResults, closeMenu, clickedOutside]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value === "") {
      onItemSelect(null);
    } else if (clickedOutside) {
      setClickedOutside(false);
    }
    onSearchTextChange(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!searchText || filteredResults.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setFocusedIndex((prev) => {
          const newIndex = prev < filteredResults.length - 1 ? prev + 1 : 0;
          setAnnouncement(
            resultCountText(newIndex + 1, filteredResults.length),
          );
          return newIndex;
        });
        break;
      case "ArrowUp":
        e.preventDefault();
        setFocusedIndex((prev) => {
          const newIndex = prev > 0 ? prev - 1 : filteredResults.length - 1;
          setAnnouncement(
            resultCountText(newIndex + 1, filteredResults.length),
          );
          return newIndex;
        });
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (focusedIndex >= 0) {
          onItemSelect(filteredResults[focusedIndex]);
          setClickedOutside(true);
          setAnnouncement(itemSelectedText);
          document.getElementById(inputId)?.focus();
        }
        break;
      case "Escape":
        e.preventDefault();
        closeMenu();
        setClickedOutside(true);
        setAnnouncement(searchClearedText);
        break;
    }
  };

  return (
    <>
      <div aria-live="polite" className="sr-only" role="status">
        {announcement}
      </div>
      <div
        ref={searchRef}
        className={`relative flex flex-col items-center ${classNames.container}`}
        onKeyDown={handleKeyDown}
        role="combobox"
        aria-expanded={hasResults}
        aria-haspopup="listbox"
        aria-controls={hasResults ? listboxId : undefined}
        aria-owns={hasResults ? listboxId : undefined}
      >
        <InputField
          id={inputId}
          ariaLabelClearButton={ariaLabelClearButton}
          className={`w-full rounded-2xl outline-none focus:ring-0 focus:outline-blue-500 ${classNames.inputField}`}
          onChange={handleSearchChange}
          onClick={() => setClickedOutside(false)}
          placeholder={placeholder}
          rightIcon={<SearchIcon />}
          state="default"
          type="search"
          value={searchText}
          variant="md"
          aria-label={placeholder || ariaLabelSearch}
          aria-describedby={hasResults ? descriptionId : undefined}
          aria-controls={hasResults ? listboxId : undefined}
          aria-activedescendant={activeDescendant}
          role="searchbox"
          aria-autocomplete="list"
        />
        {hasResults && (
          <div id={descriptionId} className="sr-only">
            {instructionText}
          </div>
        )}
        {searchText && !clickedOutside && (
          <div
            id={listboxId}
            className={`absolute top-full mt-3 max-h-${resultPopoverMaxHeight} w-full overflow-auto rounded-md border border-[var(--color-secondary-accent)] bg-white shadow-lg ${classNames.responseContainer}`}
            role="listbox"
            aria-label={ariaLabelSearchResults}
            onMouseLeave={() => setFocusedIndex(-1)}
          >
            <div
              className={`scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-white w-full overflow-y-auto`}
              style={{ maxHeight: `${resultPopoverMaxHeight}vh` }}
            >
              <>
                {filteredResults.length > 0 ? (
                  filteredResults.map((item, index) => {
                    const isSelected = focusedIndex === index;
                    return (
                      <div
                        id={`${listboxId}-option-${index}`}
                        key={`search-result-${index}`}
                        ref={(el) => {
                          resultsRefs.current[index] = el;
                        }}
                        className={`flex cursor-pointer items-center justify-between border-none p-2 outline-none hover:bg-[var(--color-secondary-accent)] ${classNames.resultItem} ${isSelected ? "bg-[var(--color-tertiary-background)]" : ""} `}
                        onClick={() => {
                          onItemSelect(item);
                          setClickedOutside(true);
                          setAnnouncement(itemSelectedText);
                        }}
                        role="option"
                        aria-selected={isSelected}
                        tabIndex={-1}
                        aria-posinset={index + 1}
                        aria-setsize={filteredResults.length}
                        style={{
                          pointerEvents: "auto",
                          WebkitUserSelect: "none",
                          MozUserSelect: "none",
                          msUserSelect: "none",
                          userSelect: "none",
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Tab") {
                            e.preventDefault();
                            e.stopPropagation();
                          }
                        }}
                      >
                        <span className="font-[var(--font-family-sans)]">
                          {renderItem(item)}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <div
                    className="p-3 text-center font-[var(--font-family-sans)] text-[var(--color-secondary-text)]"
                    role="status"
                  >
                    {noResultsText}
                  </div>
                )}
              </>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default SearchInputField;
