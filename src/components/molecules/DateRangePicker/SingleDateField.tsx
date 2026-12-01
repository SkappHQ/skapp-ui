import React, { FC, RefObject, useRef } from "react";
import { Matcher } from "react-day-picker";
import { DatePicker } from "../../atoms/DatePicker/DatePicker";
import { InputField } from "../InputField";

export type DateFieldPosition = "bottom-start" | "bottom-end";

export interface SingleDateFieldProps {
  selected?: Date;
  onSelect: (date: Date | undefined) => void;
  placeholder?: string;
  ariaLabel?: string;
  position: DateFieldPosition;
  disabled?: Matcher;
}

const SingleDateField: FC<SingleDateFieldProps> = ({
  selected,
  onSelect,
  placeholder,
  ariaLabel,
  position,
  disabled,
}) => {
  const triggerRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      triggerRef.current?.click();
    }
  };

  return (
    <DatePicker
      mode="single"
      selected={selected}
      onSelect={onSelect}
      disabled={disabled}
      triggerRef={triggerRef as RefObject<HTMLElement>}
      popperProps={{ position }}
    >
      <div ref={triggerRef} className="flex-1">
        <InputField
          readOnly
          fullWidth
          placeholder={placeholder}
          aria-label={ariaLabel ?? placeholder}
          value={selected ? selected.toLocaleDateString() : ""}
          onKeyDown={handleKeyDown}
          styleOverrides={{ input: "cursor-pointer" }}
        />
      </div>
    </DatePicker>
  );
};

export default SingleDateField;
