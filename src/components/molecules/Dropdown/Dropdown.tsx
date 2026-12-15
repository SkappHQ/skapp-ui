import * as React from "react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { DropdownArrowIcon } from "../../../icons";
import { InfoIcon } from "../../../icons";
import Tooltip from "../../atoms/Tooltip/Tooltip";
import Spinner from "../../atoms/Spinner/Spinner";
import { Popper } from "../Popper";

type DropdownPosition = "bottom" | "top" | "left" | "right";
type DropdownSize = "sm" | "md";
type DropdownEdgeOption = "first" | "last";
type DropdownVariant =
  | "primary"
  | "secondary"
  | "primary-error"
  | "primary-disabled"
  | "secondary-error"
  | "secondary-disabled"
  | "jsx-content";

interface DropdownOption {
  id: string;
  label: string | React.ReactNode;
  value: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

interface DropdownGroup {
  id: string;
  groupHeader: React.ReactNode;
  options: DropdownOption[];
}

type DropdownProps = {
  /** Array of options for the dropdown */
  options?: DropdownOption[];

  /** Array of grouped options for the dropdown */
  groups?: DropdownGroup[];

  /** Currently selected option value */
  value?: string;

  /** Placeholder text */
  placeholder?: string;

  /** Option select callback */
  onChange?: (value: string, option: DropdownOption) => void;

  /** Menu position */
  position?: DropdownPosition;

  /** Dropdown variant */
  variant?: DropdownVariant;

  /** Size: 'md' (default, 16px/400) or 'sm' (14px/400, defaults trigger height to 41px) */
  size?: DropdownSize;

  /** Container class name */
  className?: string;

  /** Unique ID for the dropdown */
  id?: string;

  /** Dropdown width */
  width?: string;

  /** ARIA label for the dropdown trigger button */
  ariaLabel?: string;

  /** Icon to display before the selected value text in the trigger */
  icon?: React.ReactNode;

  /** Tooltip button aria-label */
  ariaLabelTooltipButton?: string;

  /** Label above dropdown */
  label?: string;

  /** Required field */
  required?: boolean;

  /** Helper text to display below the dropdown */
  helperText?: string;

  /** Error message to display below the dropdown (overrides helperText when present) */
  errorMessage?: string;

  /** Tooltip content */
  tooltipContent?: string;

  /** Tooltip position */
  tooltipPosition?: "top" | "bottom" | "left" | "right";

  /** Text to display when there are no options available */
  noOptionsText?: string;

  /** Show spinner loader in the dropdown menu while options are being loaded */
  loading?: boolean;

  /** Hide dropdown arrow icon */
  hideArrowIcon?: boolean;

  arrowIcon?: React.ReactNode;

  /** Height for the dropdown trigger */
  height?: string;

  /** Customize trigger padding (default: px-4 py-3) */
  padding?: string;

  /**
   * Dropdown menu (popup) width:
   * - 'match' (default): match the trigger width
   * - 'content': size to the widest option
   * - any CSS width string (e.g. '300px', '20rem'): use an explicit custom
   *   width; options stretch to fill it and truncate when they overflow
   */
  menuWidth?: "match" | "content" | (string & {});

  /** Hide the dropdown menu entirely (for static display of selected value) */
  hideMenu?: boolean;
  renderSelectedValue?: (
    value: string | undefined,
    option: DropdownOption | null,
  ) => React.ReactNode;
  scrollToSelected?: boolean;
};

const Dropdown: React.FC<DropdownProps> = ({
  options: optionsProp,
  groups,
  value,
  placeholder,
  onChange,
  variant = "primary",
  size = "md",
  className = "",
  id: externalId,
  width = "auto",
  ariaLabel,
  icon,
  label,
  required = false,
  helperText,
  errorMessage,
  tooltipContent,
  tooltipPosition = "top",
  position = "bottom",
  noOptionsText,
  loading = false,
  ariaLabelTooltipButton,
  hideArrowIcon = false,
  arrowIcon = <DropdownArrowIcon className="size-3" />,
  height,
  padding = "px-4 py-3",
  menuWidth = "match",
  hideMenu = false,
  renderSelectedValue,
  scrollToSelected = false,
}) => {
  // Flatten groups into options array, or use provided options
  const options = React.useMemo(() => {
    if (groups) {
      return groups.flatMap((group) => group.options);
    }
    return optionsProp || [];
  }, [groups, optionsProp]);

  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<DropdownOption | null>(
    options.find((option) => option.value === value) || null,
  );
  const [triggerWidth, setTriggerWidth] = useState<number | null>(null);
  const [pendingFocus, setPendingFocus] = useState<DropdownEdgeOption | null>(
    null,
  );

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const id = externalId || generatedId;
  const menuId = `${id}-menu`;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      // Check if click is inside the dropdown trigger/container
      if (dropdownRef.current && dropdownRef.current.contains(target)) {
        return;
      }

      setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Update selected option when value prop changes
  useEffect(() => {
    const matchedOption = options.find((option) => option.value === value);
    setSelectedOption(matchedOption || null);
  }, [value, options]);

  // Helper functions to determine state from variant
  const isError = variant === "primary-error" || variant === "secondary-error";
  const isDisabled =
    variant === "primary-disabled" || variant === "secondary-disabled";
  const isPrimary =
    variant === "primary" ||
    variant === "primary-error" ||
    variant === "primary-disabled";
  const isSecondary =
    variant === "secondary" ||
    variant === "secondary-error" ||
    variant === "secondary-disabled";
  const textSizeClass = size === "sm" ? "body2" : "body1";
  const effectiveHeight = height || (size === "sm" ? "h-[41px]" : "");
  const isJsxContent = variant === "jsx-content";
  const showLabel = (isPrimary || isJsxContent) && label;

  useEffect(() => {
    if (!scrollToSelected || !menuRef.current || !selectedOption) return;
    const menuElement = menuRef.current;
    const selectedOptionElement = document.getElementById(
      `${id}-option-${selectedOption.id}`,
    );
    if (selectedOptionElement) {
      menuElement.scrollTop =
        selectedOptionElement.offsetTop -
        menuElement.clientHeight / 2 +
        selectedOptionElement.offsetHeight / 2;
    }
  }, [scrollToSelected, isOpen, selectedOption, id]);

  const openMenu = useCallback(() => {
    if (triggerRef.current) {
      setTriggerWidth(triggerRef.current.offsetWidth);
    }
    setIsOpen(true);
  }, []);

  const handleEdgeOptionFocus = useCallback(
    (edge: DropdownEdgeOption) => {
      const enabledOptions = options.filter((opt) => !opt.disabled);
      const targetOption =
        edge === "first"
          ? enabledOptions[0]
          : enabledOptions[enabledOptions.length - 1];
      if (!targetOption) return;

      document.getElementById(`${id}-option-${targetOption.id}`)?.focus();
    },
    [options, id],
  );

  const handleMenuOpened = useCallback(() => {
    if (!pendingFocus) return;
    handleEdgeOptionFocus(pendingFocus);
    setPendingFocus(null);
  }, [pendingFocus, handleEdgeOptionFocus]);

  const handleToggle = useCallback(() => {
    if (isDisabled || hideMenu) return;
    if (isOpen) {
      setIsOpen(false);
    } else {
      openMenu();
    }
  }, [isDisabled, hideMenu, isOpen, openMenu]);

  const handleOptionSelect = useCallback(
    (option: DropdownOption) => {
      if (option.disabled) return;

      setSelectedOption(option);
      setIsOpen(false);
      onChange?.(option.value, option);

      setTimeout(() => {
        const focusedElement = document.activeElement;
        const isFocusMovedAway =
          focusedElement !== document.body &&
          !dropdownRef.current?.contains(focusedElement) &&
          !menuRef.current?.contains(focusedElement);

        if (isFocusMovedAway) return;

        const dropdownTrigger = dropdownRef.current?.querySelector(
          '[aria-haspopup="listbox"]',
        ) as HTMLElement;
        dropdownTrigger?.focus();
      }, 0);
    },
    [onChange],
  );

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (isDisabled) return;

      switch (event.key) {
        case "Enter":
        case " ":
          event.preventDefault();
          if (isOpen) {
            setIsOpen(false);
          } else {
            openMenu();
          }
          break;
        case "Escape":
          if (isOpen) {
            event.preventDefault();
            event.nativeEvent.stopImmediatePropagation();
          }
          setIsOpen(false);
          break;
        case "ArrowDown":
          event.preventDefault();
          if (!isOpen) {
            setPendingFocus("first");
            openMenu();
          } else {
            handleEdgeOptionFocus("first");
          }
          break;
        case "ArrowUp":
          event.preventDefault();
          if (!isOpen) {
            setPendingFocus("last");
            openMenu();
          } else {
            handleEdgeOptionFocus("last");
          }
          break;
        default:
          break;
      }
    },
    [isDisabled, isOpen, openMenu, handleEdgeOptionFocus],
  );

  const handleOptionKeyDown = useCallback(
    (event: React.KeyboardEvent, option: DropdownOption) => {
      if (option.disabled) return;

      const enabledOptions = options.filter((opt) => !opt.disabled);
      const currentEnabledIndex = enabledOptions.findIndex(
        (opt) => opt.id === option.id,
      );

      switch (event.key) {
        case "Enter":
        case " ": {
          event.preventDefault();
          handleOptionSelect(option);
          break;
        }
        case "Tab": {
          const isLastOption =
            currentEnabledIndex === enabledOptions.length - 1;
          const isFirstOption = currentEnabledIndex === 0;

          if (
            (!event.shiftKey && isLastOption) ||
            (event.shiftKey && isFirstOption)
          ) {
            setIsOpen(false);
          } else {
            event.preventDefault();
            if (event.shiftKey) {
              const prevEnabledIndex = currentEnabledIndex - 1;
              const prevOption = document.querySelector(
                `[data-dropdown-id="${id}"] [role="option"][data-option-id="${enabledOptions[prevEnabledIndex].id}"]`,
              ) as HTMLElement;
              prevOption?.focus();
            } else {
              // Tab - move to next option
              const nextEnabledIndex = currentEnabledIndex + 1;
              const nextOption = document.querySelector(
                `[data-dropdown-id="${id}"] [role="option"][data-option-id="${enabledOptions[nextEnabledIndex].id}"]`,
              ) as HTMLElement;
              nextOption?.focus();
            }
          }
          break;
        }
        case "Escape": {
          event.preventDefault();
          event.nativeEvent.stopImmediatePropagation();
          setIsOpen(false);
          const dropdownTrigger = dropdownRef.current?.querySelector(
            '[aria-haspopup="listbox"]',
          ) as HTMLElement;
          dropdownTrigger?.focus();
          break;
        }
        case "ArrowDown": {
          event.preventDefault();
          const nextEnabledIndex =
            (currentEnabledIndex + 1) % enabledOptions.length;
          const nextOption = document.querySelector(
            `[data-dropdown-id="${id}"] [role="option"][data-option-id="${enabledOptions[nextEnabledIndex].id}"]`,
          ) as HTMLElement;
          nextOption?.focus();
          break;
        }
        case "ArrowUp": {
          event.preventDefault();
          const prevEnabledIndex =
            currentEnabledIndex === 0
              ? enabledOptions.length - 1
              : currentEnabledIndex - 1;
          const prevOption = document.querySelector(
            `[data-dropdown-id="${id}"] [role="option"][data-option-id="${enabledOptions[prevEnabledIndex].id}"]`,
          ) as HTMLElement;
          prevOption?.focus();
          break;
        }
        case "Home": {
          event.preventDefault();
          const firstOption = document.querySelector(
            `[data-dropdown-id="${id}"] [role="option"][data-option-id="${enabledOptions[0].id}"]`,
          ) as HTMLElement;
          firstOption?.focus();
          break;
        }
        case "End": {
          event.preventDefault();
          const lastOption = document.querySelector(
            `[data-dropdown-id="${id}"] [role="option"][data-option-id="${enabledOptions[enabledOptions.length - 1].id}"]`,
          ) as HTMLElement;
          lastOption?.focus();
          break;
        }
        default:
          break;
      }
    },
    [handleOptionSelect, id, options],
  );

  // Field background and border
  const fieldBg = isError
    ? "bg-[var(--color-semantic-red-background)]"
    : isDisabled
      ? "bg-[var(--color-tertiary-background)]"
      : "bg-[var(--color-tertiary-background)]";
  const fieldBorder = isError
    ? "border border-[var(--color-semantic-red-accent)]"
    : "border border-transparent";
  const fieldText = isDisabled
    ? "text-[var(--color-secondary-icon)]"
    : isError
      ? "text-[var(--color-semantic-red-accent)]"
      : "text-black";
  const fieldPlaceholder = isError
    ? "text-[var(--color-semantic-red-accent)]"
    : isDisabled
      ? "text-[var(--color-secondary-icon)]"
      : "text-secondary-text";

  const triggerStyles = `${textSizeClass} ${padding} ${fieldBg} ${fieldBorder} inline-flex justify-start items-center gap-2 overflow-hidden ${effectiveHeight ? "" : "min-h-12 max-h-12"} ${
    isDisabled
      ? "cursor-not-allowed opacity-70"
      : isError
        ? `${hideMenu ? "cursor-default" : "cursor-pointer"} hover:border-[var(--color-semantic-red-accent)] focus:border-[var(--color-semantic-red-accent)] focus:ring-2 focus:ring-[var(--color-semantic-red-accent)]/20`
        : `${hideMenu ? "cursor-default" : "cursor-pointer"} hover:border-[var(--color-secondary-accent)] focus:border-[var(--color-primary-accent)] focus:ring-2 focus:ring-[var(--color-primary)]/20`
  }`;

  // Custom-rendered selected value for the trigger, if a renderer is provided.
  // Falls back to the placeholder when it returns null/undefined.
  const placeholderNode = placeholder ? (
    <span className={fieldPlaceholder}>{placeholder}</span>
  ) : null;
  const customSelectedValue = renderSelectedValue
    ? (renderSelectedValue(value, selectedOption) ?? placeholderNode)
    : undefined;

  // Helper function to render a single option
  const renderOption = (option: DropdownOption) => (
    <div
      key={option.id}
      id={`${id}-option-${option.id}`}
      data-option-id={option.id}
      className={`${textSizeClass} flex cursor-pointer flex-row items-center gap-0 px-4 py-2 ${
        option.disabled || isDisabled
          ? "cursor-not-allowed text-[var(--color-secondary-icon)]"
          : selectedOption?.value === option.value
            ? "bg-[var(--color-secondary-background)] text-black"
            : "text-secondary-text hover:bg-[var(--color-secondary-background)]"
      }`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isDisabled) {
          handleOptionSelect(option);
        }
      }}
      onKeyDown={(e) => !isDisabled && handleOptionKeyDown(e, option)}
      role="option"
      tabIndex={option.disabled || isDisabled ? -1 : 0}
      aria-selected={selectedOption?.value === option.value ? "true" : "false"}
      aria-disabled={option.disabled || isDisabled ? "true" : "false"}
      aria-current={selectedOption?.value === option.value ? "true" : "false"}
    >
      {/* JSX Content variant - render label content */}
      {isJsxContent ? (
        option.label
      ) : (
        <>
          {/* Icon column */}
          {isPrimary && option.icon && (
            <div className="mr-3 flex h-6 w-6 flex-shrink-0 items-center justify-center">
              {option.icon}
            </div>
          )}
          {/* Text column */}
          <span className="flex-1 truncate text-left">{option.label}</span>
        </>
      )}
    </div>
  );

  // Helper function to render dropdown menu content
  const renderDropdownMenu = () => {
    if (!isOpen) return null;

    const menuBaseClasses =
      "max-h-60 overflow-y-auto rounded-lg border border-secondary-accent bg-white py-1";
    const isMatchWidth = menuWidth === "match";
    const isContentWidth = menuWidth === "content";
    // Any value other than the presets is treated as an explicit CSS width
    // (e.g. '300px', '20rem'); options stretch to fill it and truncate on overflow.
    const customWidth =
      !isMatchWidth && !isContentWidth ? menuWidth : undefined;

    const menuWidthClass = isContentWidth ? "w-max" : "";

    const menuClasses = `${menuBaseClasses} ${menuWidthClass}`;

    const menuStyle = {
      width: isMatchWidth
        ? triggerWidth
          ? `${triggerWidth}px`
          : "100%"
        : customWidth,
    };

    return (
      <Popper
        anchorEl={triggerRef.current}
        open={isOpen}
        position={`${position}-start`}
        id={`${id}-popper`}
        isFlip={position === "top" || position === "bottom"}
        offset={4}
        viewportPadding={0}
        positionStrategy="fixed"
        disableAutoFocus
        onOpened={handleMenuOpened}
        ariaRole="presentation"
        containerClassName="rounded-lg shadow-lg"
      >
        <div
          id={menuId}
          ref={menuRef}
          className={menuClasses}
          style={menuStyle}
          role="listbox"
          aria-labelledby={!isJsxContent && label ? `${id}-label` : undefined}
          aria-label={ariaLabel || placeholder || label || "Options"}
        >
          {loading ? (
            <div className="flex items-center justify-center py-4">
              <Spinner />
            </div>
          ) : options.length > 0 ? (
            groups ? (
              // Render grouped options
              groups.map((group, groupIndex) => (
                <div key={group.id}>
                  {/* Group header */}
                  <div
                    key={group.id}
                    role="group"
                    aria-labelledby={`${group.id}-header`}
                  >
                    {group.groupHeader}
                  </div>
                  {/* Group options */}
                  {group.options.map(renderOption)}
                  {/* Separator between groups (not after last group) */}
                  {groupIndex < groups.length - 1 && (
                    <div className="mx-4 border-t border-[var(--color-secondary-accent)]" />
                  )}
                </div>
              ))
            ) : (
              // Render ungrouped options
              options.map(renderOption)
            )
          ) : (
            <div className={`${textSizeClass} text-secondary-text px-4 py-2`}>
              {noOptionsText || "No options available"}
            </div>
          )}
        </div>
      </Popper>
    );
  };

  return (
    <div
      ref={dropdownRef}
      className={`relative ${className}`}
      data-dropdown-id={id}
    >
      {/* Primary: label, tooltip, caption */}
      {showLabel && (
        <div className="flex items-center justify-between gap-1">
          <label
            htmlFor={`${id}-trigger`}
            id={`${id}-label`}
            className={`subtitle1 leading-normal font-medium ${
              isError
                ? "text-[var(--color-semantic-red-accent)]"
                : isDisabled
                  ? "text-[var(--color-secondary-icon)]"
                  : "text-black"
            }`}
          >
            {label}
            {required && (
              <span
                className="ml-1 text-[var(--color-semantic-red-accent)]"
                aria-hidden="true"
              >
                *
              </span>
            )}
          </label>
          {tooltipContent && (
            <Tooltip content={tooltipContent} position={tooltipPosition}>
              <button
                type="button"
                className={`mt-2 mr-3 flex h-5 w-5 items-center justify-center rounded ${
                  isDisabled
                    ? "text-secondary-icon cursor-pointer"
                    : isError
                      ? "cursor-pointer text-[var(--color-semantic-red-accent)] hover:text-[var(--color-semantic-red-accent)] focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-1 focus:outline-none"
                      : "hover:text-secondary-text cursor-pointer focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-1 focus:outline-none"
                } `}
                aria-label={ariaLabelTooltipButton}
                tabIndex={isDisabled ? -1 : 0}
                disabled={isDisabled}
              >
                <InfoIcon />
              </button>
            </Tooltip>
          )}
        </div>
      )}
      {/* Secondary: no label, tooltip, caption */}

      <div className={`relative ${showLabel ? "mt-1" : ""}`}>
        <div
          ref={triggerRef}
          className={`${triggerStyles} ${effectiveHeight} ${className}`}
          style={{
            width: width,
          }}
          onClick={handleToggle}
          onKeyDown={handleKeyDown}
          role="button"
          tabIndex={isDisabled ? -1 : 0}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-label={ariaLabel}
          {...(!ariaLabel &&
            showLabel && { "aria-labelledby": `${id}-label ${id}-trigger` })}
          id={`${id}-trigger`}
          aria-controls={isOpen ? menuId : undefined}
          aria-disabled={isDisabled ? "true" : "false"}
          aria-invalid={isError ? "true" : "false"}
        >
          {/* JSX Content variant */}
          {isJsxContent ? (
            <div
              className={`flex max-h-full flex-1 items-center truncate leading-normal ${fieldText}`}
            >
              {renderSelectedValue ? (
                customSelectedValue
              ) : selectedOption?.icon ? (
                <div className="flex items-center">{selectedOption.icon}</div>
              ) : selectedOption ? (
                <div className="flex max-h-full w-full items-center overflow-hidden">
                  {selectedOption.label}
                </div>
              ) : placeholder ? (
                <span className={fieldPlaceholder}>{placeholder}</span>
              ) : null}
            </div>
          ) : (
            <>
              {isPrimary && (icon || selectedOption?.icon) && (
                <div className="flex flex-shrink-0 items-center">
                  {selectedOption?.icon || icon}
                </div>
              )}
              <div
                className={`flex-1 truncate leading-normal ${fieldText}`}
                id={`${id}-label`}
              >
                {renderSelectedValue ? (
                  customSelectedValue
                ) : selectedOption ? (
                  selectedOption.label
                ) : placeholder ? (
                  <span className={fieldPlaceholder}>{placeholder}</span>
                ) : null}
              </div>
            </>
          )}

          {!hideArrowIcon && !hideMenu && (
            <span
              className={`inline-flex flex-shrink-0 items-center justify-center transition-transform duration-200 ${
                isOpen ? "rotate-180" : "rotate-0"
              } ${
                isDisabled
                  ? "text-[var(--color-secondary-icon)]"
                  : isError
                    ? "text-[var(--color-semantic-red-accent)]"
                    : "text-black"
              }`}
            >
              {arrowIcon}
            </span>
          )}
        </div>

        {/* Tooltip positioned at the end of the dropdown (secondary only, if needed) */}
        {isSecondary && tooltipContent && (
          <Tooltip
            content={tooltipContent}
            position={tooltipPosition}
            disabled={isDisabled}
          >
            <button
              type="button"
              className={`ml-1 flex h-5 w-5 items-center justify-center rounded ${
                isDisabled
                  ? "cursor-not-allowed text-[var(--color-secondary-background)]"
                  : "hover:text-secondary-text cursor-pointer focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-1 focus:outline-none"
              } `}
              aria-label={ariaLabelTooltipButton}
              tabIndex={isDisabled ? -1 : 0}
              disabled={isDisabled}
            >
              <InfoIcon />
            </button>
          </Tooltip>
        )}

        {renderDropdownMenu()}
      </div>

      {/* Primary and JSX Content: helperText/error below */}
      {(isPrimary || isJsxContent) &&
        ((isError && errorMessage) || helperText) && (
          <div className="mt-2">
            {isError && errorMessage && (
              <p
                id={`${id}-error`}
                className="body3 text-[var(--color-semantic-red-accent)]"
                role="alert"
                aria-live="assertive"
              >
                {errorMessage}
              </p>
            )}
            {!isError && helperText && (
              <p
                id={`${id}-helper`}
                className={`body3 ${isDisabled ? "text-[var(--color-secondary-icon)]" : "text-secondary-text"}`}
                role="status"
                aria-live="polite"
              >
                {helperText}
              </p>
            )}
          </div>
        )}
    </div>
  );
};

export default Dropdown;
export type { DropdownProps, DropdownOption, DropdownGroup };
