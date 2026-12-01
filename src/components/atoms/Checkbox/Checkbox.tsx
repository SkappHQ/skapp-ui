import React from "react";

export type CheckboxState = "default" | "focus" | "selected" | "disabled";

export interface CheckboxProps {
  id?: string;
  label?: string;
  state?: CheckboxState;
  checked?: boolean;
  disabled?: boolean;
  focused?: boolean;
  onChange?: (checked: boolean) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  className?: string;
  labelClassName?: string;
  ariaLabel?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  id,
  label,
  state,
  checked = false,
  disabled = false,
  focused = false,
  onChange,
  onFocus,
  onBlur,
  className = "",
  labelClassName = "",
  ariaLabel = "",
}) => {
  // Determine the actual state based on props
  const actualState: CheckboxState =
    state ||
    (disabled
      ? "disabled"
      : focused
        ? "focus"
        : checked
          ? "selected"
          : "default");

  const handleClick = () => {
    if (!disabled && onChange) {
      onChange(!checked);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      handleClick();
    }
  };

  const getCheckboxStyles = () => {
    switch (actualState) {
      case "focus":
        return "border-2 border-primary-accent";
      case "selected":
        return "bg-primary-accent border-2 border-primary-accent group-hover:border-primary";
      case "disabled":
        return "bg-neutral-100 border-2 border-gray-200";
      default:
        return "border-2 border-primary hover:border-primary-accent";
    }
  };

  const getLabelStyles = () => {
    switch (actualState) {
      case "disabled":
        return "text-neutral-400";
      default:
        return "text-black";
    }
  };

  const sizeClass = "size-5"; // Medium size
  const gapClass = "gap-3"; // Medium gap

  return (
    <div className={`inline-flex items-start justify-start ${className}`}>
      <div
        data-size="Medium"
        data-state={actualState.charAt(0).toUpperCase() + actualState.slice(1)}
        className={`flex items-center justify-start ${gapClass}`}
      >
        <div
          data-state={
            actualState.charAt(0).toUpperCase() + actualState.slice(1)
          }
          id={id}
          className={`group relative ${sizeClass} cursor-pointer`}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          tabIndex={disabled ? -1 : 0}
          role="checkbox"
          aria-checked={checked}
          aria-disabled={disabled}
          aria-label={ariaLabel}
          onFocus={onFocus}
          onBlur={onBlur}
        >
          <div
            className={`${sizeClass} absolute top-0 left-0 rounded-sm ${getCheckboxStyles()}`}
          />
          {actualState === "selected" && (
            <svg
              className={`${sizeClass} absolute top-0 left-0`}
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.5 4.5L6 12L2.5 8.5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
        {label && (
          <label
            htmlFor={id}
            className={`body1 cursor-pointer justify-start leading-7 ${getLabelStyles()} ${labelClassName}`}
            onClick={handleClick}
          >
            {label}
          </label>
        )}
      </div>
    </div>
  );
};

export default Checkbox;
