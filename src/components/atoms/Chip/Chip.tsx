import React from "react";
import { ReactElement, ReactNode } from "react";
import CloseIcon from "../../../icons/CloseIcon";

type ChipSize = "sm" | "lg";

interface ChipAriaLabels {
  chip?: string;
  removeButton?: string;
}

interface ChipProps {
  label: ReactNode;
  size?: ChipSize;
  isSelected?: boolean;
  disabled?: boolean;
  prefixIcon?: ReactElement;
  onClick?: () => void;
  onDelete?: () => void;
  ariaLabel?: ChipAriaLabels;
  className?: string;
}

/**
 * A pill-shaped selectable element with an optional prefix icon and close icon.
 * Supports keyboard interaction — Enter or Space selects, Backspace or Delete
 * removes while selected. The chip sizes itself to its content, so constrain or
 * truncate the label at the call site when space is limited.
 *
 * Specifications:
 *  Large — border-radius: 64px | font: 14px | padding: 12px 16px | height: 41px
 *  Small — border-radius: 64px | font: 12px | padding:  8px 12px | height: 32px
 *
 * @param label - The content displayed inside the chip
 * @param size - Size variant — "lg" (Large) or "sm" (Small) (default: "lg")
 * @param isSelected - Whether the chip is in the selected state (default: false)
 * @param disabled - Whether the chip is disabled (default: false)
 * @param prefixIcon - Icon rendered before the label
 * @param onClick - Click handler for the chip
 * @param onDelete - Delete handler; shows the close icon when provided
 * @param ariaLabel - Accessible names for the chip and its close button; both icons are hidden from assistive tech, so the close button relies on `ariaLabel.removeButton` for its name
 * @param className - Additional CSS classes for the outer container
 * @returns TSX.Element - Rendered chip component
 */
const Chip: React.FC<ChipProps> = ({
  label,
  size = "lg",
  isSelected = false,
  disabled = false,
  prefixIcon,
  onClick,
  onDelete,
  ariaLabel,
  className = "",
}) => {
  const baseStyles = "inline-flex items-center rounded-[64px]";

  const sizeStyles =
    size === "lg" ? "px-4 py-3 body2 gap-2" : "px-3 py-2 body3 gap-2";

  const stateStyles = disabled
    ? "bg-tertiary-background text-disabled-text cursor-not-allowed"
    : isSelected
      ? "bg-primary-background border border-primary-accent text-primary-text cursor-pointer"
      : "bg-tertiary-background cursor-pointer hover:bg-secondary-accent";

  const prefixElement = prefixIcon ? (
    <span className="flex items-center" aria-hidden="true">
      {prefixIcon}
    </span>
  ) : null;

  const handleDelete = () => {
    if (!disabled && isSelected && onDelete) {
      onDelete();
    }
  };

  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={ariaLabel?.chip}
      aria-disabled={disabled}
      aria-pressed={isSelected}
      className={`${baseStyles} ${sizeStyles} ${stateStyles} ${className}`}
      onClick={handleClick}
      onKeyDown={(e) => {
        if ((e.key === "Enter" || e.key === " ") && !disabled) {
          e.preventDefault();
          handleClick();
        }
      }}
      onKeyUp={(e) => {
        if (
          (e.key === "Backspace" || e.key === "Delete") &&
          !disabled &&
          isSelected &&
          onDelete
        ) {
          onDelete();
        }
      }}
    >
      {prefixElement}
      <span>{label}</span>
      {onDelete && (
        <button
          type="button"
          className="cursor-pointer"
          aria-label={ariaLabel?.removeButton}
          tabIndex={isSelected ? 0 : -1}
          onClick={handleDelete}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !disabled) {
              e.preventDefault();
              e.stopPropagation();
              if (onDelete) {
                onDelete();
              }
            }
          }}
          disabled={disabled}
        >
          <CloseIcon />
        </button>
      )}
    </div>
  );
};

export default Chip;
export type { ChipProps, ChipAriaLabels };
