import React from "react";
import Avatar, { AvatarProps } from "../../atoms/Avatar/Avatar";

interface AvatarGroupProps {
  avatars: AvatarProps[];
  maxVisible?: number;
  showRemainingCount?: boolean;
  className?: string;
  onAvatarClick?: (avatar: AvatarProps) => void;
  ariaLabel?: string;
}

const AvatarGroup: React.FC<AvatarGroupProps> = ({
  avatars,
  maxVisible = 5,
  showRemainingCount = true,
  className = "",
  onAvatarClick,
  ariaLabel,
}) => {
  const visibleAvatars = avatars.slice(0, maxVisible);
  const remainingCount = avatars.length - maxVisible;
  const remainingAvatars = avatars.slice(maxVisible);

  return (
    <div
      className={`flex -space-x-3 ${className}`}
      role="group"
      aria-label={ariaLabel}
    >
      {visibleAvatars.map((avatar) => (
        <Avatar
          key={avatar.id}
          id={avatar.id}
          size={avatar.size || "sm"}
          src={avatar.src}
          firstName={avatar.firstName}
          lastName={avatar.lastName}
          alt={avatar.alt}
          title={[avatar.firstName, avatar.lastName].filter(Boolean).join(" ")}
          onClick={onAvatarClick ? () => onAvatarClick(avatar) : undefined}
          isBorder={avatar.isBorder}
          isPlaceholder={avatar.isPlaceholder}
          isClickable={!!onAvatarClick}
          onKeyDown={
            onAvatarClick
              ? (e: React.KeyboardEvent) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onAvatarClick(avatar);
                  }
                }
              : undefined
          }
        />
      ))}
      {showRemainingCount && remainingCount > 0 && (
        <Avatar
          size={avatars[0]?.size || "sm"}
          count={remainingCount}
          id={`count-${remainingCount}`}
          title={remainingAvatars
            .map((a) => [a.firstName, a.lastName].filter(Boolean).join(" "))
            .filter(Boolean)
            .join(", ")}
          isClickable={false}
        />
      )}
    </div>
  );
};

export default AvatarGroup;
export type { AvatarGroupProps };
