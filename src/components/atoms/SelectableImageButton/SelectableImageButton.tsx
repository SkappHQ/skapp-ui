import * as React from "react";
import { CloseIcon, EditIcon } from "../../../icons";

interface ImageButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  image: {
    src: string | undefined;
    alt: string;
  };
  isSelected: boolean;
  onSelectionChange?: (isSelected: boolean) => void;
}

interface IconButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onClick" | "className"
  > {
  actionType: "edit" | "close" | "none";
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  className?: {
    button?: string;
    icon?: string;
  };
  ariaLabel?: string;
}

interface SelectableImageButtonProps {
  imageButton: ImageButtonProps;
  actionButton: IconButtonProps;
  wrapperClassname?: string;
}

const SelectableImageButton: React.FC<SelectableImageButtonProps> = ({
  wrapperClassname,
  imageButton,
  actionButton = {
    actionType: "none",
  },
}) => {
  const {
    actionType,
    className: actionButtonClassName,
    ariaLabel,
    ...selectableImageIconButtonRest
  } = actionButton;

  const {
    isSelected: isImageButtonSelected,
    image,
    onSelectionChange,
    className: imageButtonClassName,
    ...imageButtonRest
  } = imageButton;

  const buttonClasses = `h-18 w-18 overflow-hidden rounded-md ${
    isImageButtonSelected
      ? "outline outline-offset-2 outline-primary-accent"
      : "hover:outline hover:outline-offset-2 hover:outline-gray-200"
  }`;

  return (
    <div className={`relative h-18 ${wrapperClassname ?? ""}`}>
      <button
        className={`${buttonClasses} ${imageButtonClassName ?? ""}`}
        aria-pressed={isImageButtonSelected}
        onClick={() => onSelectionChange?.(!isImageButtonSelected)}
        {...imageButtonRest}
      >
        <img
          src={image.src}
          alt={image.alt}
          className="h-full w-full object-cover"
        />
      </button>
      {actionType !== "none" && (
        <button
          className={`absolute -top-[11px] -right-[11px] z-10 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-gray-100 shadow-md outline outline-white transition-colors hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-1 ${actionButtonClassName?.button}`}
          aria-label={ariaLabel}
          {...selectableImageIconButtonRest}
        >
          {actionType === "close" ? (
            <CloseIcon className={actionButtonClassName?.icon} />
          ) : (
            <EditIcon className={actionButtonClassName?.icon} />
          )}
        </button>
      )}
    </div>
  );
};

export default SelectableImageButton;
export type { SelectableImageButtonProps };
