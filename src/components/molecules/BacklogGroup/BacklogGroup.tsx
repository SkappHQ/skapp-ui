import React, { useState } from "react";
import {
  Button,
  ButtonProps,
  Checkbox,
  CheckboxProps,
  EmptyDataView,
  EmptyDataViewProps,
} from "../../atoms";
import { ChevronDownIcon } from "../../../icons";
import { KebabMenu, KebabMenuProps } from "../KebabMenu";
import { BacklogItem, BacklogItemProps } from "../BacklogItem";
import { ItemAddForm, ItemAddFormProps } from "../ItemAddForm";

export interface BacklogGroupProps {
  checkbox: CheckboxProps;
  name: string;
  dateRange?: ButtonProps;
  dateRangeButtonText?: string;
  rightButton: ButtonProps;
  rightButtonText: string;
  kebabMenu: KebabMenuProps;
  emptyState: EmptyDataViewProps;
  addItemButton: ButtonProps;
  addItemButtonText: string;
  onSave?: (value: string, itemType?: string) => void;
  itemAddForm: ItemAddFormProps;
  items?: BacklogItemProps[];
}

const BacklogGroup: React.FC<BacklogGroupProps> = ({
  checkbox,
  name,
  dateRange,
  dateRangeButtonText,
  rightButton,
  rightButtonText,
  kebabMenu,
  emptyState,
  addItemButton,
  addItemButtonText,
  onSave,
  itemAddForm,
  items = [],
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [showInputForm, setShowInputForm] = useState<boolean>(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const handleSave = (value: string, itemType?: string) => {
    onSave?.(value, itemType);
    setShowInputForm(false);
  };

  const handleCancel = () => {
    setShowInputForm(false);
  };

  const handleAddItemClick = () => {
    setShowInputForm(true);
  };

  return (
    <div
      className={`font-family-sans w-full min-w-0 rounded-lg border border-gray-200 px-4 pt-5 ${isExpanded ? "pb-3" : "pb-5"}`}
      tabIndex={0}
      role="group"
      aria-label={name}
    >
      <div className="flex items-center justify-between transition-colors">
        <div className="flex items-center gap-3">
          <div className="flex items-center">
            <Checkbox
              label={checkbox.label}
              onChange={checkbox.onChange}
              checked={checkbox.checked}
            />
          </div>
          <div className="flex items-center">
            <button
              onClick={toggleExpanded}
              className="cursor-pointer p-1"
              aria-expanded={isExpanded}
            >
              <ChevronDownIcon
                className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
              />
            </button>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-medium">{name}</span>
            {dateRange ? (
              <Button {...dateRange}>
                <div className="text-secondary-text">{dateRangeButtonText}</div>
              </Button>
            ) : null}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button {...rightButton}>{rightButtonText}</Button>
          <KebabMenu {...kebabMenu} />
        </div>
      </div>

      <div className={isExpanded ? "" : "hidden"}>
        <div className="pt-4">
          {items.length === 0 ? (
            <div tabIndex={0}>
              <EmptyDataView
                {...emptyState}
                className={{
                  wrapper: `!h-auto border border-gray-200 px-4 py-5 text-center ${showInputForm ? "rounded-t-[8px] border-b-0" : "rounded-[8px]"}`,
                }}
              />
            </div>
          ) : (
            <>
              {items.map((item, index) => (
                <BacklogItem
                  key={item.itemReference}
                  {...item}
                  className={`${index === 0 ? "rounded-t-[8px]" : ""} ${index === items.length - 1 && !showInputForm ? "rounded-b-[8px]" : ""} ${index > 0 ? "border-t-0" : ""} ${index === items.length - 1 && showInputForm ? "border-b-0" : ""}`}
                />
              ))}
            </>
          )}
          <div className="h-[60px]">
            {!showInputForm ? (
              <div className="flex h-[60px] items-end pb-0.5">
                <Button {...addItemButton} onClick={handleAddItemClick}>
                  {addItemButtonText}
                </Button>
              </div>
            ) : (
              <ItemAddForm
                onSave={handleSave}
                onCancel={handleCancel}
                className={`rounded-b-[8px]`}
                {...itemAddForm}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BacklogGroup;
