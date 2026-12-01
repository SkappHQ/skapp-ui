import React, { FC } from "react";
import { DateRange } from "react-day-picker";
import SingleDateField from "./SingleDateField";

/**
 * A date range field built on top of the DatePicker atom. Displays a label
 *
 * @param label - Label displayed above the From/To fields.
 * @param fromPlaceholder - Placeholder text for the 'From' date field.
 * @param toPlaceholder - Placeholder text for the 'To' date field.
 * @param value - Currently selected date range ({ from, to }).
 * @param onChange - Callback fired when either the From or To date changes. Receives `undefined` when both dates are cleared.
 */
export interface DateRangePickerProps {
  label?: string;
  fromPlaceholder?: string;
  toPlaceholder?: string;
  value?: DateRange;
  onChange?: (range: DateRange | undefined) => void;
}

const DateRangePicker: FC<DateRangePickerProps> = ({
  label,
  fromPlaceholder,
  toPlaceholder,
  value,
  onChange,
}) => {
  const selectChange = (value: DateRange) => {
    onChange?.(value.from || value.to ? value : undefined);
  };

  return (
    <div className="flex flex-col gap-2">
      {label && <p className="subtitle1">{label}</p>}
      <div role="group" aria-label={label} className="flex flex-row gap-2">
        <SingleDateField
          selected={value?.from}
          onSelect={(date) => selectChange({ from: date, to: value?.to })}
          placeholder={fromPlaceholder}
          ariaLabel={fromPlaceholder}
          position="bottom-start"
          disabled={value?.to ? { after: value.to } : undefined}
        />
        <SingleDateField
          selected={value?.to}
          onSelect={(date) => selectChange({ from: value?.from, to: date })}
          placeholder={toPlaceholder}
          ariaLabel={toPlaceholder}
          position="bottom-end"
          disabled={value?.from ? { before: value.from } : undefined}
        />
      </div>
    </div>
  );
};

export default DateRangePicker;
