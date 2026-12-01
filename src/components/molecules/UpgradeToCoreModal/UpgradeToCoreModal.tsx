import React from "react";
import BasicModal, { ZIndex } from "../../atoms/BasicModal/BasicModal";
import {
  ButtonV2,
  ButtonV2Props,
  IconButton,
  IconButtonProps,
} from "../../atoms";
import { CloseIcon } from "../../../icons";

type CloseIconButtonProps = Omit<IconButtonProps, "icon" | "id" | "isRounded">;

interface UpgradeToCoreModalProps {
  isOpen: boolean;
  showBackDrop?: boolean;
  hasDescription?: boolean;
  id: string;
  title: string;
  closeIconButton: CloseIconButtonProps;
  description: {
    children: React.ReactNode;
  };
  button?: ButtonV2Props;
  image: {
    src: string;
    alt: string;
  };
  onClose: () => void;
  zIndex?: ZIndex;
  className?: {
    wrapper?: string;
    content?: {
      wrapper?: string;
      header?: {
        container?: string;
        title?: {
          container?: string;
          text?: string;
        };
      };
      description?: {
        container?: string;
        text?: string;
      };
    };
    image?: {
      container?: string;
      image?: string;
    };
  };
}

const UpgradeToCoreModal: React.FC<UpgradeToCoreModalProps> = ({
  isOpen,
  showBackDrop,
  hasDescription = true,
  closeIconButton,
  id,
  title,
  description,
  button,
  image,
  className,
  onClose,
  zIndex = {
    backdrop: 1350,
    modal: 1400,
  },
}) => {
  return (
    <BasicModal
      isOpen={isOpen}
      showBackDrop={showBackDrop}
      id={id}
      hasDescription={hasDescription}
      onClose={onClose}
      className={`flex h-full w-[670px] flex-row overflow-x-hidden ${className?.wrapper}`}
      zIndex={zIndex}
    >
      <div
        className={`h-full w-full max-w-[280px] overflow-hidden ${className?.image?.container}`}
      >
        <img
          src={image?.src}
          alt={image?.alt}
          className={`h-full w-full object-cover ${className?.image?.image}`}
        />
      </div>
      <div
        className={`flex h-auto w-[390px] flex-col gap-4 p-6 ${className?.content?.wrapper}`}
      >
        {/* Title */}
        <div
          className={`flex h-max w-full justify-between gap-4 ${className?.content?.header?.container}`}
        >
          <div
            className={`flex w-auto ${className?.content?.header?.title?.container}`}
          >
            <p
              id={`${id}-title`}
              aria-hidden="true"
              className={`h1 ${className?.content?.header?.title?.text}`}
            >
              {title}
            </p>
          </div>
          <div className="w-9">
            <IconButton
              isRounded={true}
              id={`${id}-close-button`}
              icon={<CloseIcon />}
              variant="no-background"
              {...closeIconButton}
            />
          </div>
        </div>

        {/* Description */}
        <div
          id={`${id}-content`}
          className={`body2 flex h-full w-full flex-col ${className?.content?.description?.container}`}
        >
          {description.children}
        </div>

        {/* Action Button */}
       {button && (
          <ButtonV2 variant="primary" className="w-fit" {...button} />
        )}
      </div>
    </BasicModal>
  );
};

export default UpgradeToCoreModal;
export type { UpgradeToCoreModalProps };
