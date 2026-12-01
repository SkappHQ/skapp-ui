import * as React from "react";
import { AvatarIcon } from "../../../icons";

export type AvatarSize = "xs" | "sm" | "lg" | "xl" | "2xl";

const sizeClasses = {
  xs: "w-6 h-6 text-xs",
  sm: "w-9 h-9 text-sm",
  lg: "w-12 h-12 text-base",
  xl: "w-16 h-16 text-xl",
  "2xl": "w-32 h-32 h1b",
};

interface AvatarProps {
  id: string;
  size?: AvatarSize;
  src?: string;
  alt?: string;
  firstName?: string;
  lastName?: string;
  isBorder?: boolean;
  className?: string;
  count?: number;
  isClickable?: boolean;
  onClick?: (event: React.MouseEvent<HTMLDivElement>) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLDivElement>) => void;
  title?: string;
  isPlaceholder?: boolean;
  icon?: React.ReactNode;
  ariaHidden?: boolean;
}

const Avatar: React.FC<AvatarProps> = ({
  id,
  size = "lg",
  src,
  alt,
  firstName,
  lastName,
  isBorder = false,
  className = "",
  count,
  isClickable = false,
  onClick,
  onKeyDown,
  title,
  isPlaceholder = false,
  icon,
  ariaHidden = false,
}) => {
  const borderClasses = isBorder
    ? "ring-2 ring-primary-accent ring-offset-1"
    : "";

  const baseClasses = `inline-flex items-center justify-center rounded-full bg-secondary-accent font-medium text-secondary-text overflow-hidden cursor-pointer ${sizeClasses[size]}`;

  const focusClasses = isClickable
    ? "focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-1 cursor-pointer"
    : "";

  const fullName = [firstName, lastName].filter(Boolean).join(" ");
  const initials = [firstName?.charAt(0), lastName?.charAt(0)]
    .filter(Boolean)
    .join("")
    .toUpperCase();

  const getAriaLabel = () => {
    if (alt) return alt;
    if (count !== undefined && count > 0) return `+${count}`;
    if (fullName) return fullName;
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (isClickable) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onClick?.(event as never);
      }
    }
    onKeyDown?.(event);
  };

  const placeholderIcon = (
    <AvatarIcon size={size} color="var(--color-secondary-text)" />
  );

  const commonProps = {
    className: `${baseClasses} ${borderClasses} ${focusClasses} ${className}`,
    "aria-label": getAriaLabel(),
    ...(ariaHidden && { "aria-hidden": true }),
    ...(title ? { title } : {}),
    ...(isClickable
      ? {
          role: "button",
          tabIndex: 0,
          onClick,
          onKeyDown: handleKeyDown,
        }
      : { role: "img", tabIndex: -1 }),
  };

  if (icon) {
    return (
      <div id={id} {...commonProps}>
        {icon}
      </div>
    );
  }

  if (isPlaceholder) {
    return (
      <div id={id} {...commonProps} aria-label={fullName}>
        {placeholderIcon}
      </div>
    );
  }

  if (count !== undefined && count > 0) {
    return (
      <div id={id} {...commonProps}>
        <span className="font-semibold uppercase" aria-hidden="true">
          +{count}
        </span>
      </div>
    );
  }

  if (src) {
    return (
      <div id={id} {...commonProps}>
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (initials) {
    return (
      <div id={id} {...commonProps}>
        <span className="font-semibold uppercase" aria-hidden="true">
          {initials}
        </span>
      </div>
    );
  }

  return (
    <div id={id} {...commonProps}>
      {placeholderIcon}
    </div>
  );
};

export default Avatar;
export type { AvatarProps };
