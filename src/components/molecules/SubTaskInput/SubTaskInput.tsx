import React, { useState } from "react";
import { Card, IconButton } from "../../atoms";
import { InputField } from "../InputField";
import { SubmitIcon, CloseIcon } from "../../../icons";

interface SubTaskInputProps {
  icon?: React.ReactNode;
  prefixNode?: React.ReactNode;
  onSave?: (title: string) => void;
  onCancel?: () => void;
  onValueChange?: (value: string) => void;
  ariaLabels?: {
    group?: string;
    saveButton?: string;
    cancelButton?: string;
  };
  placeholder?: string;
  maxLength?: number;
  required?: boolean;
  errorMessage?: string;
  hasError?: boolean;
}

/**
 * @param icon - Icon displayed at the start of the input row
 * @param prefixNode - Custom node rendered before the input field
 * @param onSave - Called with the trimmed title on save button click or Enter
 * @param onCancel - Called on cancel button click or Escape
 * @param onValueChange - Called with the raw value on every input change
 * @param ariaLabels - Accessibility labels for the row group and action buttons
 * @param placeholder - Placeholder text for the input field
 * @param maxLength - Maximum number of characters accepted by the input field
 * @param required - Whether the input field is required
 * @param errorMessage - Error message displayed below the input field
 * @param hasError - Whether the input field or prefixNode is showing an error, so the row top-aligns instead of centering against a taller sibling
 */
const SubTaskInput: React.FC<SubTaskInputProps> = ({
  icon,
  prefixNode,
  onSave,
  onCancel,
  onValueChange,
  ariaLabels,
  placeholder,
  maxLength,
  required,
  errorMessage,
  hasError,
}) => {
  const [inputValue, setInputValue] = useState<string>("");

  const handleSave = () => {
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) {
      return;
    }
    onSave?.(trimmedValue);
  };

  const handleCancel = () => {
    setInputValue("");
    onCancel?.();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    onValueChange?.(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSave();
    } else if (e.key === "Escape") {
      e.preventDefault();
      handleCancel();
    }
  };

  return (
    <div role="group" tabIndex={0} aria-label={ariaLabels?.group}>
      <Card className="font-family-sans bg-white !px-2 !py-2">
        <div className="flex flex-col gap-1">
          <div
            className={`flex flex-row gap-2.5 ${
              hasError ? "items-start" : "items-center"
            }`}
          >
            {icon && (
              <div className="inline-flex items-center justify-center gap-2.5 py-2">
                <div
                  className="relative flex size-5 items-center justify-center overflow-hidden rounded-[3px]"
                  aria-hidden="true"
                >
                  {icon}
                </div>
              </div>
            )}
            {prefixNode && (
              <div className="flex items-center">{prefixNode}</div>
            )}
            <InputField
              className="flex-1"
              variant="sm"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              maxLength={maxLength}
              required={required}
              state={errorMessage ? "error" : "default"}
              errorMessage={errorMessage}
            />
            <div className="flex flex-row items-center gap-2.5">
              <IconButton
                icon={<SubmitIcon />}
                shape="rounded"
                onClick={handleSave}
                disabled={!inputValue.trim() || hasError}
                variant="outlined"
                aria-label={ariaLabels?.saveButton}
              />
              <IconButton
                icon={<CloseIcon />}
                shape="rounded"
                onClick={handleCancel}
                aria-label={ariaLabels?.cancelButton}
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SubTaskInput;
export type { SubTaskInputProps };
