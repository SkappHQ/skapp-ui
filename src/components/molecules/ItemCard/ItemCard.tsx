import React, { useRef, useState, useCallback, useEffect } from "react";
import { Avatar, AvatarProps } from "../../atoms/Avatar";
import { EnterIcon } from "../../../icons";
import { Dropdown } from "../Dropdown";

/**
 * @param onChange - Callback when value is changed textarea
 * @param placeholder - Placeholder text for the text area
 * @param itemTypeOptions - Array of options for the item type dropdown. For jsx-content variant, use JSX elements in the label property
 * @param assigneeProps - Props to pass to the Avatar component for the assignee
 * @param primaryAction - Click handler for both the action menu button and Enter key interaction
 * @param textareaAriaLabel - ARIA label for the textarea
 * @param onItemTypeChange - Callback when item type is changed
 * @param buttonAriaLabel - ARIA label for the action button (default: 'Item actions')
 */

export interface ItemTypeOption {
  id: string;
  label: string | React.ReactNode;
  value: string;
}

export interface ItemCardProps {
  onChange?: (value: string) => void;
  placeholder?: string;
  itemTypeOptions?: ItemTypeOption[];
  assigneeProps?: AvatarProps;
  primaryAction?: (event?: React.MouseEvent<HTMLButtonElement>) => void;
  textareaAriaLabel?: string;
  buttonAriaLabel?: string;
  autoFocus?: boolean;
  onItemTypeChange?: (selectedOption: ItemTypeOption) => void;
}

const ItemCard: React.FC<ItemCardProps> = ({
  onChange,
  placeholder,
  itemTypeOptions = [],
  assigneeProps,
  primaryAction,
  textareaAriaLabel,
  buttonAriaLabel,
  autoFocus = false,
  onItemTypeChange,
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [selectedItemType, setSelectedItemType] = useState<string | undefined>(
    itemTypeOptions.length > 0 ? itemTypeOptions[0].value : undefined,
  );

  const handleItemTypeChange = (value: string) => {
    setSelectedItemType(value);
    const selectedOption = itemTypeOptions.find(
      (option) => option.value === value,
    );
    onItemTypeChange?.(selectedOption!);
  };

  useEffect(() => {
    if (autoFocus && textareaRef.current) {
      const timeoutId = setTimeout(() => {
        textareaRef.current?.focus();
      }, 0);

      return () => clearTimeout(timeoutId);
    }
  }, [autoFocus]);

  const handleContentChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    const newValue = event.target.value;
    if (onChange) {
      onChange(newValue);
    }
  };

  const handleFocus = (_event: React.FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(true);
  };

  const handleBlur = (_event: React.FocusEvent<HTMLTextAreaElement>) => {
    setIsFocused(false);
  };

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        if (primaryAction) {
          primaryAction();
        }
      }
    },
    [primaryAction],
  );

  const handleTextareaClick = useCallback(
    (event: React.MouseEvent<HTMLTextAreaElement>) => {
      event.stopPropagation();
      if (textareaRef.current) {
        textareaRef.current.focus();
      }
    },
    [],
  );

  const handleContainerClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      event.preventDefault();
      if (textareaRef.current) {
        textareaRef.current.focus();
      }
    },
    [],
  );

  const handleDropdownAreaClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      event.stopPropagation();
    },
    [],
  );

  const handleActionMenuClick = (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    event.stopPropagation();
    if (primaryAction) {
      primaryAction(event);
    }
  };

  return (
    <div
      className={`w-full rounded-lg border border-gray-100 bg-white p-2 shadow-sm`}
    >
      <div
        className={`relative flex min-h-[108px] w-full flex-col items-end justify-between rounded-lg bg-[var(--color-tertiary-background)] px-2 py-1 ${
          isFocused
            ? "ring-2 ring-[var(--color-primary-accent)] ring-offset-1"
            : "focus:ring-2 focus:ring-[var(--color-primary-accent)] focus:ring-offset-1"
        }`}
      >
        {/* Content Text Area */}
        <div
          className="mb-1 inline-flex w-full cursor-text items-start justify-start p-1"
          onClick={handleContainerClick}
        >
          <div className="flex w-full items-start justify-start px-1">
            <textarea
              ref={textareaRef}
              onChange={handleContentChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              onClick={handleTextareaClick}
              placeholder={placeholder}
              className={`body2 text-secondary-text min-h-[60.4px] flex-1 resize-none overflow-y-auto rounded-sm border-none bg-transparent pr-1 break-words transition-all duration-200 outline-none placeholder:text-[var(--color-tertiary-text)]`}
              aria-label={textareaAriaLabel}
              style={{
                lineHeight: "1.4",
                fontSize: "inherit",
              }}
            />
          </div>
        </div>

        {/* Bottom Row with Item Type Badge, Assignee, and Action Menu */}
        <div
          className="relative z-10 inline-flex w-full items-center justify-between pb-1"
          onClick={handleDropdownAreaClick}
        >
          {/* Item Type Badge and Assignee */}
          <div className="flex items-center justify-start gap-2">
            <div className="relative z-20">
              <Dropdown
                options={itemTypeOptions}
                value={selectedItemType}
                onChange={handleItemTypeChange}
                variant="jsx-content"
                padding="px-3 py-1.5"
                className="rounded-[64px] bg-white"
                height="h-8"
                width="w-8"
                menuWidth="content"
                hideMenu={itemTypeOptions.length <= 1}
              />
            </div>

            {/* Assignee Avatar */}
            {assigneeProps && (
              <div className="flex items-center justify-center rounded-[64px] bg-white p-0.5">
                <Avatar {...assigneeProps} size="xs" className="size-6" />
              </div>
            )}
          </div>

          {/* Action Menu */}
          <button
            className="relative size-6 overflow-hidden rounded-sm border border-transparent bg-[var(--color-secondary-background)] hover:cursor-pointer hover:border-[var(--color-secondary-accent)] focus:ring-2 focus:ring-[var(--color-primary-accent)] focus:ring-offset-1 focus:outline-none"
            onClick={handleActionMenuClick}
            aria-label={buttonAriaLabel}
            type="button"
          >
            <div className="absolute top-[4px] left-[2.67px] h-2 w-2.5 text-[var(--color-secondary-icon)]">
              <EnterIcon />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export { ItemCard };
