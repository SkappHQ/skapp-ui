import * as React from "react";
import { useMemo, useEffect } from "react";
import ToastSuccessIcon from "../../../icons/ToastSuccessIcon";
import ToastWarnIcon from "../../../icons/ToastWarnIcon";
import ToastErrorIcon from "../../../icons/ToastErrorIcon";
import CloseIcon from "../../../icons/CloseIcon";

export enum ToastType {
  SUCCESS = 'success',
  ERROR = 'error',
  WARN = 'warn',
  INFO = 'info',
}

interface ToastProps {
  isOpen: boolean;
  onClose?: () => void;
  title: string;
  description?: string;
  toastType: ToastType;
  autoHideDuration?: number;
  hasIcon?: boolean;
  className?: string;
  closeButtonAriaLabel?: string;
  actionLink?: {
    text: string;
    href?: string;
    onNewTab?: boolean;
    onClick?: () => void;
    ariaLabel?: string;
  }
}

const Toast: React.FC<ToastProps> = ({
  isOpen,
  onClose,
  title,
  description,
  toastType,
  autoHideDuration = 5000,
  hasIcon = true,
  className = "",
  closeButtonAriaLabel,
  actionLink,
}) => {
  const { bgColor, color } = useMemo(() => {
    switch (toastType) {
      case ToastType.WARN:
        return {
          bgColor: 'bg-amber-50',
          color: 'bg-[var(--color-semantic-amber-accent)]',
        };
      case ToastType.SUCCESS:
        return {
          bgColor: 'bg-lime-50',
          color: 'bg-[var(--color-semantic-green-accent)]',
        };
      case ToastType.ERROR:
        return {
          bgColor: 'bg-red-50',
          color: 'bg-[var(--color-semantic-red-accent)]',
        };
      case ToastType.INFO:
      default:
        return {
          bgColor: 'bg-white',
          color: 'bg-[var(--color-secondary-icon)]',
        };
    }
  }, [toastType]);

  const renderIcon = useMemo(() => {
    switch (toastType) {
      case ToastType.SUCCESS:
        return <ToastSuccessIcon />;
      case ToastType.WARN:
        return <ToastWarnIcon />;
      case ToastType.ERROR:
        return <ToastErrorIcon />;
      case ToastType.INFO:
      default:
        return null;
    }
  }, [toastType]);

  useEffect(() => {
    if (isOpen && autoHideDuration && autoHideDuration > 0) {
      const timer = setTimeout(() => {
        onClose?.();
      }, autoHideDuration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, autoHideDuration, onClose]);

  if (!isOpen) return <></>;

  return (
    <div
      className={`fixed top-5 right-5 z-1450 ${className}`}
    >
      <div
        className={`flex flex-row items-center ${bgColor} rounded-lg p-4 pr-1 w-[350px] min-h-[80px] shadow-lg`}
        role="alert"
        aria-live="assertive"
      >
        {/* Vertical Divider */}
        <div className={`${color} w-1 h-auto rounded-full mr-2 self-stretch`} />

        {/* Icon Section */}
        {hasIcon && renderIcon && <div className="mr-4 ml-2">{renderIcon}</div>}

        {/* Text Section */}
        <div className={`flex-1 ${!renderIcon ? 'ml-4' : ''}`}>
          <div className="subtitle2 text-black">{title}</div>
          {description && (
            <div className="body3 text-secondary-text">
              {description}
            </div>
          )}
          {actionLink && (
            <a 
              href={actionLink.href}
              aria-label={actionLink.ariaLabel}
              className="body3 text-ai-text hover:underline cursor-pointer"
              rel={actionLink.onNewTab ? "noopener noreferrer" : undefined}
              target={actionLink.onNewTab ? "_blank" : "_self"}
              onClick={actionLink.onClick}
            >
              {actionLink.text}
            </a>
          )}
        </div>

        {/* Close Button */}
        {hasIcon && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose?.();
            }}
            className="block self-center p-1 text-secondary-text hover:text-[var(--color-secondary-icon)] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300 rounded-full cursor-pointer"
            aria-label={closeButtonAriaLabel}
          >
            <CloseIcon />
          </button>
        )}
      </div>
    </div>
  );
};

export default Toast;
export type { ToastProps };
