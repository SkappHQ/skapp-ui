import React from "react";
import { Avatar, AvatarProps } from "../../atoms";

export interface UserChipProps {
  avatarProps: AvatarProps;
  primaryText: string;
  secondaryText?: string;
  className?: string;
  primaryTextClassName?: string;
  secondaryTextClassName?: string;
}
const UserChip: React.FC<UserChipProps> = ({
  avatarProps,
  primaryText,
  secondaryText,
  className = "",
  primaryTextClassName = "subtitle3 text-secondary-text",
  secondaryTextClassName = "body3 text-secondary-icon",
}) => {
  return (
    <div className={`mb-2 flex gap-3 ${className}`}>
      <Avatar
        id={`avatar-${avatarProps?.id}`}
        src={avatarProps?.src}
        alt={avatarProps?.alt}
        firstName={avatarProps?.firstName}
        lastName={avatarProps?.lastName}
        size={avatarProps?.size ?? "sm"}
        isPlaceholder={avatarProps?.isPlaceholder}
      />
      <div className="min-w-0 flex-1">
        <div className={`${primaryTextClassName} truncate`}>{primaryText}</div>
        {secondaryText && (
          <div className={`${secondaryTextClassName} truncate`}>
            {secondaryText}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserChip;
