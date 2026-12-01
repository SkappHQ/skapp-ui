import React from "react";
import FileIcon from "../../../icons/FileIcon";
import { Card } from "../../atoms";
import { KebabMenu, KebabMenuProps } from "../KebabMenu";

export interface DocumentCardProps {
  title: string;
  description?: string;
  maxWidth?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  iconPosition?: "top" | "center" | "bottom";
  backgroundColor?: string;
  icon?: React.ReactElement;
  role?: string;
  ariaLabel?: string;
  screenReaderSummary?:
    | string
    | ((title: string, description?: string) => string);
  isInList?: boolean;
  kebabMenuProps?: KebabMenuProps;
}
const DocumentCard: React.FC<DocumentCardProps> = ({
  title,
  description,
  backgroundColor,
  maxWidth = "max-w-2xl",
  titleClassName = "",
  descriptionClassName = "",
  iconPosition = "center",
  icon = <FileIcon />,
  role = "article",
  ariaLabel,
  screenReaderSummary,
  isInList = false,
  kebabMenuProps,
}) => {
  const getIconAlignmentClass = () => {
    switch (iconPosition) {
      case "top":
        return "items-start";
      case "bottom":
        return "items-end";
      case "center":
      default:
        return "items-center";
    }
  };

  const getScreenReaderText = () => {
    if (screenReaderSummary) {
      return typeof screenReaderSummary === "function"
        ? screenReaderSummary(title, description)
        : screenReaderSummary;
    }

    const baseText = `Document: ${title}`;
    const descriptionText = description ? `. Description: ${description}` : "";
    const menuText = kebabMenuProps
      ? ". Menu available for additional options"
      : "";

    return `${baseText}${descriptionText}${menuText}`;
  };

  const cardRole = isInList ? "listitem" : role;

  return (
    <Card
      className={`flex ${backgroundColor || "bg-white"} focus:ring-2 focus:ring-black focus:ring-offset-1 focus:outline-none`}
      tabIndex={0}
      role={cardRole}
      aria-label={ariaLabel || getScreenReaderText()}
    >
      <div className={`w-full ${maxWidth} rounded-lg`}>
        <div className={`flex gap-2 ${getIconAlignmentClass()}`}>
          <div className="flex-shrink-0" aria-hidden="true">
            {icon}
          </div>
          <div className="w-full min-w-0 flex-1">
            <h3
              className={`truncate text-sm font-normal text-black ${titleClassName}`}
              style={{ fontFamily: "var(--font-family-sans)" }}
            >
              {title}
            </h3>
            {description && (
              <p
                className={`mt-0.5 text-xs font-normal text-[var(--color-secondary-text)] ${descriptionClassName}`}
                style={{ fontFamily: "var(--font-family-sans)" }}
              >
                {description}
              </p>
            )}
          </div>

          <div className="flex-shrink-0">
            {kebabMenuProps && <KebabMenu {...kebabMenuProps} />}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default DocumentCard;
