import React, { useId, useState } from "react";
import { Checkbox, CheckboxProps, IconButton } from "../../atoms";
import { SubmitIcon, CloseIcon, EditIcon } from "../../../icons";
import { InputField } from "../InputField";

export interface BacklogItemProps {
  checkbox: CheckboxProps;
  itemReference: string;
  onEditSave?: (title: string, taskDescription: string) => void;
  onEditCancel?: () => void;
  titleDescription: string;
  priority: React.ReactNode;
  label?: React.ReactNode;
  status?: React.ReactNode;
  estimation?: React.ReactNode;
  descriptionMaxLength: number;
  avatars?: React.ReactNode;
  taskIcon: React.ReactNode;
  className?: string;
  ariaLabel?: {
    checkButton: string;
    cancelButton: string;
    component?: string;
    checkbox?: string;
    editIcon?: string;
    textBox?: string;
  };
  onRowClick?: (id: string) => void;
}

const BacklogItem: React.FC<BacklogItemProps> = ({
  checkbox,
  itemReference,
  onEditSave,
  onEditCancel,
  titleDescription,
  priority,
  label,
  status,
  estimation,
  avatars,
  taskIcon,
  className,
  ariaLabel,
  descriptionMaxLength,
  onRowClick,
}) => {
  const [descriptionEditedValue, setDescriptionEditedValue] =
    useState<string>(titleDescription);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Generate stable ID at component level
  const editButtonId = useId();

  const handleSave = (e?: React.MouseEvent | React.KeyboardEvent) => {
    e?.stopPropagation();
    const trimmedValue = descriptionEditedValue.trim();
    if (!trimmedValue) {
      return;
    }
    setDescriptionEditedValue(trimmedValue);
    setIsEditing(false);
    onEditSave?.(itemReference, trimmedValue);
  };

  const handleCancel = (e?: React.MouseEvent | React.KeyboardEvent) => {
    e?.stopPropagation();
    setIsEditing(false);
    onEditCancel?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  const handleEditIconClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsEditing(true);
  };

  const handleEditIconKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      setIsEditing(true);
    }
  };

  const handleSaveKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleSave(e);
    }
  };

  const handleCancelKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleCancel();
    }
  };

  const handleContainerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!isEditing) {
        onRowClick?.(itemReference);
      }
    } else if (e.key === "F2" || (e.key === "Enter" && e.shiftKey)) {
      e.preventDefault();
      setIsEditing(true);
    } else if (e.key === "Escape" && isEditing) {
      handleCancel();
    }
  };

  // Show checkbox if hovered or checked
  const showCheckbox = isHovered || checkbox?.checked;

  return (
    <div
      className={`flex min-h-[60px] w-fit items-center border border-gray-200 px-4 font-[var(--app-font)] transition-colors sm:overflow-x-auto md:w-full md:min-w-[400px] md:overflow-x-hidden ${checkbox?.checked ? "bg-primary-background" : "hover:bg-secondary-background hover:border-gray-300"} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={handleContainerKeyDown}
      tabIndex={0}
    >
      <div className="sr-only">
        <span>{ariaLabel?.component}</span>
      </div>
      {/* Left Section - Task Content */}
      <div className="flex flex-1 items-center gap-1 md:min-w-[400px] md:gap-3">
        {/* Checkbox */}
        <div
          className={`flex w-[22px] flex-shrink-0 items-center transition-all duration-200 hover:scale-110 ${
            isHovered || checkbox?.checked ? "opacity-100" : "opacity-0"
          }`}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <Checkbox
            checked={checkbox?.checked}
            onChange={checkbox?.onChange}
            onFocus={() => setIsHovered(true)}
            aria-label={ariaLabel?.checkbox}
          />
        </div>
        {/* Task Icon & Title */}
        <div
          className="flex max-w-[250px] flex-1 cursor-pointer md:max-w-[1800px] md:min-w-[200px]"
          onClick={() => onRowClick?.(itemReference)}
          aria-hidden={true}
        >
          <div className="flex flex-shrink-0 items-center gap-1 md:gap-2.5">
            <div
              className={`flex h-5 w-5 items-center justify-center rounded-full p-[3.33px]`}
            >
              {taskIcon}
            </div>
            <div className="flex items-center justify-center">
              <span className="w-[45px] truncate text-sm font-normal md:w-[83px]">
                {itemReference}
              </span>
            </div>
          </div>
          {/* Description/Input */}
          <div className="flex w-fit flex-1 items-center pr-3 md:max-w-[800px] md:min-w-[120px]">
            {!isEditing ? (
              <div className="min-w-[80px] flex-1 text-sm">
                <div
                  className="flex w-full cursor-pointer flex-row items-center gap-1"
                  title={titleDescription}
                  role="button"
                  tabIndex={-1}
                >
                  {/* Fixed position EditIcon */}
                  <span
                    className={
                      "max-w-[130px] truncate sm:max-w-[180px] md:max-w-fit"
                    }
                  >
                    {titleDescription}
                  </span>
                  <div
                    className={`flex-shrink-0 cursor-pointer ${isHovered ? "visible" : "invisible"}`}
                  >
                    <button
                      type="button"
                      className="m-0 flex h-11 w-11 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border-none bg-transparent p-0 hover:bg-gray-300"
                      tabIndex={0}
                      onClick={handleEditIconClick}
                      id={editButtonId}
                      onKeyDown={handleEditIconKeyDown}
                    >
                      <EditIcon
                        className="flex-shrink-0 cursor-pointer"
                        aria-label={ariaLabel?.editIcon}
                      />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="flex w-full max-w-[100px] items-center gap-2 md:max-w-full md:min-w-[200px]"
                onClick={(e) => e.stopPropagation()}
              >
                <InputField
                  className="min-w-[70px] flex-1"
                  variant="md"
                  value={descriptionEditedValue}
                  onChange={(e) =>
                    setDescriptionEditedValue(
                      (e.target as HTMLInputElement).value,
                    )
                  }
                  aria-label={ariaLabel?.textBox}
                  onKeyDown={handleKeyDown}
                  maxLength={descriptionMaxLength}
                  required
                />
                <div className="flex flex-shrink-0 gap-2">
                  <IconButton
                    icon={<SubmitIcon />}
                    isRounded
                    onClick={handleSave}
                    disabled={!descriptionEditedValue.trim()}
                    variant="outlined"
                    onKeyDown={handleSaveKeyDown}
                    aria-label={ariaLabel?.checkButton}
                    tabIndex={0}
                  />
                  <IconButton
                    icon={<CloseIcon />}
                    isRounded
                    onClick={handleCancel}
                    onKeyDown={handleCancelKeyDown}
                    aria-label={ariaLabel?.cancelButton}
                    tabIndex={0}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Right Section*/}
      <div
        className="hidden w-[550px] min-w-[250px] cursor-pointer items-center overflow-hidden sm:grid sm:grid-cols-5 sm:gap-2 md:gap-4 lg:gap-6"
        style={{
          gridTemplateColumns: "2fr 1.5fr  0.95fr 0.5fr 1fr",
        }}
        onClick={() => onRowClick?.(itemReference)}
        aria-hidden={true}
      >
        {/* Epic Label */}
        <div className="flex min-w-0 cursor-pointer items-center justify-end overflow-hidden">
          {label ? (
            <div
              className="max-w-full min-w-0 truncate"
              title={typeof label === "string" ? label : undefined}
            >
              {label}
            </div>
          ) : (
            <div className="h-6 w-full" />
          )}
        </div>

        {/* Status */}
        <div className="flex min-w-0 cursor-pointer items-center justify-end overflow-hidden">
          {status ? (
            <div
              className="max-w-[120px] truncate lg:max-w-full"
              title={typeof status === "string" ? status : undefined}
            >
              {status}
            </div>
          ) : (
            <div className="h-6 w-full" />
          )}
        </div>

        {/* Estimation */}
        <div className="flex min-w-0 cursor-pointer items-center justify-end overflow-hidden">
          {estimation ? (
            <div
              className="max-w-full min-w-0 truncate"
              title={typeof estimation === "string" ? estimation : undefined}
            >
              {estimation}
            </div>
          ) : (
            <div className="h-6 w-full" />
          )}
        </div>

        {/* Priority */}
        <div className="flex min-w-0 flex-shrink-0 items-center justify-center overflow-hidden">
          <div className="max-w-full min-w-0">{priority}</div>
        </div>

        {/* Avatars */}
        <div className="flex h-[40px] min-w-0 flex-shrink-0 cursor-pointer items-center justify-end overflow-hidden py-6">
          {avatars ? (
            <div className="max-w-full min-w-0">{avatars}</div>
          ) : (
            <div className="h-8 w-full" />
          )}
        </div>
      </div>
    </div>
  );
};

export default BacklogItem;
