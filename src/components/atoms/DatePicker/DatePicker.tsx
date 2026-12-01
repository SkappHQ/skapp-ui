import React, { useRef, useState, cloneElement, useId } from "react";
import {
  DayPicker,
  DayPickerProps,
  getDefaultClassNames,
} from "react-day-picker";
import "react-day-picker/dist/style.css";
import { Popper, type PopperProps } from "../../molecules/Popper";

/**
 * Props for the DatePicker component
 * @extends DayPickerProps from react-day-picker
 */
export type DatePickerProps = DayPickerProps & {
  /**
   * The trigger element that will open the date picker when clicked.
   * Must be a single React element (button, div, etc.)
   */
  children: React.ReactElement;

  /**
   * External ref to control the trigger element from parent component.
   * When provided, the DatePicker won't manage its own internal ref.
   * Useful for programmatic control or focus management.
   */
  triggerRef?: React.RefObject<HTMLElement>;

  /**
   * Props to pass to the underlying Popper component.
   * Controls position, offset, aria labels, etc.
   */
  popperProps?: Partial<
    Omit<PopperProps, "anchorEl" | "open" | "handleClose" | "id" | "children">
  >;

  /**
   * Controls the open/closed state of the calendar popover.
   * When provided, the component becomes controlled.
   * Use with onOpenChange for full control.
   */
  isOpen?: boolean;

  /**
   * Callback fired when the calendar popover should open or close.
   * Required when using controlled mode (isOpen prop).
   * @param open - The new open state
   */
  onOpenChange?: (open: boolean) => void;
};

export const DatePicker: React.FC<DatePickerProps> = ({
  children,
  triggerRef: externalTriggerRef,
  popperProps = {},
  isOpen: externalIsOpen,
  onOpenChange: externalOnOpenChange,
  navLayout = "around",
  ...dayPickerProps
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);

  const isOpen = externalIsOpen ?? internalIsOpen;
  const internalOnOpenChange = externalOnOpenChange || setInternalIsOpen;

  const internalTriggerRef = useRef<HTMLElement>(null);
  const triggerRef = externalTriggerRef || internalTriggerRef;
  const calendarId = useId();

  const defaultClassNames = getDefaultClassNames();

  const handleTriggerClick = () => {
    internalOnOpenChange(!isOpen);
  };

  const handleClose = () => {
    internalOnOpenChange(false);
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleTriggerClick();
    } else if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      event.nativeEvent.stopImmediatePropagation();
      handleClose();
    }
  };

  const formatWeekdayName = (
    date: Date,
    options?: { locale?: string | { code?: string } },
  ) => {
    const locale = options?.locale;
    const localeCode =
      typeof locale === "string" ? locale : (locale?.code ?? undefined);
    return date.toLocaleDateString(localeCode, { weekday: "short" });
  };

  // Clone the children (custom button) and add click/keyboard handlers and ref
  const childProps = {
    ...(externalTriggerRef ? {} : { ref: internalTriggerRef }),
    onClick: handleTriggerClick,
    onKeyDown: handleTriggerKeyDown,
    "aria-expanded": isOpen,
    "aria-haspopup": "dialog" as const,
    "aria-controls": isOpen ? calendarId : undefined,
  };

  const triggerElement = cloneElement(children, childProps);

  return (
    <>
      {triggerElement}
      <Popper
        anchorEl={triggerRef.current}
        id={calendarId}
        open={isOpen}
        handleClose={handleClose}
        position="bottom"
        {...popperProps}
        wrapperClassName={`min-w-max rounded-lg border border-secondary-accent bg-white shadow-lg p-2 ${popperProps.wrapperClassName || ""}`}
      >
        <DayPicker
          {...dayPickerProps}
          navLayout={navLayout}
          onDayClick={(day, modifiers, e) => {
            if (dayPickerProps.mode === "single") {
              handleClose();
            }
            dayPickerProps.onDayClick?.(day, modifiers, e);
          }}
          formatters={{
            ...dayPickerProps.formatters,
            formatWeekdayName,
          }}
          classNames={{
            root: `${defaultClassNames.root}`,
            chevron: "p-0.5",
            month_caption: `${defaultClassNames.month_caption} h3`,
            weekday: "subtitle1 pb-1",
            month_grid: "border-separate border-spacing-x-2 border-spacing-y-1",
            day: "h-9 w-9 rounded-full",
            day_button:
              "h-full w-full rounded-full body1 transition-all duration-200 cursor-pointer hover:bg-tertiary-background hover:scale-105 disabled:cursor-not-allowed",
            selected:
              "bg-primary-text text-white [&>button]:hover:bg-transparent",
            today: "border border-secondary-accent",
            disabled: "cursor-not-allowed opacity-50",
            range_start: "bg-primary-text text-white",
            range_end: "bg-primary-text text-white",
            range_middle: "!bg-primary !text-black",
          }}
        />
      </Popper>
    </>
  );
};

export default DatePicker;
