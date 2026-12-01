import React from "react";
import { Label } from "../Label";
import { Tooltip, TooltipProps } from "../Tooltip";
import { SubTaskIcon } from "../../../icons";

export interface SubTaskChipProps {
  count: number;
  tooltipProps?: Omit<TooltipProps, "children">;
  isLoading?: boolean;
  iconColor?: string;
  backgroundColor?: string;
  textColor?: string;
  className?: string;
  iconSize?: number;
  onHover?: () => void;
  onHoverEnd?: () => void;
  ariaLabel?: string;
  subTaskChipTabIndex?: number;
}

const SubTaskChip: React.FC<SubTaskChipProps> = ({
  count,
  tooltipProps,
  isLoading = false,
  iconColor = "var(--color-secondary-icon)",
  backgroundColor = "bg-gray-100",
  textColor = "text-gray-500",
  className = "",
  ariaLabel,
  subTaskChipTabIndex = 0,
  onHover,
  onHoverEnd,
}) => {
  if (count <= 0) return null;

  const chip = (
    <div
      className={className}
      tabIndex={subTaskChipTabIndex}
      onMouseEnter={() => onHover?.()}
      onMouseLeave={() => onHoverEnd?.()}
      onFocus={() => onHover?.()}
      onBlur={() => onHoverEnd?.()}
    >
      <Label
        backgroundColor={backgroundColor}
        textColor={textColor}
        className="body3 flex cursor-pointer items-center justify-center gap-2 select-none"
        aria-label={ariaLabel}
      >
        <SubTaskIcon stroke={iconColor} />
        {count}
      </Label>
    </div>
  );

  if (!tooltipProps) return chip;

  const tooltipContent = isLoading ? (
    <span
      className="bg-tertiary-background inline-block h-3 w-20 animate-pulse rounded"
      role="status"
    />
  ) : (
    tooltipProps.content
  );

  return (
    <Tooltip position="bottom" {...tooltipProps} content={tooltipContent}>
      {chip}
    </Tooltip>
  );
};

export default SubTaskChip;
