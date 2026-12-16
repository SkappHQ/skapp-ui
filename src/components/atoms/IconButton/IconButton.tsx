import * as React from "react";
import { ReactElement } from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

type IconButtonSize = "md" | "lg";

interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactElement<IconProps>;
  /** @deprecated Use `shape="rounded"` instead. */
  isRounded?: boolean;
  shape?: "default" | "rounded" | "square";
  size?: IconButtonSize;
  hasDropShadow?: boolean;
  variant?:
    | "default"
    | "outlined"
    | "tertiary"
    | "transparent"
    | "no-background"
    | "drag-handle";
  badge?: {
    count: number;
    show?: boolean;
  };
}

/**
 * An icon button component with hover state and optional badge
 *
 * @param icon - React element to display as an icon (required)
 * @param badge - Optional badge configuration with count and visibility
 * @param size - Size of the rounded shape: md (36px, default) or lg (48px)
 * @param hasDropShadow - Shows a white button with a drop shadow instead of the variant background
 * @param rest - All other native HTML button attributes
 * @returns TSX.Element - Rendered icon button component
 */
const IconButton: React.FC<IconButtonProps> = ({
  icon,
  isRounded = false,
  shape = "default",
  size = "md",
  hasDropShadow = false,
  variant = "default",
  badge,
  ...rest
}) => {
  // Use outlined variant when badge has count, otherwise use the specified variant
  const effectiveVariant =
    badge && badge.show !== false && badge.count > 0 ? "outlined" : variant;

  const roundedSizeStyles: Record<IconButtonSize, string> = {
    md: "h-9 w-9",
    lg: "h-12 w-12",
  };

  let borderRadiusStyles: string;
  if (isRounded || shape === "rounded") {
    borderRadiusStyles = `rounded-full ${roundedSizeStyles[size]} `;
  } else if (shape === "square") {
    borderRadiusStyles = "rounded-lg h-10 w-14 ";
  } else {
    borderRadiusStyles = "rounded-[64px] h-9 px-4 py-2.5 ";
  }

  const baseStyles = `inline-flex justify-center items-center gap-2 overflow-hidden transition-all duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 ${borderRadiusStyles}`;

  const getVariantStyles = () => {
    switch (effectiveVariant) {
      case "outlined":
        return {
          enabled:
            "bg-primary-background border border-primary-accent cursor-pointer box-border transition-all duration-200 ease-in-out hover:shadow-[inset_0_0_0_1px_var(--color-primary-accent)] hover:border-primary-accent",
          disabled:
            "bg-tertiary-background border border-gray-300 text-gray-400 cursor-not-allowed",
        };
      case "transparent":
        return {
          enabled:
            "bg-transparent hover:bg-tertiary-background border border-secondary-accent cursor-pointer box-border transition-all duration-200 ease-in-out hover:shadow-[inset_0_0_0_1px_var(--color-secondary-accent)] hover:border-secondary-accent",
          disabled:
            "bg-tertiary-background border border-secondary-accent text-disabled-text cursor-not-allowed",
        };
      case "tertiary":
        return {
          enabled:
            "bg-tertiary-background border border-secondary-accent cursor-pointer box-border transition-all duration-200 ease-in-out hover:shadow-[inset_0_0_0_1px_var(--color-secondary-accent)] hover:border-secondary-accent",
          disabled:
            "bg-tertiary-background border border-secondary-accent text-disabled-text cursor-not-allowed",
        };
      case "no-background":
        return {
          enabled:
            "bg-transparent cursor-pointer hover:bg-gray-100 text-gray-500 hover:text-gray-800",
          disabled: "bg-transparent text-gray-300 cursor-not-allowed",
        };
      case "drag-handle":
        return {
          enabled:
            "bg-transparent cursor-grab active:cursor-grabbing hover:bg-gray-100 text-gray-500 hover:text-gray-800",
          disabled: "bg-transparent text-gray-300 cursor-not-allowed",
        };
      default:
        return {
          enabled:
            "bg-tertiary-background cursor-pointer hover:bg-secondary-accent",
          disabled: "bg-tertiary-background text-gray-400 cursor-not-allowed",
        };
    }
  };

  const variantStyles = getVariantStyles();

  const enabledStyles = hasDropShadow
    ? "bg-white shadow-icon-button cursor-pointer hover:bg-tertiary-background"
    : variantStyles.enabled;

  const finalStyles = rest?.disabled
    ? `${baseStyles} ${variantStyles.disabled}`
    : `${baseStyles} ${enabledStyles}`;

  type IconAsElement = React.ReactElement<IconProps>;

  const iconElement = icon && React.isValidElement(icon) && (
    <span
      className={`flex items-center ${
        effectiveVariant === "outlined" && !rest?.disabled
          ? "text-primary-text"
          : ""
      }`}
      aria-hidden="true"
    >
      {React.cloneElement(icon as IconAsElement, {
        className: `${(icon.props as IconProps).className || ""} w-4 h-4`,
      })}
    </span>
  );

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Badge */}
      {badge && badge.show !== false && badge.count > 0 && (
        <div className="bg-primary-text pointer-events-none absolute -top-1 -right-1 z-10 flex size-4 flex-col items-center justify-center rounded-2xl">
          <div className="justify-start text-[9.74px] leading-4 font-[var(--app-font)] font-normal text-white">
            {badge.count > 99 ? "99+" : badge.count}
          </div>
        </div>
      )}

      {/* Icon Button */}
      <button
        type="button"
        role="button"
        className={`${finalStyles} ${rest?.className || ""}`}
        {...rest}
      >
        {iconElement}
      </button>
    </div>
  );
};

export default IconButton;
export type { IconButtonProps, IconButtonSize };
