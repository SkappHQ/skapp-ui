import React from "react";

/**
 * A simple reusable Label component with customizable colors
 *
 * @param children - The content to display inside the label
 * @param backgroundColor - Background color class (default: "bg-Label-background-label-bg-purple")
 * @param textColor - Text color class (default: "text-Label-text-label-text-purple")
 * @param className - Additional CSS classes for custom styling
 * @param rest - All other native HTML div attributes
 * @returns TSX.Element - Rendered label component
 */

export interface LabelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  backgroundColor?: string;
  textColor?: string;
  className?: string;
  ref?: React.Ref<HTMLDivElement>;
}

const Label: React.FC<LabelProps> = ({
  children,
  ref,
  backgroundColor = "bg-Label-background-label-bg-purple",
  textColor = "text-Label-text-label-text-purple",
  className = "",
  ...rest
}) => {
  const baseClasses =
    "inline-flex items-center justify-center gap-1 rounded-[30px] px-3 py-1 body3";

  const combinedClasses = [baseClasses, backgroundColor, textColor, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={combinedClasses} {...rest}>
      {children}
    </div>
  );
};

export default Label;
