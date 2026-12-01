import React, { FC } from "react";

/**
 * Single segment configuration for multi-progress bars
 */
export interface Segment {
  id: string | number;
  /** Numeric value of this segment */
  value: number;
  /** Tailwind class for this segment */
  color: string;
  /** Accessible label describing this segment */
  label: string;
  /** Optional detailed description for screen readers */
  description?: string;
}

/**
 * Screen reader text configuration for internationalization
 * All texts should be provided for proper localization
 */
export interface ScreenReaderTexts {
  /** Text for individual segment progress */
  segmentProgress?: (label: string, value: number, max: number) => string;
  /** Text for overall progress */
  overallProgress?: (
    totalValue: number,
    max: number,
    percentage: number,
  ) => string;
  /** Text for single progress */
  singleProgress?: (progress: number, max: number) => string;
}

/**
 * Base properties shared between all progress bar modes
 */
export interface BaseProgressBarProps {
  /** Height using Tailwind classes (h-1, h-2, h-3, h-4, h-6, etc.) */
  height?: string;
  /** Width using Tailwind classes (w-full, w-1/2, w-96, etc.) */
  width?: string;
  /** Additional CSS classes to apply */
  className?: string;
  /** Background color using Tailwind classes (bg-gray-200, bg-blue-100, etc.) */
  backgroundColor?: string;
  /**
   * Screen reader texts for internationalization using callback functions.
   * All texts should be provided for proper localization - there are no default English texts.
   *
   * Functions receive calculated values:
   * - segmentProgress: (label, value, max) => string
   * - overallProgress: (totalValue, max, percentage) => string
   * - singleProgress: (progress, max) => string
   */
  screenReaderTexts?: ScreenReaderTexts;
  /**
   * Simple custom screen reader text override.
   * If provided, this string will completely override the default screen reader behavior.
   * For more control, use screenReaderTexts with callback functions instead.
   */
  screenReaderText?: string;
}

/**
 * Properties for single progress bar mode
 */
export interface SingleModeProps extends BaseProgressBarProps {
  /** Progress bar display mode */
  mode: "single";
  /** Current progress value */
  progress: number;
  /** Maximum possible value */
  max: number;
  /** Progress bar fill color using Tailwind classes (bg-blue-500, bg-green-400, etc.) */
  color?: string;
}

/**
 * Properties for multi-segment progress bar mode
 */
export interface MultiModeProps extends BaseProgressBarProps {
  /** Progress bar display mode */
  mode: "multi";
  /** Array of segments that compose the progress bar */
  segments: Segment[];
  /**
   * Maximum value for calculations. If not provided,
   * will be auto-calculated from segment values
   */
  max?: number;
  /** Gap between segments using Tailwind gap utilities (gap-0.5, gap-1, etc.) */
  segmentGap?: string;
}

export type ProgressBarProps = SingleModeProps | MultiModeProps;

/**
 * Placeholder for screen reader texts
 * All text should be provided via props for proper internationalization
 */

/**
 * A flexible progress bar component supporting single and multi-segment modes
 * with auto-calculated maximums and CSS custom property theming.
 *
 * @param props - ProgressBarProps configuration object
 * @returns React functional component
 */
const ProgressBar: FC<ProgressBarProps> = (props) => {
  const {
    height = "h-3",
    width = "w-full",
    className = "",
    backgroundColor = "bg-[var(--color-secondary-background)]",
    mode,
    screenReaderTexts = {},
    screenReaderText,
  } = props;

  // Use provided screen reader texts
  const texts = screenReaderTexts;

  const containerClasses = `
    relative ${width} ${height} ${backgroundColor}
    rounded-full overflow-hidden ${className}
  `.trim();

  if (mode === "multi") {
    const { segments, max: providedMax, segmentGap = "gap-0.5" } = props;

    const totalValue = segments.reduce(
      (sum, segment) => sum + segment.value,
      0,
    );

    const max = providedMax ?? totalValue;
    const totalPercentage = Math.min((totalValue / max) * 100, 100);

    const progressGroupId = React.useId();
    const describedByIds = segments.map(
      (segment) => `${progressGroupId}-segment-${segment.id}`,
    );

    return (
      <div tabIndex={-1}>
        {/* Hidden label for aria-labelledby */}
        <div id={`${progressGroupId}-label`} className="sr-only">
          {screenReaderText || ""}
        </div>

        <div
          role="group"
          aria-labelledby={`${progressGroupId}-label`}
          aria-describedby={describedByIds.join(" ")}
          tabIndex={-1}
          className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
        >
          <div className={`${containerClasses} flex ${segmentGap}`}>
            {segments.map((segment) => {
              const segmentPercentage = (segment.value / max) * 100;

              return (
                <div
                  key={segment.id}
                  className={`h-full transition-all duration-300 ease-out first:rounded-l-full last:rounded-r-full ${segment.color}`}
                  style={{ width: `${segmentPercentage}%` }}
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={max}
                  aria-valuenow={segment.value}
                  aria-label={
                    screenReaderText ||
                    (texts.segmentProgress
                      ? texts.segmentProgress(segment.label, segment.value, max)
                      : segment.label)
                  }
                  aria-describedby={`${progressGroupId}-segment-${segment.id}`}
                  title={`${segment.label}: ${segment.value}/${max} (${Math.round(segmentPercentage)}%)`}
                />
              );
            })}
          </div>

          {segments.map((segment) => (
            <div
              key={segment.id}
              id={`${progressGroupId}-segment-${segment.id}`}
              className="sr-only"
            >
              {segment.description ||
                (texts.segmentProgress
                  ? texts.segmentProgress(segment.label, segment.value, max)
                  : segment.label)}
            </div>
          ))}
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {screenReaderText ||
            (texts.overallProgress
              ? `${texts.overallProgress(totalValue, max, Math.round(totalPercentage))}${segments
                  .map((segment) => ` ${segment.label}: ${segment.value}.`)
                  .join("")}`
              : "")}
        </div>
      </div>
    );
  } else {
    const { progress, max, color = "bg-blue-500" } = props;

    const percentage = Math.min(Math.max((progress / max) * 100, 0), 100);

    return (
      <div
        tabIndex={-1}
        className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
      >
        <div
          className={containerClasses}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={max}
          aria-valuenow={progress}
          aria-label={
            screenReaderText ||
            (texts.singleProgress
              ? texts.singleProgress(progress, max)
              : `${progress}`)
          }
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ease-out ${color}`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  }
};

export default ProgressBar;
