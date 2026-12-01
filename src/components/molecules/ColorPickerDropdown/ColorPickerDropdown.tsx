import React, {
  useState,
  useRef,
  useEffect,
  useId,
  KeyboardEvent,
} from "react";
import DropdownArrowIcon from "../../../icons/DropdownArrowIcon";
import { TickIcon } from "../../../icons";
import { Button } from "../../atoms";

export interface ColorPickerOption {
  id: string;
  name: string;
  value: string;
  color: string;
}

export interface ColorPickerDropdownProps {
  // Data props
  colors?: ColorPickerOption[];
  value?: ColorPickerOption | null;
  onChange?: (color: ColorPickerOption | null) => void;

  // Display props
  placeholder?: string;
  label?: string;

  // Accessibility props
  ariaLabel?: string;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
  ariaInvalid?: boolean;
  ariaRequired?: boolean;
  ariaErrorMessage?: string;

  // Screen reader texts
  screenReaderTexts?: {
    dropdownButton?: string;
    dropdownButtonCollapsed?: string;
    dropdownButtonExpanded?: string;
    colorSelected?: string;
    noColors?: string;
    useArrowKeys?: string;
    pressEnterToSelect?: string;
    pressEscapeToClose?: string;
  };

  // Layout props
  width?: string;
  popupWidth?: string;
  popupAlignment?: "left" | "right" | "center";
  maxHeight?: string;

  // Feature toggles
  disabled?: boolean;
  required?: boolean;

  // Styling props
  triggerClassName?: string;
  dropdownClassName?: string;
  colorClassName?: string;
  className?: string;
}

export const ColorPickerDropdown: React.FC<ColorPickerDropdownProps> = ({
  // Data props
  colors = [],
  value = null,
  onChange = () => {},

  // Display props
  placeholder = "",
  label,

  // Accessibility props
  ariaLabel,
  ariaLabelledBy,
  ariaDescribedBy,
  ariaInvalid = false,
  ariaRequired = false,
  ariaErrorMessage,
  screenReaderTexts = {},

  // Layout props
  width = "w-[215px]",
  popupWidth = "w-80",
  popupAlignment = "left",
  maxHeight = "max-h-64",

  // Feature toggles
  disabled = false,
  required = false,

  // Styling props
  triggerClassName = "",
  dropdownClassName = "",
  colorClassName = "",
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [announceText, setAnnounceText] = useState("");

  const dropdownRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const colorRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Generate unique IDs for accessibility
  const dropdownId = useId();
  const popupId = `${dropdownId}-popup`;
  const labelId = `${dropdownId}-label`;
  const announceId = `${dropdownId}-announce`;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset color refs when colors change
  useEffect(() => {
    colorRefs.current = [];
  }, [colors]);

  // Handle keyboard navigation
  const handleKeyDown = (event: KeyboardEvent) => {
    if (disabled) return;

    switch (event.key) {
      case "Enter":
      case " ": {
        event.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else if (focusedIndex >= 0 && focusedIndex < colors.length) {
          const selectedColor = colors[focusedIndex];
          handleSelectColor(selectedColor);
        }
        break;
      }
      case "Escape": {
        if (isOpen) {
          event.preventDefault();
          closeDropdown();
          // Focus will be handled by Button component
        }
        break;
      }
      case "ArrowDown": {
        event.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else {
          const nextIndex =
            focusedIndex < colors.length - 1 ? focusedIndex + 1 : 0;
          setFocusedIndex(nextIndex);
          scrollToColor(nextIndex);
          announceColor(colors[nextIndex], nextIndex);
        }
        break;
      }
      case "ArrowUp": {
        event.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else {
          const prevIndex =
            focusedIndex > 0 ? focusedIndex - 1 : colors.length - 1;
          setFocusedIndex(prevIndex);
          scrollToColor(prevIndex);
          announceColor(colors[prevIndex], prevIndex);
        }
        break;
      }
      case "ArrowRight": {
        if (isOpen) {
          event.preventDefault();
          const nextIndex =
            focusedIndex < colors.length - 1 ? focusedIndex + 1 : 0;
          setFocusedIndex(nextIndex);
          announceColor(colors[nextIndex], nextIndex);
        }
        break;
      }
      case "ArrowLeft": {
        if (isOpen) {
          event.preventDefault();
          const prevIndex =
            focusedIndex > 0 ? focusedIndex - 1 : colors.length - 1;
          setFocusedIndex(prevIndex);
          announceColor(colors[prevIndex], prevIndex);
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

  // Open dropdown with accessibility announcements
  const openDropdown = () => {
    setIsOpen(true);
    setFocusedIndex(-1);

    const colorCount = colors.length;
    let announcement = screenReaderTexts.dropdownButtonExpanded || "";
    if (colorCount > 0) {
      announcement += ` ${colorCount}`;
    }
    if (screenReaderTexts.useArrowKeys) {
      announcement += ` ${screenReaderTexts.useArrowKeys}`;
    }
    setAnnounceText(announcement);
  };

  // Close dropdown
  const closeDropdown = () => {
    setIsOpen(false);
    setFocusedIndex(-1);
    setAnnounceText(screenReaderTexts.dropdownButtonCollapsed || "");
  };

  // Handle color selection
  const handleSelectColor = (color: ColorPickerOption) => {
    onChange(color);
    closeDropdown();

    // Focus will be handled by Button component automatically
    setAnnounceText(`${color.name} ${screenReaderTexts.colorSelected}`);
  };

  // Scroll to focused color
  const scrollToColor = (index: number) => {
    const colorElement = colorRefs.current[index];
    if (colorElement && popupRef.current) {
      colorElement.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  };

  // Announce color for screen readers
  const announceColor = (color: ColorPickerOption, index: number) => {
    const announcement = `${color.name}, ${index + 1} of ${colors.length}`;
    setAnnounceText(announcement);
  };

  // Get popup alignment classes
  const getPopupAlignmentClass = () => {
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

  // Get display value for selected color
  const getDisplayValue = () => {
    if (value) {
      return (
        <div
          className="border-secondary-accent size-6 rounded-full border"
          style={{ backgroundColor: value.color }}
        />
      );
    }
    return placeholder;
  };

  // Get color button className
  const getColorButtonClassName = (index: number) => {
    const baseClasses = [
      "size-7",
      "rounded-full",
      "border",
      "border-secondary-accent",
      "transition-all",
      "duration-200",
      "focus:ring-2",
      "focus:ring-primary-accent",
      "focus:ring-offset-1",
      "focus:outline-none",
    ];

    // Add focused state classes
    if (focusedIndex === index) {
      baseClasses.push("ring-2", "ring-primary-accent");
    }

    // Add disabled/enabled state classes
    if (disabled) {
      baseClasses.push("cursor-not-allowed", "opacity-50");
    } else {
      baseClasses.push("cursor-pointer", "hover:scale-110", "hover:shadow-lg");
    }

    // Add custom className if provided
    if (colorClassName) {
      baseClasses.push(colorClassName);
    }

    return baseClasses.join(" ");
  };

  return (
    <div className={`relative ${width} ${className}`} ref={dropdownRef}>
      {/* Label */}
      {label && (
        <label
          id={labelId}
          className={`subtitle1 mb-1 block text-black ${disabled ? "opacity-50" : ""}`}
        >
          {label}
          {required && <span className="text-semantic-red-accent ml-1">*</span>}
        </label>
      )}

      {/* Live region for announcements */}
      <div
        id={announceId}
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {announceText}
      </div>

      {/* Trigger */}
      <div className="inline-flex items-start justify-start self-stretch">
        <div className="inline-flex flex-1 flex-col items-start justify-start gap-1 overflow-hidden rounded-lg p-1">
          <Button
            tabIndex={0}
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
            className={`w-full justify-between rounded-lg ${triggerClassName}`}
            onClick={() =>
              !disabled && (isOpen ? closeDropdown() : openDropdown())
            }
            onKeyDown={handleKeyDown}
            disabled={disabled}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-controls={isOpen ? popupId : undefined}
            aria-describedby={ariaDescribedBy}
            aria-labelledby={label ? labelId : ariaLabelledBy}
            aria-label={
              ariaLabel ||
              (!label ? screenReaderTexts.dropdownButton : undefined)
            }
            aria-invalid={ariaInvalid}
            aria-required={ariaRequired}
            aria-errormessage={
              ariaInvalid && ariaErrorMessage ? ariaErrorMessage : undefined
            }
          >
            {getDisplayValue()}
          </Button>
        </div>
      </div>

      {/* Color Picker Popup */}
      {isOpen && !disabled && (
        <div
          ref={popupRef}
          id={popupId}
          role="listbox"
          aria-labelledby={label ? labelId : undefined}
          aria-label={
            !label ? ariaLabel || screenReaderTexts.dropdownButton : undefined
          }
          className={`${popupWidth} absolute top-full z-50 mt-1 flex flex-col items-start justify-start overflow-hidden rounded-lg bg-white shadow-[0_4px_16px_rgba(0,0,0,0.12)] ${getPopupAlignmentClass()} ${dropdownClassName}`}
        >
          <div
            className={`flex-1 self-stretch overflow-y-auto ${maxHeight} p-3 focus:outline-none`}
            tabIndex={0}
            onKeyDown={handleKeyDown}
          >
            <div className="flex flex-wrap gap-3">
              {colors.map((color, index) => (
                <button
                  key={color.id}
                  ref={(el) => {
                    colorRefs.current[index] = el;
                  }}
                  type="button"
                  className={getColorButtonClassName(index)}
                  style={{ backgroundColor: color.color }}
                  onClick={() => !disabled && handleSelectColor(color)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectColor(color);
                    }
                  }}
                  disabled={disabled}
                  role="option"
                  aria-selected={value?.id === color.id}
                  aria-label={`${color.name}`}
                  title={color.name}
                >
                  <div className="flex size-full items-center justify-center">
                    {value?.id === color.id && (
                      <TickIcon fill="white" width={12} height={12} />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ColorPickerDropdown;
