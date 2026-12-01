import * as React from "react";
import { useCallback, useRef } from "react";
import { Avatar } from "../../atoms/Avatar";
import DropdownArrowIcon from "../../../icons/DropdownArrowIcon";

interface SwimLaneSortCardProps {
  user: {
    id: string;
    name: string;
    avatar?: string;
    alt?: string;
  };
  count: number;
  className?: string;
  onClick?: (user: SwimLaneSortCardProps["user"]) => void;
  ariaLabel?: string;
  isEpic?: boolean;
  epicColor?: string;
}

const SwimLaneSortCard: React.FC<SwimLaneSortCardProps> = ({
  user,
  count,
  className = "",
  onClick,
  ariaLabel,
  isEpic = false,
  epicColor,
}) => {
  const [isArrowRotated, setIsArrowRotated] = React.useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleCardClick = () => {
    setIsArrowRotated(!isArrowRotated);
    if (onClick) {
      onClick(user);
    }
  };

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleCardClick();
      }
    },
    [onClick, user],
  );

  const handleContainerFocus = useCallback((event: React.FocusEvent) => {
    if (event.target === containerRef.current) {
      event.currentTarget.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest",
      });
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={`inline-flex cursor-pointer items-center justify-start gap-2 self-stretch rounded-sm py-2 pr-3 transition-all duration-200 hover:bg-[var(--color-secondary-background)] focus:shadow-lg focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none ${className}`}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      onFocus={handleContainerFocus}
      role="button"
      aria-label={ariaLabel}
      tabIndex={0}
    >
      <div className="relative flex size-6 items-center justify-center overflow-hidden rounded transition-all duration-200">
        <div
          className={`transform transition-transform duration-200 ${isArrowRotated ? "rotate-0" : "rotate-180"}`}
        >
          <DropdownArrowIcon />
        </div>
      </div>

      <div className="flex items-center justify-start gap-2.5">
        <div className="flex items-start justify-start gap-1">
          <div className="flex items-center justify-center gap-2 overflow-hidden rounded-[64px] pl-0.5">
            <div className="relative flex items-center justify-center">
              {isEpic && epicColor ? (
                <span
                  className="inline-block h-3 w-3 rounded-full"
                  style={{ background: epicColor }}
                />
              ) : (
                <Avatar
                  id={user.id}
                  src={user.avatar}
                  alt={user.alt || user.name}
                  size="sm"
                  className="size-9 rounded-[66px] border border-white"
                />
              )}
            </div>
            <div className="body2 justify-start leading-none text-black">
              {user.name}
            </div>
          </div>
        </div>

        <div
          className="flex items-center justify-center gap-2 overflow-hidden rounded-[64px] bg-[var(--color-tertiary-background)] px-3 py-2"
          role="status"
        >
          <div className="body3 text-secondary-text justify-start leading-none font-medium">
            {count}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwimLaneSortCard;
export type { SwimLaneSortCardProps };
