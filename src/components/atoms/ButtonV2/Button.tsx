import * as React from "react";
import { ReactElement } from "react";
import Spinner from "../Spinner/Spinner";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "error"
  | "line"
  | "boolean";

type ButtonSize = "sm" | "md" | "lg" | "field";

type IconPosition = "start" | "end";

const MIN_WIDTH_BY_SIZE: Record<ButtonSize, string> = {
  lg: "min-w-[142px]",
  md: "min-w-[110px]",
  sm: "min-w-[100px]",
  field: "min-w-[100px]",
};

const SPINNER_SIZE_BY_SIZE: Record<ButtonSize, number> = {
  lg: 20,
  md: 16,
  sm: 12,
  field: 12,
};

const RING_FOCUS_STYLES = "focus:outline-none focus:ring-2 focus:ring-inset";

const FOCUS_STYLES_BY_VARIANT: Record<ButtonVariant, string> = {
  primary: RING_FOCUS_STYLES,
  secondary: RING_FOCUS_STYLES,
  tertiary: RING_FOCUS_STYLES,
  error: RING_FOCUS_STYLES,
  line: RING_FOCUS_STYLES,
  boolean: "",
};

const BOOLEAN_STYLES: Record<
  "enabled" | "disabled",
  Record<"off" | "on", string>
> = {
  enabled: {
    off: "bg-white text-black outline-1 outline-secondary-accent outline-offset-[-1px] hover:bg-tertiary-background hover:outline-2 hover:outline-offset-[-2px] focus-visible:bg-tertiary-background focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-secondary-icon cursor-pointer transition-none",
    on: "bg-primary-background text-primary-text outline-1 outline-primary-accent outline-offset-[-1px] hover:outline-2 hover:outline-offset-[-2px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary-text cursor-pointer transition-none",
  },
  disabled: {
    off: "bg-tertiary-background text-disabled-text outline-1 outline-secondary-accent outline-offset-[-1px] cursor-not-allowed",
    on: "bg-primary-background text-primary-text outline-1 outline-primary-accent outline-offset-[-1px] opacity-50 cursor-not-allowed",
  },
};

interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactElement<IconProps>;
  iconPosition?: IconPosition;
  isFullWidth?: boolean;
  className?: string;
  isLoading?: boolean;
  /** Set false for buttons sized by their label, e.g. inside a compact footer. */
  hasMinWidth?: boolean;
  isSelected?: boolean;
}

/**
 * Button component (New) — all sizes use 8px border-radius.
 *
 * Specifications:
 *  Large  — border-radius: 8px | font: Inter 16px Medium | padding: 16px 32px
 *  Medium — border-radius: 8px | font: Inter 14px Medium | padding: 12px 20px
 *  Small  — border-radius: 8px | font: Inter 12px Medium | padding:  8px 20px
 *  Field  — border-radius: 8px | font: Inter 14px Regular | height: 41px, the same as a small Dropdown | padding: 0 16px
 *
 * The `boolean` variant is an on/off toggle button: `isSelected` switches it
 * between Off (white) and On (blue) and sets `aria-pressed`.
 */
const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "end",
  isFullWidth = false,
  className = "",
  isLoading = false,
  hasMinWidth = true,
  isSelected = false,
  ...rest
}) => {
  const baseStyles = `flex items-center justify-center rounded-[8px] transition-[background-color] duration-200 ease-in-out whitespace-nowrap outline-1 ${FOCUS_STYLES_BY_VARIANT[variant]} ${
    isFullWidth ? "w-full" : ""
  }`;

  const disabledStyles =
    "bg-gray-100 text-disabled-text outline-none cursor-not-allowed";

  let variantStyles = "";

  if (variant === "boolean") {
    variantStyles =
      BOOLEAN_STYLES[rest?.disabled || isLoading ? "disabled" : "enabled"][
        isSelected ? "on" : "off"
      ];
  } else if (rest?.disabled || isLoading) {
    variantStyles = disabledStyles;
  } else {
    switch (variant) {
      case "primary":
        variantStyles =
          "bg-primary text-black outline-1 outline-transparent outline-offset-[-1px] hover:outline-primary-accent focus:ring-primary-accent cursor-pointer ";
        break;
      case "secondary":
        variantStyles =
          "bg-primary-background text-primary-text outline-1 outline-primary-accent outline-offset-[-1px] hover:outline-2 hover:outline-offset-[-2px] hover:outline-primary-accent focus:ring-primary-accent cursor-pointer transition-none";
        break;
      case "tertiary":
        variantStyles =
          "bg-tertiary-background  outline-1 outline-gray-300 outline-offset-[-1px] hover:outline-2 hover:outline-offset-[-2px] hover:outline-gray-300 focus:ring-gray-300 cursor-pointer ";
        break;
      case "error":
        variantStyles =
          "bg-semantic-red-background text-semantic-red-text outline-transparent outline-offset-[-1px] hover:outline-red-300 focus:ring-red-300 cursor-pointer ";
        break;
      case "line":
        variantStyles =
          "bg-transparent outline-transparent hover:bg-gray-100 focus:ring-gray-300 cursor-pointer";
        break;
      default:
        variantStyles =
          "bg-primary text-black outline-transparent outline-offset-[-1px] hover:outline-primary-accent focus:ring-primary-accent cursor-pointer";
        break;
    }
  }

  // Specifications:
  //   lg  → padding: 16px 32px  | font: Inter 16px Medium
  //   md  → padding: 12px 20px  | font: Inter 14px Medium
  //   sm  → padding:  8px 20px  | font: Inter 12px Medium
  let sizeStyles = "";
  let iconSize = "";

  switch (size) {
    case "lg":
      sizeStyles = "px-8 py-4 text-base subtitle1";
      iconSize = "w-5 h-5";
      break;
    case "field":
      sizeStyles = "h-10.25 px-4 body2";
      iconSize = "w-3 h-3";
      break;
    case "sm":
      sizeStyles = "px-5 py-2 text-xs subtitle4";
      iconSize = "w-3 h-3";
      break;
    case "md":
    default:
      sizeStyles = "px-5 py-3 text-sm subtitle3";
      iconSize = "w-4 h-4";
      break;
  }

  if (hasMinWidth) {
    sizeStyles = `${sizeStyles} ${MIN_WIDTH_BY_SIZE[size]}`;
  }

  const iconMarginClass = iconPosition === "start" ? "mr-2" : "ml-2";

  type IconAsElement = React.ReactElement<IconProps>;

  const iconElement = icon && React.isValidElement(icon) && (
    <span className={`${iconMarginClass} flex items-center`} aria-hidden="true">
      {React.cloneElement(icon as IconAsElement, {
        className: `${(icon.props as IconProps).className || ""} ${iconSize}`,
      })}
    </span>
  );

  return (
    <button
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
      disabled={rest?.disabled || isLoading}
      {...(variant === "boolean" && { "aria-pressed": isSelected })}
      {...rest}
    >
      {!isLoading && iconPosition === "start" && iconElement}
      {isLoading ? (
        <span className="flex items-center gap-2">
          {rest?.children}
          <Spinner size={SPINNER_SIZE_BY_SIZE[size]} />
        </span>
      ) : (
        rest?.children
      )}
      {!isLoading && iconPosition === "end" && iconElement}
    </button>
  );
};

export default Button;
export type { ButtonProps };
