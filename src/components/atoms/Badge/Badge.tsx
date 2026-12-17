import React from "react";

/**
 * A reusable Badge component with size variants
 *
 * @param children - The content to display inside the badge
 * @param size - Size variant: "lg" (large), "sm" (small) or "xs" (extra small)
 * @param backgroundColor - Background class (colour or gradient)
 * @param textColor - Text color class
 * @param className - Additional CSS classes for custom styling
 * @param rest - All other native HTML div attributes
 * @returns TSX.Element - Rendered badge component
 */

type BadgeSize = "xs" | "sm" | "lg";

const sizeClasses: Record<BadgeSize, string> = {
  lg: "rounded-[64px] px-5 py-2 gap-2 body2",
  sm: "rounded-[30px] px-3 py-1 gap-1 body3",
  xs: "rounded-[30px] h-4.75 px-2.5 gap-1 body3 whitespace-nowrap",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  size?: BadgeSize;
  backgroundColor?: string;
  textColor?: string;
  className?: string;
  ref?: React.Ref<HTMLDivElement>;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  ref,
  size = "lg",
  backgroundColor,
  textColor,
  className = "",
  ...rest
}) => {
  const baseClasses = "inline-flex items-center justify-center";

  const colorClasses = `${backgroundColor} ${textColor}`;

  const combinedClasses = [
    baseClasses,
    sizeClasses[size],
    colorClasses,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={combinedClasses} {...rest}>
      {children}
    </div>
  );
};

export default Badge;
