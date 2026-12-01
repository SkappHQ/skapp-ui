import React, {
  Dispatch,
  JSX,
  KeyboardEvent,
  RefObject,
  SetStateAction,
} from "react";
import { SelectableListItem } from "../../atoms";

export interface SelectableListOption<T> {
  label: string;
  value: T;
}

export interface SelectableListProps<T> {
  options: SelectableListOption<T>[];
  selected: T;
  setSelected: Dispatch<SetStateAction<T>>;
  firstColumnItems?: RefObject<{ [key: string]: HTMLDivElement | null }>;
  secondColumnItems?: RefObject<{ [key: string]: HTMLDivElement | null }>;
  onSelectionChange?: (value: T) => void;
  getSecondColumnFirstKey?: (value: T) => string;
}

const SelectableList = <T,>({
  options,
  selected,
  setSelected,
  firstColumnItems,
  secondColumnItems,
  onSelectionChange,
  getSecondColumnFirstKey,
}: SelectableListProps<T>): JSX.Element => {
  const handleClick = (value: T) => {
    setSelected(value);
    onSelectionChange?.(value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>, value: T) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelected(value);
      onSelectionChange?.(value);

      if (secondColumnItems?.current && getSecondColumnFirstKey) {
        requestAnimationFrame(() => {
          const firstChildKey = getSecondColumnFirstKey(value);
          if (secondColumnItems.current?.[firstChildKey]) {
            secondColumnItems.current[firstChildKey]?.focus();
          }
        });
      }
    }
  };

  return (
    <div className="flex flex-col gap-2 px-5 py-4">
      {options.map((option) => (
        <SelectableListItem
          ref={(el: HTMLButtonElement | null) => {
            if (firstColumnItems?.current) {
              firstColumnItems.current[String(option.value)] =
                el as HTMLDivElement | null;
            }
          }}
          key={String(option.value)}
          label={option.label}
          isSelected={selected === option.value}
          onClick={() => handleClick(option.value)}
          onKeyDown={(e) => handleKeyDown(e, option.value)}
        />
      ))}
    </div>
  );
};

export default SelectableList;
