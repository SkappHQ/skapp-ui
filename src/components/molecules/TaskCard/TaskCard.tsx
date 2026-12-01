import * as React from "react";
import { AvatarGroup } from "../AvatarGroup";
import { PriorityIcon } from "../../atoms/PriorityIcon";
import { Label, LabelProps } from "../../atoms/Label";
import { SubTaskChip } from "../../atoms";

export interface PriorityConfig {
  id: number;
  name: string;
  color: string;
  icon: React.ReactNode;
  level: number;
}

export interface Task {
  id: string;
  projectKey?: string;
  description: string;
  priority: string;
  assignees?: Array<{
    id: string;
    firstName?: string;
    lastName?: string;
    src?: string;
    alt?: string;
    size?: string;
    isPlaceholder?: boolean;
  }>;
  labels?: LabelProps[];
  points?: string;
  itemIcon?: React.ReactNode;
  releases?: string[];
  imagePreview?: {
    src: string;
    alt: string;
  };
  subTaskCount?: number;
  subTaskTooltip?: string;
  subTaskLoading?: boolean;
}

interface TaskCardProps {
  task: Task;
  onClick?: (task: Task) => void;
  className?: string;
  isInteractive?: boolean;
  priorityConfig: PriorityConfig;
  ariaLabel?: string;
  assigneesAriaLabel?: string;
  isStrikethroughId?: boolean;
  subTaskIconColor?: string;
  moreReleaseAriaLabel?: string;
  moreReleaseLabel?: string;
  onSubTaskHover?: (taskId: string) => void;
  onSubTaskHoverEnd?: (taskId: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onClick,
  className = "",
  isInteractive = true,
  priorityConfig,
  ariaLabel,
  isStrikethroughId = false,
  subTaskIconColor = "var(--color-secondary-icon)",
  moreReleaseAriaLabel,
  moreReleaseLabel,
  onSubTaskHover,
  onSubTaskHoverEnd,
}) => {
  const handleTitleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onClick && isInteractive) {
      onClick(task);
    }
  };
  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      if (onClick && isInteractive) {
        onClick(task);
      }
    }
  };

  const handleFocus = (e: React.FocusEvent<HTMLDivElement>) => {
    if (isInteractive) {
      e.currentTarget.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest",
      });
    }
  };

  return (
    <div
      className={`relative flex w-full flex-col items-start justify-start rounded-lg bg-white shadow-md transition-shadow duration-300 ease-in-out ${className}`}
      onFocus={handleFocus}
      role="group"
      aria-label={ariaLabel}
    >
      {/* Image Preview - positioned at the very top */}
      {task.imagePreview && (
        <div className="flex max-h-[180px] w-full items-center justify-center overflow-hidden rounded-t-lg bg-[var(--color-secondary-background)]">
          <img
            src={task.imagePreview.src}
            alt={task.imagePreview.alt}
            className="max-h-[180px] max-w-full object-contain"
          />
        </div>
      )}

      <div
        id={task.id}
        className="flex w-full flex-col items-start justify-center gap-3 px-2 py-3"
      >
        {/* Header with Project Icon, Title, and Assignees */}
        <div className="flex w-full items-start justify-between">
          <div className="flex items-center justify-center gap-2 rounded-[100px] pr-2">
            <div
              className={`flex size-5 items-center justify-center rounded-xl`}
            >
              {task.itemIcon}
            </div>
            <div
              className="text-secondary-text body3 justify-center leading-none font-normal tracking-tight"
              role="text"
            >
              {isStrikethroughId ? (
                <s>
                  {task.projectKey} {task.id}
                </s>
              ) : (
                `${task.projectKey} ${task.id}`
              )}
            </div>
          </div>
          <div className="flex h-6 min-h-6 items-center justify-start gap-3">
            {task.assignees && task.assignees.length > 0 && (
              <AvatarGroup
                avatars={
                  task.assignees
                    ? task.assignees.map((assignee) => ({
                        ...assignee,
                        size: "xs",
                      }))
                    : []
                }
                maxVisible={3}
              />
            )}
          </div>
        </div>

        {/* Task Description */}
        <div className="flex w-full flex-col items-start justify-start gap-0.5">
          <div
            className={`body2 overflow-wrap-anywhere w-full justify-center leading-relaxed tracking-tight break-words text-black ${
              isInteractive
                ? "cursor-pointer hover:text-blue-600 hover:underline"
                : ""
            }`}
            role={isInteractive ? "button" : "text"}
            onClick={isInteractive ? handleTitleClick : undefined}
            onKeyDown={isInteractive ? handleTitleKeyDown : undefined}
          >
            {task.description}
          </div>
        </div>
        {/* Update the releases section */}
        {task.releases && task.releases.length > 0 && (
          <div className="flex items-center gap-1">
            {/* Show first 2 releases */}
            {task.releases.slice(0, 2).map((release, index) => (
              <Label
                key={index}
                backgroundColor="bg-gray-200"
                textColor="text-gray-800"
                className="body3 max-w-[120px] truncate"
                title={release}
                aria-label={release}
              >
                <span className="truncate">{release}</span>
              </Label>
            ))}

            {/* Show remaining count if more than 2 releases */}
            {task.releases.length > 2 && (
              <Label
                backgroundColor="bg-gray-200"
                textColor="text-gray-800"
                className="body3 flex-shrink-0"
                title={`${task.releases.length - 2} ${moreReleaseLabel} ${task.releases
                  .slice(2)
                  .join(", ")}`}
                aria-label={`${task.releases.length - 2} ${moreReleaseAriaLabel}`}
              >
                +{task.releases.length - 2}
              </Label>
            )}
          </div>
        )}

        {/* Tags, Metrics with Priority Icon */}
        <div className="flex w-full items-end justify-between gap-2">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
            {task.labels &&
              task.labels.length > 0 &&
              task.labels.map((labels, index) => (
                <Label
                  key={index}
                  backgroundColor={labels.backgroundColor}
                  textColor={labels.textColor}
                  className={`body3 max-w-[300px] truncate ${labels.className || ""}`}
                  title={
                    typeof labels.children === "string" ? labels.children : ""
                  }
                  {...labels}
                >
                  <span className="truncate">{labels.children}</span>
                </Label>
              ))}
            {task.points && (
              <Label
                backgroundColor="bg-[var(--color-label-bg-slate)]"
                textColor="text-[var(--color-label-text-slate)]"
                className="body3 flex-shrink-0"
              >
                {task.points}
              </Label>
            )}
          </div>

          {/* Priority Icon - always positioned at bottom right */}
          <div className="flex flex-shrink-0 items-center justify-center gap-2">
            <SubTaskChip
              count={task.subTaskCount || 0}
              isLoading={task.subTaskLoading}
              iconColor={subTaskIconColor}
              tooltipProps={{ content: task.subTaskTooltip }}
              onHover={() => onSubTaskHover?.(task.id)}
              onHoverEnd={() => onSubTaskHoverEnd?.(task.id)}
            />
            <PriorityIcon
              icon={priorityConfig.icon}
              bgColor={priorityConfig.color}
              ariaLabel={priorityConfig.name}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
export type { TaskCardProps };
