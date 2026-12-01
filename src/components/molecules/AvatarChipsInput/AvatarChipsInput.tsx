import React, {
  useCallback,
  useRef,
  useEffect,
  FocusEvent,
  FC,
  useState,
  ChangeEvent,
  KeyboardEvent,
} from "react";
import { CloseIcon, SearchIcon } from "../../../icons";
import { AvatarChip, AvatarChipProps } from "../AvatarChip";
import { InputField } from "../InputField";

export interface AvatarChipsInputResult {
  type: string;
  optionId: number;
  chipContent: AvatarChipProps;
}

export interface AvatarChipsInputProps {
  filteredResults?: AvatarChipsInputResult[];
  selectedChips?: AvatarChipsInputResult[];
  searchText?: string;
  onChipSelect?: (chip: AvatarChipsInputResult) => void;
  onChipRemove?: (chip: AvatarChipsInputResult) => void;
  onSearchTextChange?: (searchText: string) => void;
  searchPlaceholder?: string;
  selectedSearchPlaceholder?: string;
  className?: string;
  ariaLabelClearButton?: string;
  ariaLabelSearch?: string;
  ariaLabelSearchResults?: string;
  instructionText?: string;
  noResultsText?: string;
  resultsAvailableText?: string;
  itemSelectedText?: string;
  searchClearedText?: string;
  setAnnouncementText?: string;
  resultCountText?: (current: number, total: number) => string;
  chipSelectedText?: (label: string, count: number) => string;
  chipRemovedText?: (label: string, count: number) => string;
  regionAriaLabel?: string;
  resultPopoverMaxHeight?: number;
  showAvatars?: boolean;
  tabIndex?: number;
}

const AvatarChipsInput: FC<AvatarChipsInputProps> = ({
  filteredResults = [],
  selectedChips = [],
  searchText = "",
  onChipSelect,
  onChipRemove,
  onSearchTextChange,
  searchPlaceholder = "",
  selectedSearchPlaceholder = "",
  className = "",
  ariaLabelClearButton = "",
  ariaLabelSearch = "",
  ariaLabelSearchResults = "",
  instructionText = "",
  noResultsText = "",
  resultsAvailableText = "",
  itemSelectedText = "",
  searchClearedText = "",
  setAnnouncementText = "",
  resultCountText = (current: number, total: number) => "",
  chipSelectedText = (label: string, count: number) => "",
  chipRemovedText = (label: string, count: number) => "",
  regionAriaLabel = "",
  resultPopoverMaxHeight = 60,
  showAvatars = true,
  tabIndex = 0,
}) => {
  const previousSelectedChipsLength = useRef(selectedChips.length);
  const [announcement, setAnnouncement] = useState("");
  const [canNavigateInner, setCanNavigateInner] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const chipsContainerRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const resultsRefs = useRef<Array<HTMLDivElement | null>>([]);
  const searchInputId =
    selectedChips.length === 0
      ? "avatar-chip-search-empty"
      : "avatar-chip-search-with-chips";
  const listboxId = `${searchInputId}-results`;
  const descriptionId = `${searchInputId}-description`;

  const hasResults = Boolean(searchText && filteredResults.length > 0);
  const activeDescendant =
    hasResults && focusedIndex >= 0
      ? `${listboxId}-option-${focusedIndex}`
      : undefined;

  useEffect(() => {
    if (selectedChips.length > previousSelectedChipsLength.current) {
      setTimeout(() => {
        const searchInput = document.getElementById(searchInputId);
        if (searchInput) {
          searchInput.focus();
        }
      }, 0);
      const newChip = selectedChips[selectedChips.length - 1];
      setAnnouncement(
        chipSelectedText(newChip.chipContent.label, selectedChips.length),
      );
    } else if (selectedChips.length < previousSelectedChipsLength.current) {
      setAnnouncement(chipRemovedText("Item", selectedChips.length));
    }
    previousSelectedChipsLength.current = selectedChips.length;
  }, [selectedChips.length, searchInputId, chipSelectedText, chipRemovedText]);

  useEffect(() => {
    if (searchText && filteredResults.length > 0) {
      setAnnouncement(`${filteredResults.length} ${resultsAvailableText}`);
    } else if (searchText && filteredResults.length === 0) {
      setAnnouncement(noResultsText);
    }
  }, [searchText, filteredResults.length, resultsAvailableText, noResultsText]);

  const handleChipRemove = useCallback(
    (chip: AvatarChipsInputResult) => {
      onChipRemove?.(chip);
      setAnnouncement(
        chipRemovedText(chip.chipContent.label, selectedChips.length - 1),
      );
    },
    [onChipRemove, chipRemovedText, selectedChips.length],
  );

  const handleContainerFocus = useCallback(() => {
    if (!canNavigateInner) {
      setAnnouncement(setAnnouncementText);
    }
  }, [canNavigateInner, selectedChips.length]);

  const handleContainerBlur = useCallback((e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setCanNavigateInner(false);
    }
  }, []);

  const renderAvatarChip = useCallback(
    (result: AvatarChipsInputResult) => (
      <AvatarChip
        {...result.chipContent}
        showActionButton={false}
        showAvatar={showAvatars}
      />
    ),
    [],
  );

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    onSearchTextChange?.(e.target.value);
    if (filteredResults.length > 0) {
      setAnnouncement(`${filteredResults.length} ${resultsAvailableText}`);
    } else {
      setAnnouncement(noResultsText);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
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
        if (focusedIndex >= 0) {
          e.preventDefault();
          onChipSelect?.(filteredResults[focusedIndex]);
          setAnnouncement(itemSelectedText);
          document.getElementById(searchInputId)?.focus();
        }
        break;
      case "Escape":
        e.preventDefault();
        onSearchTextChange?.("");
        setAnnouncement(searchClearedText);
        break;
    }
  };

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

  const renderSearchDropdown = useCallback(
    (placeholder: string, className: string, inputId: string) => (
      <InputField
        id={inputId}
        ariaLabelClearButton={ariaLabelClearButton}
        className="w-full focus:ring-0"
        onChange={handleSearchChange}
        placeholder={placeholder}
        rightIcon={selectedChips.length === 0 ? <SearchIcon /> : undefined}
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
    ),
    [
      searchText,
      filteredResults,
      onSearchTextChange,
      onChipSelect,
      renderAvatarChip,
      ariaLabelClearButton,
      ariaLabelSearch,
      ariaLabelSearchResults,
      instructionText,
      noResultsText,
      resultsAvailableText,
      itemSelectedText,
      searchClearedText,
      resultCountText,
      selectedChips.length,
    ],
  );

  return (
    <div className="relative">
      <div aria-live="polite" className="sr-only" role="status">
        {announcement}
      </div>

      <div
        ref={containerRef}
        className={`${className} rounded-lg bg-gray-100`}
        role="region"
        aria-label={regionAriaLabel}
        tabIndex={tabIndex}
        onKeyDown={handleKeyDown}
        onFocus={handleContainerFocus}
        onBlur={handleContainerBlur}
      >
        {selectedChips.length > 0 && (
          <div
            ref={chipsContainerRef}
            className="flex flex-wrap items-center gap-2 px-2 pt-2 pb-2"
          >
            {selectedChips.map((chip, index) => (
              <div
                key={
                  chip.chipContent.avatarProps?.id ||
                  chip.chipContent.label ||
                  index
                }
              >
                <AvatarChip
                  {...chip.chipContent}
                  showActionButton={true}
                  actionIcon={<CloseIcon />}
                  actionButtonAriaLabel={`${chip.chipContent.label}`}
                  onActionClick={() => handleChipRemove(chip)}
                  showAvatar={showAvatars}
                />
              </div>
            ))}
          </div>
        )}

        <div ref={searchContainerRef} className="w-full">
          <div className="flex flex-col items-center">
            {renderSearchDropdown(
              selectedChips.length === 0
                ? searchPlaceholder
                : selectedSearchPlaceholder,
              "w-full border-none bg-transparent shadow-none",
              searchInputId,
            )}
          </div>
        </div>
      </div>
      {hasResults && (
        <div id={descriptionId} className="sr-only">
          {instructionText}
        </div>
      )}
      {hasResults && (
        <div
          id={listboxId}
          className="absolute top-full z-10 mt-1 w-full rounded-lg border-none bg-gray-100 shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
          role="listbox"
          aria-label={ariaLabelSearchResults}
          onMouseLeave={() => setFocusedIndex(-1)}
        >
          <div
            className={`overflow-y-auto`}
            style={{ maxHeight: `${resultPopoverMaxHeight}vh` }}
          >
            {filteredResults.map(
              (item: AvatarChipsInputResult, index: number) => (
                <div
                  id={`${listboxId}-option-${index}`}
                  key={`search-result-${index}`}
                  ref={(el) => {
                    resultsRefs.current[index] = el;
                  }}
                  className={`cursor-pointer border-none px-3 py-2 outline-none ${
                    focusedIndex === index ? "bg-gray-50" : "hover:bg-gray-100"
                  }`}
                  onClick={() => {
                    onChipSelect?.(item);
                    setAnnouncement(itemSelectedText);
                  }}
                  onMouseEnter={() => setFocusedIndex(index)}
                  role="option"
                  aria-selected={focusedIndex === index}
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
                  <div style={{ pointerEvents: "none" }}>
                    {renderAvatarChip(item)}
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AvatarChipsInput;
