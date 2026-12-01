import * as React from "react";
import { ArrowLeftIcon, CloseIcon } from "../../../icons";
import BasicModal from "../../atoms/BasicModal/BasicModal";
import Button, { ButtonProps } from "../../atoms/Button/Button";
import { IconButton, IconButtonProps } from "../../atoms/IconButton";

type ExtendedIconButtonProps = Omit<
  IconButtonProps,
  "icon" | "id" | "onKeyDown" | "onClick"
> & {
  isVisible: boolean;
  onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
};

interface ModalProps {
  isOpen: boolean;
  showBackDrop?: boolean;
  id: string;
  title: string;
  hasDescription?: boolean;
  iconButtons?: {
    backButton?: ExtendedIconButtonProps;
    closeButton?: ExtendedIconButtonProps;
  };
  children: React.ReactNode;
  buttons?: {
    primary?: ButtonProps;
    secondary?: ButtonProps;
  };
  onClose: () => void;
  className?: {
    wrapper?: string;
    header?: {
      container?: string;
      backButton?: string;
      title?: {
        container?: string;
        text?: string;
      };
      closeButton?: string;
    };
    hr?: string;
    body?: {
      container?: string;
    };
    footer?: {
      container?: string;
    };
  };
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  showBackDrop = true,
  title,
  hasDescription = false,
  iconButtons,
  children,
  buttons,
  className,
  onClose,
  id,
}) => {
  const defaultClassName = {
    wrapper: "flex w-133 flex-col gap-4 p-6",
    header: {
      container: "w-full h-full flex flex-row gap-3 items-center",
      backButton: "w-9",
      title: {
        container: "w-full flex-1",
        text: "h1",
      },
      closeButton: "w-9",
    },
    hr: "w-full border-gray-300",
    body: {
      container: "",
    },
    footer: {
      container: "w-full flex flex-col gap-4",
    },
  };

  return (
    <BasicModal
      isOpen={isOpen}
      showBackDrop={showBackDrop}
      hasDescription={hasDescription}
      id={id}
      className={`${defaultClassName.wrapper} ${className?.wrapper}`}
      onClose={onClose}
    >
      <div
        className={`${defaultClassName.header.container} ${className?.header?.container}`}
      >
        {iconButtons?.backButton?.isVisible && (
          <IconButton
            isRounded={true}
            id={`${id}-back-button`}
            icon={<ArrowLeftIcon />}
            {...iconButtons?.backButton}
          />
        )}
        <div
          className={`${defaultClassName.header.title.container} ${className?.header?.title?.container}`}
        >
          <p
            id={`${id}-title`}
            className={`${defaultClassName.header.title.text} ${className?.header?.title?.text}`}
          >
            {title}
          </p>
        </div>
        {iconButtons?.closeButton?.isVisible && (
          <IconButton
            isRounded={true}
            id={`${id}-close-button`}
            icon={<CloseIcon />}
            {...iconButtons?.closeButton}
          />
        )}
      </div>
      <hr className={`${defaultClassName.hr} ${className?.hr}`} />
      <div
        id={`${id}-content`}
        className={`${defaultClassName?.body?.container} ${className?.body?.container}`}
      >
        {children}
      </div>
      <div
        className={`${defaultClassName?.footer?.container} ${className?.footer?.container}`}
      >
        {buttons?.primary && (
          <Button
            className={buttons?.primary?.className}
            variant={buttons?.primary?.variant ?? "primary"}
            size="lg"
            showIcon={buttons?.primary?.showIcon ?? true}
            iconPosition={buttons?.primary?.iconPosition ?? "end"}
            {...buttons?.primary}
          >
            {buttons?.primary?.children}
          </Button>
        )}
        {buttons?.secondary && (
          <Button
            className={buttons?.secondary?.className}
            variant={buttons?.secondary?.variant ?? "tertiary"}
            size="lg"
            showIcon={buttons?.secondary?.showIcon ?? true}
            iconPosition={buttons?.secondary?.iconPosition ?? "end"}
            {...buttons?.secondary}
          >
            {buttons?.secondary?.children}
          </Button>
        )}
      </div>
    </BasicModal>
  );
};

export default Modal;
export type { ModalProps };
