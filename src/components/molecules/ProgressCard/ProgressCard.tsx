import { Card, ProgressBar } from "../../atoms";
import Legend from "../../atoms/Legend/Legend";
import React from "react";
import { ProgressBarProps, Segment } from "../../atoms/ProgressBar/ProgressBar";

export interface ProgressCardProps {
  title?: string;
  icon?: React.ReactNode;
  description?: string;
  className?: string;
  useGridLayout?: boolean;
  showLegend?: boolean;
  progressBarSettings: ProgressBarProps;
  backgroundColor?: string;
  tabIndex?: number;
  ariaLabel?: string;
  screenReaderSummary?:
    | string
    | ((
        title: string,
        progress: number,
        max: number,
        mode: "single" | "multi",
      ) => string);
  leftFooterContent?: React.ReactNode;
  rightFooterContent?: React.ReactNode;
  onSegmentClick?: (segment: Segment) => void;
}

const ProgressCard: React.FC<ProgressCardProps> = ({
  title,
  icon,
  className,
  useGridLayout = false,
  showLegend = true,
  progressBarSettings,
  backgroundColor,
  description,
  tabIndex = 0,
  ariaLabel,
  screenReaderSummary,
  leftFooterContent,
  rightFooterContent,
  onSegmentClick,
}) => {
  const filteredSegments =
    progressBarSettings.mode === "multi"
      ? progressBarSettings.segments.filter(
          (segment) => (segment.value || 0) > 0,
        )
      : undefined;

  // Generate screen reader summary for progress information
  const getProgressSummary = (): string => {
    if (ariaLabel) return ariaLabel;

    // Calculate progress values first
    let progressValue: number;
    let maxValue: number;
    let mode: "single" | "multi";

    if (progressBarSettings.mode === "single") {
      progressValue = progressBarSettings.progress;
      maxValue = progressBarSettings.max;
      mode = "single";
    } else {
      progressValue = filteredSegments!.reduce(
        (sum, segment) => sum + (segment.value || 0),
        0,
      );
      maxValue = progressBarSettings.max || progressValue;
      mode = "multi";
    }

    // Use custom screenReaderSummary if provided
    if (screenReaderSummary) {
      if (typeof screenReaderSummary === "function") {
        return screenReaderSummary(title || "", progressValue, maxValue, mode);
      } else {
        return screenReaderSummary;
      }
    }

    return `${title || ""} ${progressValue}/${maxValue}`;
  };
  // Prepare ProgressBar props, filtering segments for multi mode
  const progressBarProps =
    progressBarSettings.mode === "multi"
      ? { ...progressBarSettings, segments: filteredSegments! }
      : progressBarSettings;

  return (
    <Card
      className={`${backgroundColor || "bg-white"} focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2`}
      tabIndex={tabIndex}
      role="region"
      aria-label={getProgressSummary()}
    >
      <div className={`${className || ""}`}>
        <div className="mb-2">
          <div className="flex justify-between space-x-2">
            <h3 className="subtitle3 text-black">{title}</h3>
            {icon && <div>{icon}</div>}
          </div>
          {description && (
            <p className="mt-1 text-sm text-[var(--color-secondary-text)]">
              {description}
            </p>
          )}
        </div>

        <div className="mb-1">
          <ProgressBar {...progressBarProps} />
        </div>
        <div className="flex justify-between">
          {/* Left content placeholder */}
          <div>{leftFooterContent}</div>
          {/* Right content placeholder */}
          <div>{rightFooterContent}</div>
        </div>
        {progressBarSettings.mode === "multi" &&
          showLegend &&
          progressBarSettings.segments &&
          progressBarSettings.segments.length > 0 && (
            <div
              className={`${
                useGridLayout
                  ? "grid grid-cols-1 items-stretch gap-2 sm:grid-cols-2"
                  : "flex flex-col space-y-2"
              }`}
            >
              {progressBarSettings.segments.map((segment: Segment) => (
                <Legend
                  key={segment.id}
                  color={segment.color}
                  label={segment.label}
                  value={segment.value}
                  className={useGridLayout ? "h-full" : ""}
                  {...(onSegmentClick && {
                    onClick: () => onSegmentClick(segment),
                  })}
                />
              ))}
            </div>
          )}
      </div>
    </Card>
  );
};

export default ProgressCard;
