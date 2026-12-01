import React, { useState } from "react";
import { Dropdown } from "../Dropdown";
import { InputField } from "../InputField";
import { IconButton, IconButtonProps } from "../../atoms";
import { TransparentEnterIcon } from "../../../icons";

export interface ItemAddFormTypeOption {
  id: string;
  label: string | React.ReactNode;
  value: string;
  icon?: React.ReactNode;
}

export interface ItemAddFormProps {
  itemTypeOptions?: ItemAddFormTypeOption[];
  defaultSelectedItemType?: string;
  onSave?: (value: string, itemType?: string) => void;
  onCancel?: () => void;
  inputFieldPlaceholder?: string;
  maxLength?: number;
  required?: boolean;
  actionButton?: IconButtonProps;
  className?: string;
  ariaLabel?: string;
}

const ItemAddForm: React.FC<ItemAddFormProps> = ({
  itemTypeOptions = [],
  defaultSelectedItemType,
  onSave,
  onCancel,
  inputFieldPlaceholder,
  maxLength,
  required,
  actionButton,
  className,
  ariaLabel,
}) => {
  const [inputValue, setInputValue] = useState<string>("");
  const [selectedItemType, setSelectedItemType] = useState<string>(
    defaultSelectedItemType || itemTypeOptions[0]?.value || "",
  );

  const handleSave = () => {
    console.log("Saving item...");
    const trimmedValue = inputValue.trim();
    if (!trimmedValue) {
      return;
    }
    onSave?.(trimmedValue, selectedItemType);
    setInputValue("");
    setSelectedItemType(
      defaultSelectedItemType || itemTypeOptions[0]?.value || "",
    );
  };

  const handleCancel = () => {
    setInputValue("");
    setSelectedItemType(
      defaultSelectedItemType || itemTypeOptions[0]?.value || "",
    );
    onCancel?.();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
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
    <div
      className={`border-secondary-accent flex h-[60px] items-center gap-1.5 border px-1.5 ${className}`}
    >
      <div>
        <Dropdown
          options={itemTypeOptions}
          value={selectedItemType}
          onChange={(value) => setSelectedItemType(value)}
          variant="jsx-content"
          padding="px-3 py-1.5"
          className="rounded-[8px] bg-gray-100"
          height="h-12"
          width="80px"
          menuWidth="content"
          ariaLabel={ariaLabel}
        />
      </div>
      <div className="relative flex-1">
        <InputField
          className="w-full"
          variant="sm"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={inputFieldPlaceholder}
          maxLength={maxLength}
          required={required}
          styleOverrides={{
            input: "h-[46px] pr-15",
          }}
        />
        <div className="absolute top-1/2 right-2 -translate-y-1/2">
          <IconButton
            icon={<TransparentEnterIcon />}
            onClick={handleSave}
            {...actionButton}
          />
        </div>
      </div>
    </div>
  );
};

export default ItemAddForm;