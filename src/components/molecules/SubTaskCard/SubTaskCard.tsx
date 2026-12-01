import React from "react";
import { Card, AvatarProps } from "../../atoms";
import { AvatarGroup } from "../AvatarGroup";

interface SubTaskCardProps {
  id: string;
  title: string;
  icon?: React.ReactNode;
  status?: {
    color: string;
    label: string;
  };
  assignees?: AvatarProps[];
  maxVisibleAvatars?: number;
  ariaLabels?: {
    card?: string;
    statusIndicator?: string;
  };
  idClassName?: string;
  onClick?: (id: string) => void;
  /**
   * Optional React element to display at the end of the card, like a KebabMenu
   */
  actionElement?: React.ReactNode;
  /**
   * Control the horizontal padding of the card (px, rem, etc.)
   */
  horizontalPadding?: string;
  /**
   * Position in a list: 'first', 'middle', 'last', or 'single' (default)
   * Controls border radius when cards are stacked together
   */
  position?: "first" | "middle" | "last" | "single";
}

const SubTaskCard: React.FC<SubTaskCardProps> = ({
  id,
  title,
  icon,
  status,
  assignees,
  maxVisibleAvatars = 3,
  ariaLabels,
  onClick,
  actionElement,
  idClassName = "",
  horizontalPadding = "12px",
  position = "single", // Default to single card
}) => {
  const handleClick = () => {
    if (onClick) {
      onClick(id);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
    }
  };

  // Create a custom border class for connected cards
  const getCardClasses = () => {
    let cardClasses =
      "flex min-h-[56px] w-full flex-row items-center gap-2.5 bg-[#FFFFFF] py-2 font-[var(--app-font)]";

    if (position === "single") {
      // For single cards, use the default Card component
      return cardClasses;
    } else {
      // For connected cards, add custom border styling
      cardClasses += " border border-[#E4E4E7]";

      switch (position) {
        case "first":
          // Top card: rounded top corners, flat bottom, no bottom border
          return `${cardClasses} rounded-t-lg rounded-b-none border-b-0`;
        case "middle":
          // Middle card: flat top and bottom, no bottom border to prevent double borders
          return `${cardClasses} rounded-none border-b-0`;
        case "last":
          // Bottom card: flat top, rounded bottom corners
          return `${cardClasses} rounded-b-lg rounded-t-none`;
        default:
          return cardClasses;
      }
    }
  };

  const cardContent = (
    <>
      <div className="flex min-h-[24px] items-center gap-2.5">
        <div
          className="flex items-center justify-center overflow-hidden rounded-[3px]"
          aria-hidden="true"
        >
          {icon}
        </div>
        <div
          className={`text-secondary-text body2 w-[100px] truncate leading-none ${idClassName}`}
        >
          {id}
        </div>
      </div>
      <div
        className="body2 hidden min-w-0 flex-1 truncate @sm:block"
        title={title}
      >
        {title}
      </div>
      <div className="flex w-[100px] justify-start">
        {status && (
          <div className="body2 flex min-w-0 items-center gap-3">
            <div
              className="h-2 w-2 flex-shrink-0 rounded-full"
              style={{ backgroundColor: status.color }}
              title={status.label}
              aria-label={ariaLabels?.statusIndicator}
            />
            <span className="min-w-0 truncate">{status.label}</span>
          </div>
        )}
      </div>
      <div className="flex w-[60px] justify-end">
        {assignees && assignees.length > 0 && (
          <div className="flex items-center">
            <AvatarGroup
              avatars={assignees}
              maxVisible={maxVisibleAvatars}
              showRemainingCount={true}
              className="[&>*]:!h-6 [&>*]:!w-6 [&>*]:text-xs"
            />
          </div>
        )}
      </div>
      {actionElement && (
        <div
          className="ml-2 flex items-center"
          onClick={(e) => e.stopPropagation()}
        >
          {actionElement}
        </div>
      )}
    </>
  );

  return (
    <div
      tabIndex={0}
      aria-label={ariaLabels?.card}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={`@container ${onClick ? "cursor-pointer" : ""}`}
      role={onClick ? "button" : undefined}
    >
      {position === "single" ? (
        // Use original Card component for single cards
        <Card
          className={`font-family-sans flex min-h-[56px] w-full flex-row items-center gap-2.5 bg-white !py-2`}
          style={{
            paddingLeft: horizontalPadding,
            paddingRight: horizontalPadding,
          }}
        >
          {cardContent}
        </Card>
      ) : (
        // Use custom div with border styling for connected cards
        <div
          className={getCardClasses()}
          style={{
            paddingLeft: horizontalPadding,
            paddingRight: horizontalPadding,
            // No negative margin to allow proper borders to show
          }}
        >
          {cardContent}
        </div>
      )}
    </div>
  );
};

export default SubTaskCard;
export type { SubTaskCardProps };
