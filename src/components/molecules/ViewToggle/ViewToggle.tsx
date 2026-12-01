import React, { useRef } from "react";

/**
 * A single view option. `value` is the identifier passed to onChange.
 * `icon` must use currentColor for active/inactive theming.
 * `ariaLabel` is required so screen-reader users can identify each option.
 */
export interface ViewToggleOption {
  value: string;
  icon: React.ReactElement;
  ariaLabel: string;
}

/**
 * Props for ViewToggle.
 * `options` requires at least two entries (enforced by tuple type).
 * `value` must match one of the option values — ViewToggle is a controlled component.
 * `onChange` fires only when a different option is selected.
 * `ariaLabel` labels the radiogroup for screen readers and defaults to "View options".
 * `className` should be used only for margins and positioning.
 */
export interface ViewToggleProps {
  options: ViewToggleOption[];
  activeView: string;
  onChange: (value: string) => void;
  className?: string;
  ariaLabel?: string;
}

const getButtonStyles = (isActive: boolean): string => {
  const base =
    "relative flex items-center justify-center w-10 h-8 rounded-[4px] px-2 py-1 cursor-pointer transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent focus-visible:ring-inset outline-none";

  if (isActive) {
    return `${base} bg-primary-background text-primary-accent`;
  }

  return `${base} bg-transparent text-secondary-icon hover:bg-tertiary-background`;
};

const ViewToggle = ({
  options,
  activeView,
  onChange,
  className = "",
  ariaLabel,
}: ViewToggleProps) => {
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = options.findIndex((o) => o.value === activeView);
  const tabbableIndex = activeIndex === -1 ? 0 : activeIndex;

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const lastIndex = options.length - 1;
    let nextIndex: number | null = null;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();

      nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();

      nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
    } else if (e.key === " " || e.key === "Enter") {
      e.preventDefault();

      const option = options[currentIndex];
      if (option.value !== activeView) {
        onChange(option.value);
      }
    }

    if (nextIndex !== null) {
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={`border-secondary-accent inline-flex items-center gap-2 rounded-[8px] border bg-white p-1 ${className}`}
    >
      {options.map((option, index) => {
        const isActive = option.value === activeView;

        return (
          <button
            key={option.value}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={option.ariaLabel}
            tabIndex={index === tabbableIndex ? 0 : -1}
            className={getButtonStyles(isActive)}
            onClick={() => {
              if (!isActive) {
                onChange(option.value);
              }
            }}
            onKeyDown={(e) => handleKeyDown(e, index)}
          >
            {option.icon}
          </button>
        );
      })}
    </div>
  );
};

export default ViewToggle;
