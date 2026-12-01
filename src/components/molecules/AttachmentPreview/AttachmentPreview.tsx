import React, { useId } from "react";

export interface AttachmentPreviewProps {
  title?: string;
  imageSrc: string;
  imageAlt?: string;
  fileName: string;
  imageWidth?: string;
  imageHeight?: string;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
  disabled?: boolean;
}

const AttachmentPreview: React.FC<AttachmentPreviewProps> = ({
  title = "",
  imageSrc,
  imageAlt = "",
  fileName,
  imageWidth = "w-48",
  imageHeight = "h-32",
  className = "",
  onClick,
  ariaLabel,
  disabled = false,
}) => {
  const titleId = useId();

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick?.();
    }
  };

  const isInteractive = onClick && !disabled;
  const defaultAriaLabel =
    ariaLabel || `${title ? `${title} ` : ""}${fileName}`;

  return (
    <div
      className={`inline-flex flex-col items-start justify-start gap-2 ${className}`}
    >
      {title && (
        <div className="subtitle2 justify-start text-black" id={titleId}>
          {title}
        </div>
      )}
      <div
        className={`flex flex-col items-start justify-start ${
          isInteractive
            ? "cursor-pointer rounded-md focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
            : disabled
              ? "cursor-not-allowed opacity-50"
              : "cursor-default"
        }`}
        onClick={isInteractive ? onClick : undefined}
        onKeyDown={isInteractive ? handleKeyDown : undefined}
        tabIndex={isInteractive ? 0 : undefined}
        role={isInteractive ? "button" : undefined}
        aria-label={isInteractive ? defaultAriaLabel : undefined}
        aria-describedby={title ? titleId : undefined}
        aria-disabled={disabled}
      >
        <div className="inline-flex items-center justify-start gap-1 overflow-hidden rounded-tl-md rounded-tr-md border-t-[1.26px] border-r-[1.26px] border-l-[1.26px] border-gray-200 bg-neutral-50">
          <img
            className={`${imageHeight} ${imageWidth} object-cover`}
            src={imageSrc}
            alt={imageAlt || fileName}
            role="img"
          />
        </div>
        <div className="inline-flex items-center justify-start gap-[3.15px] self-stretch overflow-hidden rounded-br-[5.07px] rounded-bl-[5.07px] bg-neutral-50 px-3 py-2 outline-1 outline-offset-[-1px] outline-gray-200">
          <div className="inline-flex min-w-0 flex-1 flex-col items-start justify-center">
            <div
              className="body2 w-full justify-start truncate text-gray-700"
              title={fileName}
              aria-hidden="true"
            >
              {fileName}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttachmentPreview;
