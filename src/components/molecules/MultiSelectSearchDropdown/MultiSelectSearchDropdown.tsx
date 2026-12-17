import React, { useMemo, useRef, useState } from "react";
import { Checkbox } from "../../atoms";
import { InputField, InputFieldProps } from "../InputField";
import { Popper } from "../Popper";
import { ChevronDownIcon, SearchIcon } from "../../../icons";

type MultiSelectSearchDropdownState = "disabled" | "error" | "open" | "default";

export interface MultiSelectSearchDropdownOption {
  value: string;
  label: React.ReactNode;
}

export interface MultiSelectSearchDropdownTexts {
  placeholder: string;
  selectedCount: string;
  noOptions: string;
}

/**
 * A multi-select dropdown with an in-list search box and checkbox options. It renders `options` in
 * the order it is given them and never filters: the search box reports what the user types, and the
 * parent decides what comes back. To float the selected options to the top, snapshot the selection
 * on `onOpen` and order `options` by it there
 *
 * @param id - Applied to the root element; the trigger gets `{id}-trigger` so a parent can move focus to it
 * @param options - Options to render; when the parent filters on `onSearchChange`, it passes the matching options here
 * @param selectedValues - Currently selected option values; the component is fully controlled, so the parent owns this state
 * @param onChange - Called with the next selected values whenever an option is toggled
 * @param onSearchChange - Called with the current search text as the user types; the parent owns the filtering and feeds the results back through `options`
 * @param onOpen - Called as the menu opens, before the options are rendered, so the parent can reorder them for this session
 * @param isSearchVisible - Whether the in-list search field is shown; the parent owns this because it filters, so it is the only one that still knows how many options there were before the search. Left out, the field appears once there are more than five options
 * @param searchInputProps - Props for the in-list search field, including its `placeholder`, which also names the field for screen readers unless an explicit `aria-label` is given; the dropdown owns only the field's value and change handler, and its own `onKeyDown` runs after any supplied one
 * @param label - Optional label rendered above the trigger
 * @param texts - User-facing copy: trigger placeholder, selected-count template, and empty-list message
 * @param disabled - Disables the trigger and all interaction
 * @param ariaLabel - ARIA label for the trigger, used when there is no visible `label`
 * @param ariaRequired - Marks the trigger as required for screen readers
 * @param isError - Shows the trigger in the error style and marks it invalid for screen readers; the parent renders the error message
 * @param selectedText - Text shown in the trigger for the selection, e.g. the selected labels joined with commas; the parent builds it. Left out, the trigger shows `texts.selectedCount` with its `{count}` filled in; when given, it replaces that
 * @param className - Additional class names for the root element, e.g. to set the width
 * @returns TSX.Element - Rendered multi-select search dropdown
 */

export interface MultiSelectSearchDropdownProps {
  id?: string;
  options: MultiSelectSearchDropdownOption[];
  selectedValues: string[];
  onChange: (selectedValues: string[]) => void;
  onSearchChange?: (searchText: string) => void;
  onOpen?: () => void;
  searchInputProps?: Omit<InputFieldProps, "value" | "onChange">;
  isSearchVisible?: boolean;
  label?: string;
  texts: MultiSelectSearchDropdownTexts;
  disabled?: boolean;
  ariaLabel?: string;
  ariaRequired?: boolean;
  isError?: boolean;
  selectedText?: string;
  className?: string;
}

const STATE_STYLES = {
  disabled: {
    trigger:
      "bg-tertiary-background cursor-not-allowed border-transparent opacity-70",
    label: "text-secondary-icon",
    placeholder: "text-secondary-icon",
    chevron: "text-secondary-icon",
  },
  error: {
    trigger:
      "bg-semantic-red-background border-semantic-red-accent focus:border-semantic-red-accent focus:ring-semantic-red-accent/20 cursor-pointer focus:ring-2 focus:outline-none",
    label: "text-semantic-red-accent",
    placeholder: "text-semantic-red-accent",
    chevron: "text-semantic-red-accent",
  },
  open: {
    trigger:
      "bg-tertiary-background border-primary-accent focus:border-primary-accent focus:ring-primary/20 cursor-pointer focus:ring-2 focus:outline-none",
    label: "text-black",
    placeholder: "text-secondary-text",
    chevron: "text-secondary-icon",
  },
  default: {
    trigger:
      "bg-tertiary-background hover:border-secondary-accent border-transparent focus:border-primary-accent focus:ring-primary/20 cursor-pointer focus:ring-2 focus:outline-none",
    label: "text-black",
    placeholder: "text-secondary-text",
    chevron: "text-secondary-icon",
  },
} as const;

const MultiSelectSearchDropdown: React.FC<MultiSelectSearchDropdownProps> = ({
  id,
  options,
  selectedValues,
  onChange,
  onSearchChange,
  onOpen,
  searchInputProps,
  isSearchVisible = options.length > 5,
  label,
  texts,
  disabled = false,
  ariaLabel,
  ariaRequired = false,
  isError = false,
  selectedText,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState("");

  const triggerRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const selectedSet = useMemo(() => new Set(selectedValues), [selectedValues]);

  const openMenu = () => {
    onOpen?.();
    if (searchText) {
      setSearchText("");
      onSearchChange?.("");
    }
    setIsOpen(true);
  };

  const toggleMenu = () => {
    if (disabled) return;
    if (isOpen) setIsOpen(false);
    else openMenu();
  };

  const toggleOption = (option: MultiSelectSearchDropdownOption) => {
    if (disabled) return;
    onChange(
      selectedSet.has(option.value)
        ? selectedValues.filter((value) => value !== option.value)
        : [...selectedValues, option.value],
    );
  };

  const handleOptionKeyDown =
    (option: MultiSelectSearchDropdownOption) =>
    (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleOption(option);
      }
    };

  const handleSearchChange = (value: string) => {
    setSearchText(value);
    onSearchChange?.(value);
  };

  const handleSearchKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    searchInputProps?.onKeyDown?.(event);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      event.stopPropagation();
      focusOptionAt(0);
    }
  };

  const optionRows = () =>
    optionRefs.current.filter((row): row is HTMLDivElement => row !== null);

  const focusOptionAt = (index: number) => {
    const rows = optionRows();
    if (!rows.length) return;
    rows[(index + rows.length) % rows.length]?.focus();
  };

  const focusedOptionIndex = () =>
    optionRows().findIndex((row) => row === document.activeElement);

  const handleTriggerKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;
    switch (event.key) {
      case "Enter":
      case " ":
        event.preventDefault();
        openMenu();
        break;
      case "ArrowDown":
        event.preventDefault();
        if (!isOpen) openMenu();
        else focusOptionAt(0);
        break;
      case "Escape":
        if (isOpen) {
          event.preventDefault();
          setIsOpen(false);
        }
        break;
      default:
        break;
    }
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent) => {
    const current = focusedOptionIndex();
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        focusOptionAt(current === -1 ? 0 : current + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        focusOptionAt(current === -1 ? -1 : current - 1);
        break;
      default:
        break;
    }
  };

  const selectedLabel =
    selectedText ??
    texts.selectedCount.replace("{count}", String(selectedValues.length));

  let styleState: MultiSelectSearchDropdownState = "default";
  if (disabled) {
    styleState = "disabled";
  } else if (isError) {
    styleState = "error";
  } else if (isOpen) {
    styleState = "open";
  }
  const stateStyles = STATE_STYLES[styleState];

  return (
    <div id={id} className={`relative flex flex-col gap-1 ${className}`}>
      {label && (
        <span className={`subtitle1 leading-normal ${stateStyles.label}`}>
          {label}
        </span>
      )}

      <div
        ref={triggerRef}
        id={id && `${id}-trigger`}
        role="combobox"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-disabled={disabled}
        aria-label={ariaLabel}
        aria-required={ariaRequired}
        aria-invalid={styleState === "error"}
        onClick={toggleMenu}
        onKeyDown={handleTriggerKeyDown}
        className={`flex h-12 items-center justify-between gap-2 overflow-hidden rounded-lg border px-3 py-2 ${stateStyles.trigger}`}
      >
        {selectedValues.length ? (
          <span className="body2 truncate text-black">{selectedLabel}</span>
        ) : (
          <span className={`body1 truncate ${stateStyles.placeholder}`}>
            {texts.placeholder}
          </span>
        )}
        <ChevronDownIcon
          className={`${stateStyles.chevron} w-3 flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </div>

      <Popper
        anchorEl={triggerRef.current}
        anchorElWidth={triggerRef.current?.offsetWidth}
        open={isOpen}
        position="bottom-start"
        id={id && `${id}-menu`}
        handleClose={() => setIsOpen(false)}
        isFlip
        offset={4}
        viewportPadding={0}
        positionStrategy="fixed"
        disableAutoFocus
        ariaLabel={ariaLabel}
        containerClassName="rounded-xl bg-white p-2 shadow-lg"
      >
        <div className="flex flex-col gap-1" onKeyDown={handleMenuKeyDown}>
          {isSearchVisible && (
            <InputField
              type="search"
              variant="md"
              state="default"
              fullWidth
              aria-label={searchInputProps?.placeholder}
              rightIcon={<SearchIcon />}
              {...searchInputProps}
              value={searchText}
              onChange={(event) => handleSearchChange(event.target.value)}
              onKeyDown={handleSearchKeyDown}
              className={`w-full ${searchInputProps?.className ?? ""}`}
            />
          )}

          <div className="custom-scroll-no-margin max-h-[220px] overflow-y-auto">
            {options.length ? (
              options.map((option, index) => (
                <div
                  key={option.value}
                  ref={(row) => {
                    optionRefs.current[index] = row;
                  }}
                  role="checkbox"
                  tabIndex={0}
                  aria-checked={selectedSet.has(option.value)}
                  aria-disabled={disabled}
                  onClick={() => toggleOption(option)}
                  onKeyDown={handleOptionKeyDown(option)}
                  className="hover:bg-secondary-background focus:bg-secondary-background flex h-11 cursor-pointer items-center gap-3 rounded-md px-2 focus:outline-none"
                >
                  <Checkbox
                    checked={selectedSet.has(option.value)}
                    disabled={disabled}
                  />
                  <span className="body1 truncate text-black">
                    {option.label}
                  </span>
                </div>
              ))
            ) : (
              <div
                role="status"
                className="body2 text-secondary-text px-2 py-3 text-center"
              >
                {texts.noOptions}
              </div>
            )}
          </div>
        </div>
      </Popper>
    </div>
  );
};

export default MultiSelectSearchDropdown;
