import * as React from "react";
import { ReactElement } from "react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "tertiary-outlined"
  | "error"
  | "transparent";

type ButtonSize = "sm" | "md" | "lg";

type IconPosition = "start" | "end";

interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactElement<IconProps>;
  showIcon?: boolean;
  iconPosition?: IconPosition;
  fullWidth?: boolean;
  isBoxShaped?: boolean;
  className?: string; // Allow custom className for additional styling
}

/**
 * A flexible Button component with multiple variants, sizes, and icon support
 *
 * @param variant - Visual style variant of the button (default: "primary")
 * @param size - Size of the button (default: "md")
 * @param icon - React element to display as an icon
 * @param showIcon - Whether to display the icon (default: true)
 * @param iconPosition - Position of the icon relative to text (default: "end")
 * @param fullWidth - Whether button should take full width of container (default: false)
 * @param rest - All other native HTML button attributes
 * @returns TSX.Element - Rendered button component
 */
const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  icon,
  showIcon = true,
  iconPosition = "end",
  fullWidth = false,
  className = "",
  isBoxShaped = false,
  ...rest // Capture all other native HTML button attributes
}) => {
  const baseStyles = `flex items-center justify-center ${
    isBoxShaped === true ? "rounded-[8px]" : "rounded-[50px]"
  } transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-0 whitespace-nowrap outline-1 ${
    fullWidth ? "w-full py-5" : ""
  }`;

  let variantStyles: string = "";

  const disabledStyles =
    "bg-tertiary-background text-secondary-text outline-2 outline-offset-[-2px] outline-gray-300 cursor-not-allowed";

  if (rest?.disabled) {
    variantStyles = disabledStyles;
  } else {
    switch (variant) {
      case "primary":
        variantStyles =
          "bg-primary text-black outline-transparent outline-offset-[-1px] hover:outline-primary-accent focus:ring-primary-accent cursor-pointer";
        break;
      case "secondary":
        variantStyles =
          "bg-primary-background text-primary-text hover:outline-2  outline-offset-[-1px]  hover:outline-offset-[-2px] outline-primary-accent hover:primary-accent focus:primary-accent cursor-pointer";
        break;
      case "tertiary":
        variantStyles =
          "bg-tertiary-background text-black outline-transparent outline-offset-[-1px] hover:text-black hover:outline-gray-300 focus:ring-secondary-text cursor-pointer";
        break;
      case "tertiary-outlined":
        variantStyles =
          "bg-tertiary-background outline-gray-300 outline-offset-[-1px] text-black hover:outline-2 hover:outline-offset-[-2px] focus:ring-gray-300 cursor-pointer";
        break;
      case "error":
        variantStyles =
          "bg-semantic-red-background text-semantic-red-text outline-transparent outline-offset-[-2px] hover:outline-2 hover:outline-red-300 focus:ring-red-300 cursor-pointer";
        break;
      case "transparent":
        variantStyles =
          "bg-transparent outline-transparent hover:bg-gray-100 focus:ring-gray-300 cursor-pointer";
        break;
      default:
        variantStyles =
          "bg-primary text-black outline-transparent outline-offset-[-1px] hover:outline-primary-accent focus:primary-accent cursor-pointer";
        break;
    }
  }

  let sizeStyles: string = "";

  switch (size) {
    case "lg":
      sizeStyles = `px-10 py-5 body1`;
      break;
    case "sm":
      sizeStyles = `px-4 py-2 body3`;
      break;
    case "md":
    default:
      sizeStyles = `px-5 py-3 body2`;
  }

  const iconMarginClass = iconPosition === "start" ? "mr-2" : "ml-2";

  type IconAsElement = React.ReactElement<IconProps>;

  const iconElement = icon && showIcon && React.isValidElement(icon) && (
    <span className={`${iconMarginClass} flex items-center`} aria-hidden="true">
      {React.cloneElement(icon as IconAsElement, {
        className: `${(icon.props as IconProps).className || ""} ${
          size === "lg" ? "w-5 h-5" : size === "sm" ? "w-3 h-3" : "w-4 h-4"
        }`,
      })}
    </span>
  );

  return (
    <button
      className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
      {...rest}
    >
      {iconPosition === "start" && iconElement}
      {rest?.children}
      {iconPosition === "end" && iconElement}
    </button>
  );
};

export default Button;
export type { ButtonProps };
