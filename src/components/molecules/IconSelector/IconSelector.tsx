import React, { useState } from "react";
import Tooltip, { TooltipPosition } from "../../atoms/Tooltip/Tooltip";
import { InfoIcon, TickIcon } from "../../../icons";

export interface IconOption {
  id: string;
  name: string;
  value: string;
  component: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  backgroundColor: string;
}

export interface IconSelectorProps {
  label?: string;
  caption?: string;
  tooltipContent?: string;
  tooltipPosition?: TooltipPosition;
  icons: IconOption[];
  selectedIconId?: string;
  onIconChange?: (icon: IconOption) => void;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  ariaLabel?: string;
}

const IconSelector: React.FC<IconSelectorProps> = ({
  label = "Icon",
  caption,
  tooltipContent,
  tooltipPosition = "top",
  icons,
  selectedIconId,
  onIconChange,
  className = "",
  disabled = false,
  required = false,
  ariaLabel,
}) => {
  const [internalSelectedId, setInternalSelectedId] = useState<string | null>(
    null,
  );

  const selectedId =
    selectedIconId !== undefined ? selectedIconId : internalSelectedId;
  const isControlled = selectedIconId !== undefined;

  const handleIconSelect = (icon: IconOption) => {
    if (disabled) return;

    if (!isControlled) {
      setInternalSelectedId(icon.id);
    }

    onIconChange?.(icon);
  };

  const handleKeyDown = (event: React.KeyboardEvent, icon: IconOption) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleIconSelect(icon);
    }
  };

  return (
    <div
      className={`inline-flex flex-col items-start justify-start ${className}`}
      role="group"
      aria-label={ariaLabel}
    >
      <div className="flex flex-col items-start justify-start gap-3 self-stretch">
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
                aria-label="More information about icon selection"
                disabled={disabled}
              >
                <InfoIcon />
              </button>
            </Tooltip>
          )}
        </div>

        <div className="flex flex-col items-start justify-start gap-2 self-stretch">
          <div className="grid grid-cols-9 gap-4 self-stretch">
            {icons.map((icon) => {
              const isSelected = selectedId === icon.id;
              const IconComponent = icon.component;

              return (
                <button
                  key={icon.id}
                  type="button"
                  className={`focus:ring-primary-accent relative size-8 rounded-full p-1.5 focus:ring-2 focus:outline-1 focus:outline-offset-[-1px] focus:outline-white ${
                    disabled
                      ? "cursor-not-allowed opacity-50"
                      : "cursor-pointer"
                  } ${isSelected ? "ring-primary-accent ring-2 outline-1 outline-offset-[-1px] outline-white" : ""}`}
                  style={{ backgroundColor: icon.backgroundColor }}
                  onClick={() => handleIconSelect(icon)}
                  onKeyDown={(e) => handleKeyDown(e, icon)}
                  disabled={disabled}
                  aria-label={`${icon.name}`}
                  aria-pressed={isSelected}
                  title={icon.name}
                >
                  <div className="flex size-full items-center justify-center">
                    <IconComponent className="size-4" />
                    {isSelected && (
                      <div className="absolute top-[-4px] right-[-4px] flex size-3 items-center justify-center rounded-full bg-[#62B774] outline-1 outline-white">
                        <TickIcon className="size-2" fill="white" />
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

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

export default IconSelector;
