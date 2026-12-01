import * as React from "react";

import { LabelProps } from "../../atoms/Label";

export interface SearchItemCardProps {
  id: string;
  projectKey?: string;
  description: string;
  labels?: LabelProps[];
  itemIcon?: React.ReactNode;
  imagePreview?: {
    src: string;
    alt: string;
  };
  footer?: {
    leftText?: string;
    rightText?: string;
  };
}

export interface SearchItemCardComponentProps {
  task: SearchItemCardProps;
  onClick?: (task: SearchItemCardProps) => void;
  className?: string;
  isInteractive?: boolean;
  ariaLabel?: string;
  showSkeleton?: boolean;
  showCursorPointer?: boolean;

  isKeyboardSelected?: boolean;
  onKeyDown?: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLDivElement>) => void;
  tabIndex?: number;
  setItemRef?: (index: number, el: HTMLDivElement | null) => void;
  itemIndex?: number;
}

const SearchItemCard: React.FC<SearchItemCardComponentProps> = ({
  task,
  onClick,
  className = "",
  isInteractive = true,
  ariaLabel,
  showSkeleton = false,
  showCursorPointer = false,
  isKeyboardSelected = false,
  onKeyDown,
  onFocus,
  tabIndex,
  setItemRef,
  itemIndex,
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
    e.currentTarget.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });

    if (onFocus) {
      onFocus(e);
    }
  };

  const SearchItemSkeleton: React.FC = () => (
    <div
      aria-busy="true"
      className="relative flex w-full flex-col items-start justify-start gap-3 self-stretch rounded-xl border-1 border-[var(--color-secondary-accent)] bg-white px-2 py-3 shadow-md"
      style={{ width: "inherit", maxWidth: "100%" }}
    >
      <div className="flex w-1/3 items-center gap-2 self-stretch">
        <div className="size-3 animate-pulse rounded-xl bg-[var(--color-secondary-accent)]"></div>
        <div className="h-4 w-16 animate-pulse rounded bg-[var(--color-secondary-accent)]"></div>
      </div>
      <div className="w-full space-y-2 self-stretch">
        <div className="h-5 w-full animate-pulse rounded bg-[var(--color-secondary-accent)]"></div>
        <div className="h-5 w-4/5 animate-pulse rounded bg-[var(--color-secondary-accent)]"></div>
      </div>

      <div className="flex w-full items-center justify-between self-stretch">
        <div className="h-4 w-20 animate-pulse rounded bg-[var(--color-secondary-accent)]"></div>
        <div className="h-4 w-32 animate-pulse rounded bg-[var(--color-secondary-accent)]"></div>
      </div>
    </div>
  );

  return showSkeleton ? (
    <SearchItemSkeleton />
  ) : (
    <div
      ref={(el) => {
        if (setItemRef && itemIndex !== undefined) {
          setItemRef(itemIndex, el);
        }
      }}
      className={`relative flex flex-col items-start justify-start self-stretch rounded-xl border-1 transition-all duration-200 ease-in-out outline-none ${
        isKeyboardSelected
          ? "border-2 border-black"
          : "border-[var(--color-secondary-accent)]"
      } bg-white ${showCursorPointer ? "cursor-pointer hover:shadow-[0_0_4px_0_#00000040]" : ""} ${className}`}
      onFocus={handleFocus}
      onKeyDown={onKeyDown}
      tabIndex={tabIndex}
      role="option"
      aria-selected={isKeyboardSelected}
      id={task.id}
      aria-label={ariaLabel || (showSkeleton ? "Loading content" : undefined)}
      aria-busy={showSkeleton}
      onClick={
        showCursorPointer && onClick
          ? (e) => {
              e.stopPropagation();
              onClick(task);
            }
          : undefined
      }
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
        className="flex flex-col items-start justify-center gap-3 self-stretch px-2 py-3"
      >
        <div className="inline-flex items-start justify-between self-stretch">
          {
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
                {task.projectKey} {task.id}
              </div>
            </div>
          }
        </div>

        {/* Task Description */}
        <div className="flex flex-col items-start justify-start gap-0.5 self-stretch">
          {
            <div
              className={`body2 overflow-wrap-anywhere justify-center self-stretch leading-relaxed tracking-tight break-words text-black ${
                isInteractive
                  ? "cursor-pointer hover:text-[var(--color-primary-accent)] hover:underline"
                  : ""
              }`}
              role={isInteractive ? "button" : "text"}
              onClick={isInteractive ? handleTitleClick : undefined}
              onKeyDown={
                isInteractive && !onKeyDown ? handleTitleKeyDown : undefined
              }
              tabIndex={isInteractive && !onKeyDown ? 0 : undefined}
            >
              {task.description}
            </div>
          }
        </div>

        <div className="flex flex-wrap items-center gap-2 self-stretch">
          {
            <>
              {task?.footer?.leftText && (
                <div className="flex max-w-2/4 flex-wrap gap-1" role="group">
                  <p className="body3 text-[var(--color-secondary-text)]">
                    {task.footer.leftText}
                  </p>
                </div>
              )}
              <div className="ml-auto max-w-2/4 flex-shrink-0">
                {task?.footer?.rightText && (
                  <p className="body3 text-[var(--color-secondary-text)]">
                    {task.footer.rightText}
                  </p>
                )}
              </div>
            </>
          }
        </div>
      </div>
    </div>
  );
};

export default SearchItemCard;
