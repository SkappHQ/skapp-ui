import React from "react";
import { Button, Card } from "../../atoms";

interface TemplateChangeCardProps {
  templateName: string;
  templateIcon: string;
  description: string;
  onChangeTemplate?: () => void;
  className?: string;
  buttonText: string;
  ariaLabel?: string;
  id?: string;
  templatePreview: string;
}

const TemplateChangeCard: React.FC<TemplateChangeCardProps> = ({
  templateName,
  templateIcon,
  description,
  onChangeTemplate,
  className = "",
  buttonText,
  ariaLabel,
  id,
  templatePreview,
}) => {
  const cardId = id;
  const descriptionId = `template-change-card-${cardId}-description`;
  const previewId = `template-change-card-${cardId}-preview`;

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onChangeTemplate?.();
    }
  };

  return (
    <Card
      id={cardId}
      className={`focus:outline-primary-accent inline-flex w-full max-w-[583px] flex-col items-start justify-start gap-3 overflow-hidden rounded-lg bg-white py-4 pr-0 pl-4 outline-1 outline-offset-[-1px] outline-gray-200 focus:outline-2 focus:outline-offset-2 ${className}`}
      role="region"
      aria-label={ariaLabel}
      aria-describedby={description ? descriptionId : undefined}
      tabIndex={onChangeTemplate ? 0 : -1}
      onKeyDown={onChangeTemplate ? handleKeyDown : undefined}
    >
      <div className="inline-flex w-full items-center justify-between pr-4">
        <div className="flex items-center justify-start gap-2">
          <img
            className="size-8"
            src={templateIcon}
            alt=""
            role="img"
            aria-hidden="true"
          />

          <h3 className="m-0 justify-start text-base font-medium text-black">
            {templateName}
          </h3>
        </div>
        {onChangeTemplate && buttonText && (
          <Button
            variant="tertiary"
            size="sm"
            onClick={onChangeTemplate}
            aria-label={`Change to ${templateName} template`}
          >
            {buttonText}
          </Button>
        )}
      </div>

      <p
        id={descriptionId}
        className="text-secondary-text mr-4 justify-start self-stretch text-xs font-normal"
      >
        {description}
      </p>

      <div className="inline-flex items-start justify-start gap-[5.05px]">
        <div className="relative inline-flex w-full flex-col items-start justify-start gap-2.5 overflow-hidden rounded-tl-md rounded-bl-md bg-neutral-50">
          <div className="relative inline-flex items-start justify-center gap-2">
            <img
              id={previewId}
              src={templatePreview}
              alt={templateName}
              className="h-full w-full object-cover"
              role="img"
            />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TemplateChangeCard;
export type { TemplateChangeCardProps };
