import * as React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  isSelected?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * A Card component that provides a container with optional selection styling
 *
 * @param isSelected - Whether the card is in a selected state
 * @param className - Additional CSS classes
 * @param children - Card content
 * @param rest - Additional HTML attributes
 * @returns TSX.Element - Rendered card component
 */
const Card: React.FC<CardProps> = ({
  isSelected = false,
  className = "",
  children,
  ...rest
}) => {
  return (
    <div
      className={`focus:ring-secondary-accent rounded-lg border px-4 py-2 duration-200 ease-in-out focus:ring-1 focus:outline-none focus:ring-inset ${
        isSelected
          ? "bg-primary-background border-primary-accent"
          : "bg-secondary-background border-secondary-accent"
      } ${className}`}
      tabIndex={0}
      {...rest}
    >
      {children}
    </div>
  );
};

export default Card;
export type { CardProps };
