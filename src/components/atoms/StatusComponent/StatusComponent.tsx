import React from "react";

/**
 * A simple reusable StatusComponent with customizable colors and icon
 *
 * @param text - The status text to display
 * @param iconColor - Icon color class for the status indicator
 * @param backgroundColor - Background color class (default: "bg-gray-100")
 * @param textColor - Text color class (default: "text-gray-700")
 * @param className - Additional CSS classes for custom styling
 * @param rest - All other native HTML div attributes
 * @returns JSX.Element - Rendered StatusComponent
 */

export interface StatusComponentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  text: string;
  iconColor: string;
  backgroundColor?: string;
  textColor?: string;
  className?: string;
}
const StatusComponent: React.FC<StatusComponentProps> = ({
  text,
  iconColor,
  backgroundColor = "bg-gray-100",
  textColor = "text-gray-700",
  className = "",
  ...rest
}) => {
  const baseClasses =
    "flex h-[32px] min-w-0 items-center gap-2 rounded-[20px] px-3";

  const combinedClasses = [baseClasses, backgroundColor, className]
    .filter(Boolean)
    .join(" ");

  const iconClasses = `inline-block h-2 w-2 translate-y-px rounded-full flex-shrink-0`;
  const textClasses = `min-w-10 truncate text-sm ${textColor}`;

  return (
    <div className={combinedClasses} {...rest}>
      <span className={iconClasses} style={{ backgroundColor: iconColor }} />
      <span className={textClasses}>{text}</span>
    </div>
  );
};

export default StatusComponent;
