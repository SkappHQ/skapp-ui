import React from "react";
import { Avatar, AvatarProps } from "../../atoms/Avatar";

interface StatusIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

/**
 * A chip component that displays an avatar alongside a text label with optional action functionality.
 * The chip can be interactive (clickable) and supports keyboard navigation. Optionally includes
 * an action button with a custom icon for additional interactions like removing or editing.
 *
 * @param avatarProps - Props to pass to the internal Avatar component (size is fixed to 'sm')
 * @param label - The text label displayed next to the avatar
 * @param userStatus - Optional status text appended after the label (e.g. '(Removed)', 'Deleted User')
 * @param backgroundColor - CSS class for background color (default: 'bg-white')
 * @param textColor - CSS class for text color (default: 'text-black')
 * @param className - Additional CSS classes for the outer container
 * @param showAvatar - Whether to display the avatar (default: true)
 * @param showActionButton - Whether to display an action button
 * @param onActionClick - Click handler for the action button
 * @param actionIcon - Custom React node to display as the action button icon
 * @param actionButtonAriaLabel - Accessibility label for the action button
 * @param statusIcon - Non-interactive icon shown after the label (e.g. an approval state); it is sized to fill a 16px slot
 * @param statusIconAriaLabel - Accessible text and tooltip for the status icon; pass it whenever the icon carries meaning, otherwise the icon is treated as decorative
 * @param tabIndex - Tab order of the chip container; pass -1 to remove it from the tab sequence (default: 0)
 */

export interface AvatarChipProps {
  avatarProps?: AvatarProps;
  label: string;
  userStatus?: string;
  backgroundColor?: string;
  textColor?: string;
  className?: string;
  showAvatar?: boolean;
  showActionButton?: boolean;
  onActionClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  actionIcon?: React.ReactNode;
  actionButtonAriaLabel?: string;
  statusIcon?: React.ReactNode;
  statusIconAriaLabel?: string;
  tabIndex?: number;
}

const AvatarChip: React.FC<AvatarChipProps> = ({
  avatarProps,
  label,
  userStatus,
  backgroundColor = "bg-white",
  textColor = "text-black",
  className = "",
  showAvatar = true,
  showActionButton = false,
  onActionClick,
  actionIcon,
  actionButtonAriaLabel,
  statusIcon,
  statusIconAriaLabel,
  tabIndex = 0,
}) => {
  const displayLabel = [label, userStatus].filter(Boolean).join(" ");
  const hasStatusIcon = Boolean(statusIcon);
  const sizedStatusIcon = React.isValidElement<StatusIconProps>(statusIcon)
    ? React.cloneElement(statusIcon, {
        className: `${statusIcon.props.className || ""} w-4 h-4`,
      })
    : statusIcon;
  const chipAriaLabel = [
    displayLabel,
    hasStatusIcon ? statusIconAriaLabel : undefined,
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <div
      className={`inline-flex w-full items-start justify-start ${className}`}
      tabIndex={tabIndex}
      aria-label={chipAriaLabel}
    >
      <div
        className={`py-0.5 ${backgroundColor} ${!showAvatar ? "px-4 py-2" : "pr-4 pl-0.5"} flex items-center justify-center gap-2 overflow-hidden rounded-[64px]`}
      >
        {showAvatar && (
          <Avatar
            {...avatarProps}
            id={
              avatarProps?.id ||
              `avatar-chip-${label.replace(/\s+/g, "-").toLowerCase()}`
            }
          />
        )}
        <div
          className={`min-w-0 flex-1 justify-start truncate ${textColor} body2 cursor-default`}
          title={displayLabel}
        >
          {label}
          {userStatus && ` ${userStatus}`}
        </div>
        {hasStatusIcon && (
          <span
            className={`flex h-4 w-4 shrink-0 items-center justify-center ${textColor}`}
            {...(statusIconAriaLabel
              ? {
                  role: "img",
                  "aria-label": statusIconAriaLabel,
                  title: statusIconAriaLabel,
                }
              : { "aria-hidden": true })}
          >
            {sizedStatusIcon}
          </span>
        )}
        {showActionButton && (
          <button
            type="button"
            className="relative h-4 w-4 cursor-pointer overflow-hidden hover:opacity-75"
            onClick={(e) => {
              e.stopPropagation();
              onActionClick?.(e);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                onActionClick?.(
                  e.nativeEvent as unknown as React.MouseEvent<HTMLButtonElement>,
                );
              }
            }}
            aria-label={actionButtonAriaLabel}
          >
            {actionIcon}
          </button>
        )}
      </div>
    </div>
  );
};

export default AvatarChip;
