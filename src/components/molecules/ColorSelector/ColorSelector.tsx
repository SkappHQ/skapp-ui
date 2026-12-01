import React, { useState } from "react";
import Card from "../../atoms/Card/Card";
import Tooltip, { TooltipPosition } from "../../atoms/Tooltip/Tooltip";
import { InfoIcon, TickIcon } from "../../../icons";

export interface ColorOption {
  id: string;
  name: string;
  value: string;
  color: string;
}

export interface ColorSelectorProps {
  id?: string;
  label?: string;
  caption?: string;
  tooltipContent?: string;
  tooltipPosition?: TooltipPosition;
  colors: ColorOption[];
  selectedColorId?: string;
  onColorChange?: (color: ColorOption) => void;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  ariaLabel?: string;
}

const ColorSelector: React.FC<ColorSelectorProps> = ({
  id,
  label,
  caption,
  tooltipContent,
  tooltipPosition = "top",
  colors,
  selectedColorId,
  onColorChange,
  className = "",
  disabled = false,
  required = false,
  ariaLabel,
}) => {
  const [internalSelectedId, setInternalSelectedId] = useState<string | null>(
    null,
  );

  const selectedId =
    selectedColorId !== undefined ? selectedColorId : internalSelectedId;
  const isControlled = selectedColorId !== undefined;

  const handleColorSelect = (color: ColorOption) => {
    if (disabled) return;

    if (!isControlled) {
      setInternalSelectedId(color.id);
    }

    onColorChange?.(color);
  };

  const handleKeyDown = (event: React.KeyboardEvent, color: ColorOption) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleColorSelect(color);
    }
  };

  return (
    <div
      id={id}
      className={`inline-flex w-full flex-col items-start justify-start ${className}`}
      role="group"
      aria-label={ariaLabel}
    >
      <div className="flex flex-col items-start justify-start gap-1 self-stretch">
        <div className="inline-flex items-center justify-start gap-2 self-stretch pr-3">
          <div
            className={`subtitle1 flex-1 justify-start text-black ${disabled ? "opacity-50" : ""}`}
          >
            {label}
            {required && (
              <span className="text-semantic-red-accent ml-1">*</span>
            )}
          </div>
          {tooltipContent && (
            <Tooltip content={tooltipContent} position={tooltipPosition}>
              <button
                type="button"
                className="text-secondary-text focus:ring-primary-text relative flex size-6 items-center justify-center overflow-hidden rounded hover:text-black focus:ring-2 focus:ring-offset-1"
                aria-label="More information about color selection"
                disabled={disabled}
              >
                <InfoIcon />
              </button>
            </Tooltip>
          )}
        </div>

        <Card
          className={`bg-tertiary-background inline-flex h-12 items-center justify-start gap-3 self-stretch rounded-lg px-3 py-2.5 outline-none ${
            disabled ? "cursor-not-allowed opacity-50" : ""
          }`}
        >
          <div className="flex w-full items-center justify-between gap-2">
            {colors.map((color) => {
              const isSelected = selectedId === color.id;

              return (
                <button
                  key={color.id}
                  type="button"
                  className={`focus:ring-primary-text size-7 rounded-full p-1.5 outline-2 outline-transparent transition-all duration-200 focus:ring-2 focus:ring-offset-0 focus:outline-none ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
                  style={{ backgroundColor: color.color }}
                  onClick={() => handleColorSelect(color)}
                  onKeyDown={(e) => handleKeyDown(e, color)}
                  disabled={disabled}
                  aria-label={`Select ${color.name} color`}
                  aria-pressed={isSelected}
                  title={color.name}
                >
                  {isSelected && (
                    <div className="flex size-full items-center justify-center">
                      <TickIcon fill="white" width={40} height={40} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </Card>

        {caption && (
          <div
            className={`text-secondary-text body3 justify-start self-stretch ${disabled ? "opacity-50" : ""}`}
          >
            {caption}
          </div>
        )}
      </div>
    </div>
  );
};

export default ColorSelector;
