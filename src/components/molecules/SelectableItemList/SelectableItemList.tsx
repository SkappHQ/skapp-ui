import React, { RefObject } from "react";
import { Checkbox, Label, RadioButton } from "../../atoms";

export interface ChipItem<T> {
  label: string;
  value: T;
}

export type SelectionMode = "single" | "multiple";

export interface SelectableItemListProps<T> {
  title?: string;
  items: ChipItem<T>[];
  selectedValues: T[];
  onChipClick: (value: T) => void;
  chipRefs?: RefObject<{ [key: string]: HTMLDivElement | null }>;
  checkboxThreshold?: number;
  selectionMode?: SelectionMode;
  className?: string;
}

const SelectableItemList = <T,>({
  title,
  items,
  selectedValues,
  onChipClick,
  chipRefs,
  checkboxThreshold = 5,
  selectionMode = "multiple",
  className = "",
}: SelectableItemListProps<T>) => {
  const isSelected = (value: T) => selectedValues.includes(value);
  const showAsCheckboxList = items.length > checkboxThreshold;

  if (selectionMode === "single") {
    return (
      <div className="flex flex-col gap-2">
        {title && <p className="subtitle3">{title}</p>}
        <div
          role="radiogroup"
          aria-label={title}
          className={`flex flex-row flex-wrap gap-x-4 gap-y-2 ${className}`}
        >
          {items.map(({ label, value }, index) => {
            const selected = isSelected(value);
            return (
              <div
                key={String(value)}
                ref={(el) => {
                  if (chipRefs?.current && title) {
                    chipRefs.current[`${title}${index}`] = el;
                  }
                }}
                role="radio"
                aria-checked={selected}
                aria-label={label}
                tabIndex={0}
                onClick={() => onChipClick(value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onChipClick(value);
                  }
                }}
                className="flex cursor-pointer flex-row items-center gap-2"
              >
                <RadioButton isSelected={selected} variant="dot" />
                <p className="body2 truncate" title={label}>
                  {label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (showAsCheckboxList) {
    return (
      <div className="flex flex-col gap-2">
        {title && <p className="subtitle3">{title}</p>}
        <div
          className={`flex max-h-64 flex-col gap-2 overflow-y-auto ${className}`}
        >
          {items.map(({ label, value }, index) => {
            const selected = isSelected(value);
            return (
              <div
                key={String(value)}
                ref={(el) => {
                  if (chipRefs?.current && title) {
                    chipRefs.current[`${title}${index}`] = el;
                  }
                }}
                className="flex flex-row items-center gap-2"
              >
                <Checkbox
                  checked={selected}
                  onChange={() => onChipClick(value)}
                  ariaLabel={label}
                />
                <p className="body2 truncate" title={label}>
                  {label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {title && <p className="subtitle3">{title}</p>}
      <div className="flex flex-row flex-wrap gap-2 space-x-1">
        {items.map(({ label, value }, index) => {
          const selected = isSelected(value);
          return (
            <Label
              key={String(value)}
              ref={(el) => {
                if (chipRefs?.current && title) {
                  chipRefs.current[`${title}${index}`] = el;
                }
              }}
              role="button"
              tabIndex={0}
              onClick={() => onChipClick(value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onChipClick(value);
                }
              }}
              aria-pressed={selected}
              aria-label={label}
              backgroundColor={
                selected
                  ? "bg-primary-background border-primary-accent"
                  : "bg-tertiary-background border-transparent"
              }
              textColor={selected ? "text-primary-text" : ""}
              className="h-8 min-w-0 cursor-pointer border transition-colors"
            >
              <span className="body3 truncate" title={label}>
                {label}
              </span>
            </Label>
          );
        })}
      </div>
    </div>
  );
};

export default SelectableItemList;
