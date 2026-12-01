import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  BasicModal,
  BasicModalProps,
  Button,
  EmptyDataView,
  EmptyDataViewProps,
} from "../../atoms";
import { ButtonProps } from "../../atoms/Button/Button";
import MultiSelectSearch, {
  MultiSelectSearchProps,
} from "../../molecules/MultiSelectSearch/MultiSelectSearch";
import {
  SearchItemCard,
  SearchItemCardComponentProps,
  SearchItemCardProps,
} from "../../molecules/SearchItemCard";

interface CustomButton extends Omit<ButtonProps, "children"> {
  id?: string;
  label: string;
  onClick: () => void;
}

interface GlobalSearchModalProps {
  modalProps: BasicModalProps;
  searchItemCardProps: SearchItemCardProps[];
  multiSelectSearchProps: MultiSelectSearchProps;
  onSearchItemClick?: (item: SearchItemCardProps) => void;
  showSkeleton?: boolean;
  searchItemCardComponentProps: Omit<SearchItemCardComponentProps, "task">;
  customButtons?: CustomButton[];
  noResultsView?: EmptyDataViewProps;
  enableKeyboardNavigation?: boolean;
  searchResultsAriaLabel?: string;
}

const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  searchItemCardProps,
  multiSelectSearchProps,
  searchItemCardComponentProps,
  customButtons = [],
  noResultsView,
  modalProps,
  onSearchItemClick,
  enableKeyboardNavigation = true,
  searchResultsAriaLabel,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isNavigatingResults, setIsNavigatingResults] = useState(false);
  const [isNavigatingButtons, setIsNavigatingButtons] = useState(false);
  const [selectedButtonIndex, setSelectedButtonIndex] = useState(-1);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!enableKeyboardNavigation) return;

      switch (e.key) {
        case "Tab":
          if (!e.shiftKey) {
            const activeElement = document.activeElement as HTMLElement;
            const isSearchInputFocused =
              searchInputRef.current &&
              (activeElement === searchInputRef.current ||
                searchInputRef.current.contains(activeElement));

            if (isSearchInputFocused) {
              if (searchItemCardProps.length > 0) {
                e.preventDefault();
                setIsNavigatingResults(true);
                setIsNavigatingButtons(false);
                setSelectedIndex(0);
                setSelectedButtonIndex(-1);
                setTimeout(() => {
                  searchItemRefs.current[0]?.focus();
                }, 0);
              } else if (customButtons.length > 0) {
                e.preventDefault();
                setIsNavigatingButtons(true);
                setIsNavigatingResults(false);
                setSelectedButtonIndex(0);
                setSelectedIndex(-1);
                setTimeout(() => {
                  buttonRefs.current[0]?.focus();
                }, 0);
              }
            } else if (isNavigatingResults && customButtons.length > 0) {
              e.preventDefault();
              setIsNavigatingResults(false);
              setIsNavigatingButtons(true);
              setSelectedIndex(-1);
              setSelectedButtonIndex(0);
              buttonRefs.current[0]?.focus();
            } else if (isNavigatingResults && customButtons.length === 0) {
              setIsNavigatingResults(false);
              setSelectedIndex(-1);
            }
          } else {
            if (isNavigatingButtons) {
              e.preventDefault();
              if (searchItemCardProps.length > 0) {
                setIsNavigatingButtons(false);
                setIsNavigatingResults(true);
                setSelectedButtonIndex(-1);
                setSelectedIndex(0);
                searchItemRefs.current[0]?.focus();
              } else {
                setIsNavigatingButtons(false);
                setSelectedButtonIndex(-1);
                searchInputRef.current?.focus();
              }
            } else if (isNavigatingResults) {
              e.preventDefault();
              setIsNavigatingResults(false);
              setSelectedIndex(-1);
              searchInputRef.current?.focus();
            }
          }
          break;

        case "ArrowDown":
          e.preventDefault();
          if (
            !isNavigatingResults &&
            !isNavigatingButtons &&
            searchItemCardProps.length > 0
          ) {
            setIsNavigatingResults(true);
            setSelectedIndex(0);
            searchItemRefs.current[0]?.focus();
          } else if (isNavigatingResults) {
            if (selectedIndex < searchItemCardProps.length - 1) {
              setSelectedIndex((prev) => prev + 1);
              searchItemRefs.current[selectedIndex + 1]?.focus();
            }
          } else if (isNavigatingButtons) {
            if (selectedButtonIndex < customButtons.length - 1) {
              setSelectedButtonIndex((prev) => prev + 1);
              buttonRefs.current[selectedButtonIndex + 1]?.focus();
            }
          }
          break;

        case "ArrowUp":
          e.preventDefault();
          if (isNavigatingResults) {
            if (selectedIndex > 0) {
              setSelectedIndex((prev) => prev - 1);
              searchItemRefs.current[selectedIndex - 1]?.focus();
            } else {
              setIsNavigatingResults(false);
              setSelectedIndex(-1);
              searchInputRef.current?.focus();
            }
          } else if (isNavigatingButtons) {
            if (selectedButtonIndex > 0) {
              setSelectedButtonIndex((prev) => prev - 1);
              buttonRefs.current[selectedButtonIndex - 1]?.focus();
            }
          }
          break;

        case "Escape":
          setIsNavigatingResults(false);
          setIsNavigatingButtons(false);
          setSelectedIndex(-1);
          setSelectedButtonIndex(-1);
          searchInputRef.current?.focus();
          break;

        case "Home":
          e.preventDefault();
          if (isNavigatingResults && searchItemCardProps.length > 0) {
            setSelectedIndex(0);
            searchItemRefs.current[0]?.focus();
          } else if (isNavigatingButtons && customButtons.length > 0) {
            setSelectedButtonIndex(0);
            buttonRefs.current[0]?.focus();
          }
          break;

        case "End":
          e.preventDefault();
          if (isNavigatingResults && searchItemCardProps.length > 0) {
            const lastIndex = searchItemCardProps.length - 1;
            setSelectedIndex(lastIndex);
            searchItemRefs.current[lastIndex]?.focus();
          } else if (isNavigatingButtons && customButtons.length > 0) {
            const lastIndex = customButtons.length - 1;
            setSelectedButtonIndex(lastIndex);
            buttonRefs.current[lastIndex]?.focus();
          }
          break;
      }
    },
    [
      enableKeyboardNavigation,
      searchItemCardProps.length,
      customButtons.length,
      isNavigatingResults,
      isNavigatingButtons,
      selectedIndex,
      selectedButtonIndex,
      onSearchItemClick,
      searchItemCardProps,
      customButtons,
    ],
  );
  useEffect(() => {
    if (
      isNavigatingResults &&
      selectedIndex >= 0 &&
      searchItemRefs.current[selectedIndex]
    ) {
      searchItemRefs.current[selectedIndex]?.focus();
    } else if (
      isNavigatingButtons &&
      selectedButtonIndex >= 0 &&
      buttonRefs.current[selectedButtonIndex]
    ) {
      buttonRefs.current[selectedButtonIndex]?.focus();
    }
  }, [
    selectedIndex,
    selectedButtonIndex,
    isNavigatingResults,
    isNavigatingButtons,
  ]);

  useEffect(() => {
    if (enableKeyboardNavigation) {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [handleKeyDown, enableKeyboardNavigation]);

  useEffect(() => {
    setIsNavigatingResults(false);
    setIsNavigatingButtons(false);
    setSelectedIndex(-1);
    setSelectedButtonIndex(-1);
  }, [searchItemCardProps]);

  const mergedModalProps = {
    ...modalProps,
    className:
      modalProps.className ??
      "h-[601px] w-full max-w-[90vw] min-w-[320px] px-5 py-6 md:w-[610px] md:max-w-[610px]",
  };

  const renderCustomButtons = () => {
    if (customButtons.length === 0) return null;
    return (
      <div className="flex flex-wrap items-center justify-end gap-3">
        {customButtons.map((button, index) => {
          const { label, onClick, ...buttonProps } = button;
          return (
            <Button onClick={onClick} {...buttonProps} key={button.id ?? index}>
              {label}
            </Button>
          );
        })}
      </div>
    );
  };

  return (
    <BasicModal {...mergedModalProps}>
      <div className="flex h-full w-full flex-col gap-4 p-1">
        <div className="flex-shrink-0 p-1">
          <MultiSelectSearch {...multiSelectSearchProps} ref={searchInputRef} />
        </div>

        {noResultsView ? (
          <EmptyDataView {...noResultsView} />
        ) : searchItemCardComponentProps.showSkeleton ? (
          <div
            className="flex min-h-0 w-full flex-1 flex-col gap-4 overflow-y-auto p-1"
            aria-busy="true"
          >
            {searchItemCardProps.map((item, index) => (
              <SearchItemCard
                key={`${item.id}-${index}`}
                {...searchItemCardComponentProps}
                task={item}
              />
            ))}
          </div>
        ) : (
          <>
            <div
              tabIndex={0}
              className="flex min-h-0 w-full flex-1 flex-col gap-4 overflow-y-auto p-1 outline-none"
              role="listbox"
              aria-label={searchResultsAriaLabel}
            >
              {searchItemCardProps.map((item, index) => {
                const isKeyboardSelected =
                  isNavigatingResults && selectedIndex === index;

                return (
                  <SearchItemCard
                    key={`${item.id}-${index}`}
                    {...searchItemCardComponentProps}
                    task={item}
                    setItemRef={(itemIndex, el) => {
                      searchItemRefs.current[itemIndex] = el;
                    }}
                    itemIndex={index}
                    isKeyboardSelected={isKeyboardSelected}
                    tabIndex={isKeyboardSelected ? 0 : -1}
                    onFocus={() => {
                      setIsNavigatingResults(true);
                      setIsNavigatingButtons(false);
                      setSelectedIndex(index);
                      setSelectedButtonIndex(-1);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        if (onSearchItemClick) {
                          onSearchItemClick(item);
                        }
                      } else if (e.key === "Escape") {
                        e.preventDefault();
                        setIsNavigatingResults(false);
                        setIsNavigatingButtons(false);
                        setSelectedIndex(-1);
                        setSelectedButtonIndex(-1);
                        searchInputRef.current?.focus();
                      }
                    }}
                    onClick={
                      onSearchItemClick
                        ? () => {
                            onSearchItemClick(item);
                            setIsNavigatingResults(false);
                            setSelectedIndex(-1);
                            if (multiSelectSearchProps.onSearchChange) {
                              multiSelectSearchProps.onSearchChange("");
                            }
                            searchInputRef.current?.focus();
                          }
                        : searchItemCardComponentProps.onClick
                    }
                  />
                );
              })}
            </div>
          </>
        )}

        {<div className="w-full">{renderCustomButtons()}</div>}
      </div>
    </BasicModal>
  );
};

export default GlobalSearchModal;
export type { GlobalSearchModalProps };
