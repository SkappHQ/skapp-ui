import React from "react";

/**
 * A simple reusable Epic component with customizable colors
 *
 * @param children - The content to display inside the Epic
 * @param backgroundColor - Background color class (default: "bg-Epic-background-Epic-bg-purple")
 * @param textColor - Text color class (default: "text-Epic-text-Epic-text-purple")
 * @param className - Additional CSS classes for custom styling
 * @param rest - All other native HTML div attributes
 * @returns TSX.Element - Rendered Epic component
 */

export interface EpicProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  backgroundColor?: string;
  textColor?: string;
  className?: string;
}

const Epic: React.FC<EpicProps> = ({
  children,
  backgroundColor = "bg-Label-background-label-bg-purple",
  textColor = "text-Label-text-label-text-purple",
  className = "",
  ...rest
}) => {
  const baseClasses =
    "items-center justify-center content-center gap-1 rounded-[30px] px-3 py-1 body3 truncate lg:max-w-[210px] max-w-[100px] min-w-0";

  const combinedClasses = [baseClasses, backgroundColor, textColor, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={combinedClasses} {...rest}>
      {children}
    </div>
  );
};

export default Epic;
