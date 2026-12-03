import React, { FC } from "react";

/**
 * Props for the Legend component
 */
export interface LegendProps {
  /** The color of the bullet (Tailwind bg-* class) */
  color: string;
  /** The text label */
  label: string;
  /** Optional number/value to display at the end */
  value?: number | string;
  /** Additional CSS classes */
  className?: string;
  /** Click handler; renders the legend item as a button when provided */
  onClick?: () => void;
}

/**
 * A legend item component with a colored bullet, text, and optional value
 * Designed as a rectangle container with padding and default styling.
 * When `onClick` is provided it renders as a native button.
 */
const Legend: FC<LegendProps> = ({
  color,
  label,
  value,
  className = "",
  onClick,
}) => {
  const content = (
    <>
      <span className="flex items-center gap-2">
        <span className={`h-3 w-3 flex-shrink-0 rounded-full ${color}`} />

        <span className="subtitle3 text-black">{label}</span>
      </span>

      {value !== undefined && (
        <span className="font-family-sans text-sm font-semibold text-[var(--color-secondary-text)]">
          {value}
        </span>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`flex items-center justify-between rounded-lg px-3 py-2 ${className} hover:bg-secondary-accent w-full cursor-pointer text-left transition-colors focus-visible:ring-2 focus-visible:ring-black focus-visible:outline-none`}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={`flex items-center justify-between rounded-lg px-3 py-2 ${className}`}
    >
      {content}
    </div>
  );
};

export default Legend;
