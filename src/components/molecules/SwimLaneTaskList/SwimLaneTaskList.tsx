import * as React from "react";
import { useCallback, useRef } from "react";
import { Task, PriorityConfig, TaskCard } from "../TaskCard";
import PlusIcon from "../../../icons/PlusIcon";

interface SwimLaneTaskListProps {
  title: string;
  color: string;
  colorClasses: Record<string, string>;
  tasks: Task[];
  taskCount?: number;
  onTaskClick?: (task: Task) => void;
  onAddTask?: () => void;
  maxHeight?: string;
  minHeight?: string;
  addItemText?: string;
  priorityConfig: Record<string, PriorityConfig>;
  accessibilityLabels?: {
    taskCount?: string;
    taskList?: string;
    addButton?: string;
    labelledBy?: string;
  };
  className?: string;
}

const SwimLaneTaskList: React.FC<SwimLaneTaskListProps> = ({
  title,
  color,
  colorClasses,
  tasks,
  taskCount,
  onTaskClick,
  onAddTask,
  maxHeight = "500px",
  minHeight = "300px",
  addItemText = "Add item",
  priorityConfig,
  accessibilityLabels,
  className = "",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const taskListRef = useRef<HTMLDivElement>(null);
  const addButtonRef = useRef<HTMLDivElement>(null);

  const handleAddItemClick = useCallback(() => {
    if (onAddTask) {
      onAddTask();
    }
  }, [onAddTask]);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (!containerRef.current) return;

    // Handle Enter key on the container to focus task list
    if (
      document.activeElement === containerRef.current &&
      event.key === "Enter"
    ) {
      event.preventDefault();
      if (taskListRef.current) {
        taskListRef.current.focus();
        return;
      }
    }

    // Handle Enter key on task list to focus first task card
    if (
      document.activeElement === taskListRef.current &&
      event.key === "Enter"
    ) {
      event.preventDefault();
      const firstTaskCard = containerRef.current.querySelector(
        '[role="option"][tabindex="0"]',
      );
      if (firstTaskCard) {
        (firstTaskCard as HTMLElement).focus();
        return;
      }
    }

    // Handle Tab key navigation from task cards to add span
    if (event.key === "Tab" && !event.shiftKey) {
      const taskCards = containerRef.current.querySelectorAll(
        '[role="option"][tabindex="0"]',
      );
      const addSpan = containerRef.current.querySelector(
        '[role="button"][aria-label*="Add"]',
      );
      const focusableElements = Array.from(taskCards);
      const currentFocusIndex = focusableElements.findIndex(
        (el) => el === document.activeElement,
      );

      // If we're on the last task card and Tab is pressed, move to add span
      if (currentFocusIndex === focusableElements.length - 1 && addSpan) {
        event.preventDefault();
        (addSpan as HTMLElement).focus();
        return;
      }
    }

    // Handle Shift+Tab key navigation from add span to task list
    if (event.key === "Tab" && event.shiftKey) {
      const addSpan = containerRef.current.querySelector(
        '[role="button"][aria-label*="Add"]',
      );

      // If we're on the add span and Shift+Tab is pressed, move to task list
      if (document.activeElement === addSpan && taskListRef.current) {
        event.preventDefault();
        taskListRef.current.focus();
        return;
      }
    }

    // Handle Tab key from task list to add span (skip individual cards)
    if (
      event.key === "Tab" &&
      !event.shiftKey &&
      document.activeElement === taskListRef.current
    ) {
      const addSpan = containerRef.current.querySelector(
        '[role="button"][aria-label*="Add"]',
      );
      if (addSpan) {
        event.preventDefault();
        (addSpan as HTMLElement).focus();
        return;
      }
    }

    // Handle arrow key navigation within task cards and task list
    if (
      ![
        "ArrowDown",
        "ArrowUp",
        "ArrowLeft",
        "ArrowRight",
        "Home",
        "End",
      ].includes(event.key)
    ) {
      return;
    }

    const taskCards = containerRef.current.querySelectorAll(
      '[role="option"][tabindex="0"]',
    );
    const focusableElements = Array.from(taskCards);
    const currentFocusIndex = focusableElements.findIndex(
      (el) => el === document.activeElement,
    );

    // Check if we're focused on a task card or task list
    const isTaskCardFocused = currentFocusIndex !== -1;
    const isTaskListFocused = document.activeElement === taskListRef.current;

    // Only handle arrow keys if we're focused on a task card or task list
    if (!isTaskCardFocused && !isTaskListFocused) {
      return;
    }

    event.preventDefault(); // Prevent default scrolling behavior

    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        if (isTaskListFocused && focusableElements.length > 0) {
          // If task list is focused, go to first card
          (focusableElements[0] as HTMLElement).focus();
        } else if (
          isTaskCardFocused &&
          currentFocusIndex < focusableElements.length - 1
        ) {
          // Navigate to next card
          (focusableElements[currentFocusIndex + 1] as HTMLElement).focus();
        }
        break;
      case "ArrowUp":
      case "ArrowLeft":
        if (isTaskCardFocused && currentFocusIndex > 0) {
          // Navigate to previous card
          (focusableElements[currentFocusIndex - 1] as HTMLElement).focus();
        } else if (
          isTaskCardFocused &&
          currentFocusIndex === 0 &&
          taskListRef.current
        ) {
          // If on first card, go back to task list
          taskListRef.current.focus();
        } else if (isTaskListFocused && focusableElements.length > 0) {
          // If task list is focused and up arrow, go to last card
          (
            focusableElements[focusableElements.length - 1] as HTMLElement
          ).focus();
        }
        break;
      case "Home":
        if (focusableElements.length > 0) {
          (focusableElements[0] as HTMLElement).focus();
        }
        break;
      case "End":
        if (focusableElements.length > 0) {
          (
            focusableElements[focusableElements.length - 1] as HTMLElement
          ).focus();
        }
        break;
    }
  }, []);

  const handleLaneFocus = useCallback((event: React.FocusEvent) => {
    if (event.target === containerRef.current) {
      event.currentTarget.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "nearest",
      });
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className={`inline-flex w-80 flex-col items-start justify-start transition-all duration-200 focus:shadow-lg focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none ${className}`}
      onKeyDown={handleKeyDown}
      onFocus={handleLaneFocus}
      role="region"
      aria-labelledby={accessibilityLabels?.labelledBy}
      tabIndex={0}
    >
      <div className="flex flex-1 flex-col items-center justify-start gap-4 self-stretch overflow-hidden rounded-lg bg-[var(--color-secondary-background)] px-2 pt-2 outline outline-1 outline-offset-[-1px] outline-[var(--color-secondary-accent)]">
        <div className="flex w-full flex-col items-start justify-start gap-3">
          <div
            className={`h-1.5 self-stretch ${colorClasses[color]} rounded-[3px]`}
            aria-hidden="true"
          />
          <div className="inline-flex items-start justify-start gap-2.5 self-stretch">
            <div className="inline-flex min-w-0 flex-1 flex-col items-start justify-start gap-2.5 pl-[21.25px]">
              <h2
                className="subtitle1 w-full justify-center truncate leading-loose tracking-tight text-black capitalize"
                title={title}
              >
                {title}
              </h2>
            </div>
            <div
              className="flex items-center justify-center gap-2 overflow-hidden rounded-[64px] bg-[var(--color-secondary-accent)] px-3 py-2"
              role="status"
              aria-label={accessibilityLabels?.taskCount}
            >
              <div className="text-secondary-text body3 justify-start leading-none font-medium">
                {taskCount !== undefined ? taskCount : tasks.length}
              </div>
            </div>
          </div>
        </div>

        {/* Task List */}
        <div className="inline-flex items-start justify-start gap-1.5 self-stretch">
          <div className="inline-flex flex-1 flex-col items-start justify-start gap-4">
            <div
              ref={taskListRef}
              className="custom-scroll-no-margin flex flex-col items-start justify-start gap-3 self-stretch overflow-y-auto px-1 pt-1 pb-4 focus:bg-blue-50/20 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
              style={{
                maxHeight: maxHeight,
                minHeight: minHeight,
              }}
              role="group"
              aria-label={accessibilityLabels?.taskList}
              tabIndex={0}
              onFocus={() => {
                // Ensure the task list container scrolls into view when focused
                if (taskListRef.current) {
                  taskListRef.current.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest",
                    inline: "nearest",
                  });
                }
              }}
            >
              {/* Tasks */}
              {tasks.length > 0 && (
                <div
                  role="listbox"
                  aria-label={accessibilityLabels?.taskList}
                  className="flex w-full flex-col gap-3"
                >
                  {tasks.map((task) => {
                    const config = priorityConfig[task.priority];
                    return (
                      <div
                        key={task.id}
                        role="option"
                        aria-selected="false"
                        tabIndex={0}
                        className="rounded-lg focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            if (onTaskClick) {
                              onTaskClick(task);
                            }
                          }
                        }}
                        onClick={() => onTaskClick?.(task)}
                        onFocus={(e) => {
                          const taskElement = e.currentTarget;
                          if (taskElement) {
                            taskElement.scrollIntoView({
                              behavior: "smooth",
                              block: "nearest",
                              inline: "nearest",
                            });
                          }
                        }}
                      >
                        <TaskCard
                          task={task}
                          onClick={onTaskClick}
                          isInteractive={true}
                          priorityConfig={config}
                          ariaLabel={task.description}
                        />
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Add Item Plus Icon */}
              <div
                ref={addButtonRef}
                onClick={onAddTask}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleAddItemClick();
                  }
                }}
                className="body3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-1 font-medium text-[var(--color-secondary-text)] focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                role="button"
                tabIndex={0}
                aria-label={accessibilityLabels?.addButton}
              >
                <span className="flex flex-row items-center gap-1">
                  <span className="body3">{addItemText}</span>
                  <PlusIcon />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwimLaneTaskList;
export type { SwimLaneTaskListProps };
