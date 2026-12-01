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
}

/**
 * A legend item component with a colored bullet, text, and optional value
 * Designed as a rectangle container with padding and default styling
 */
const Legend: FC<LegendProps> = ({ color, label, value, className = "" }) => {
  return (
    <div
      className={`flex items-center justify-between rounded-lg px-3 py-2 ${className}`}
    >
      <div className="flex items-center gap-2">
        <div className={`h-3 w-3 flex-shrink-0 rounded-full ${color}`} />

        <span className="subtitle3 text-black">{label}</span>
      </div>

      {value !== undefined && (
        <span className="font-family-sans text-sm font-semibold text-[var(--color-secondary-text)]">
          {value}
        </span>
      )}
    </div>
  );
};

export default Legend;
