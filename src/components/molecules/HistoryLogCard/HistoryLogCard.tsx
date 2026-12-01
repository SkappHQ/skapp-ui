import React, { useRef, useCallback } from "react";
import { Avatar } from "../../atoms";
import { EastArrowIcon } from "../../../icons";

export interface HistoryEntry {
  id: string;
  user: {
    firstName: string;
    lastName: string;
    avatarUrl?: string;
    avatarSize?: "xs" | "sm" | "lg";
    isPlaceholder?: boolean;
    userStatus?: string;
  };
  timestamp: string;
  description?: React.ReactNode;
  secondaryDescription?: React.ReactNode;
  beforeValue?: React.ReactNode;
  afterValue?: React.ReactNode;
}

export interface HistoryLogCardProps {
  /** Array of history entries to display */
  entries?: HistoryEntry[];
  /** Custom class name for the container */
  className?: string;
  /** Custom arrow icon component */
  arrowIcon?: React.ReactNode;
  /** ARIA label for the history log container */
  ariaLabel?: string;
  /** ID for the component */
  id?: string;
}

const HistoryLogCard: React.FC<HistoryLogCardProps> = ({
  entries = [],
  className = "",
  arrowIcon,
  ariaLabel,
  id,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const entryRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (!entries.length) return;

      const currentElement = document.activeElement;
      if (!currentElement || !containerRef.current) return;

      const entryElements = entryRefs.current.filter(
        Boolean,
      ) as HTMLDivElement[];

      if (event.key === "Tab") {
        event.preventDefault();
        return;
      }

      switch (event.key) {
        case "ArrowDown":
        case "ArrowRight": {
          event.preventDefault();
          if (currentElement === containerRef.current) {
            entryElements[0]?.focus();
          } else {
            const currentIndex = entryElements.indexOf(
              currentElement as HTMLDivElement,
            );
            if (
              currentIndex !== -1 &&
              currentIndex < entryElements.length - 1
            ) {
              entryElements[currentIndex + 1]?.focus();
            }
          }
          break;
        }
        case "ArrowUp":
        case "ArrowLeft": {
          event.preventDefault();
          if (currentElement !== containerRef.current) {
            const currentIndex = entryElements.indexOf(
              currentElement as HTMLDivElement,
            );
            if (currentIndex > 0) {
              entryElements[currentIndex - 1]?.focus();
            } else if (currentIndex === 0) {
              containerRef.current?.focus();
            }
          }
          break;
        }
        case "Home": {
          event.preventDefault();
          if (currentElement !== containerRef.current) {
            containerRef.current?.focus();
          }
          break;
        }
        case "End": {
          event.preventDefault();
          if (entryElements.length > 0) {
            entryElements[entryElements.length - 1]?.focus();
          }
          break;
        }
      }
    },
    [entries.length],
  );

  const setEntryRef = useCallback(
    (index: number) => (ref: HTMLDivElement | null) => {
      entryRefs.current[index] = ref;
    },
    [],
  );

  const renderSecondaryRow = (entry: HistoryEntry) => {
    const ArrowComponent = arrowIcon || <EastArrowIcon />;
    const hasBeforeAfterValues = !!(entry.beforeValue && entry.afterValue);

    return (
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-2">
        {/* Secondary Description */}
        {entry.secondaryDescription && !hasBeforeAfterValues && (
          <div className="flex-1">{entry.secondaryDescription}</div>
        )}

        {entry.secondaryDescription && hasBeforeAfterValues && (
          <div className="min-w-0 truncate">{entry.secondaryDescription}</div>
        )}

        {entry.beforeValue && entry.afterValue && (
          <div className="flex items-center gap-2">
            <div className="min-w-0 truncate">{entry.beforeValue}</div>
            <div className="flex-shrink-0 text-gray-500">{ArrowComponent}</div>
            <div className="min-w-0 truncate">{entry.afterValue}</div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      id={id}
      className={`focus:ring-primary-accent focus-visible:ring-primary-accent flex w-full flex-col gap-4 p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 sm:p-4 ${className}`}
      role="region"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="space-y-2 sm:space-y-4">
        {entries.map((entry, index) => (
          <div
            key={entry.id}
            ref={setEntryRef(index)}
            className="focus-visible:ring-primary-accent w-full rounded pb-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
            tabIndex={-1}
          >
            <div className="flex gap-3">
              <Avatar
                id={`avatar-${entry.id}`}
                src={entry.user?.avatarUrl}
                alt={`${entry.user?.firstName} ${entry.user?.lastName}`}
                firstName={entry.user?.firstName}
                lastName={entry.user?.lastName}
                size={entry.user?.avatarSize || "sm"}
                isPlaceholder={entry.user?.isPlaceholder}
              />
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-1">
                  <div className="body2 truncate text-black">
                    {`${entry.user?.firstName} ${entry.user?.lastName}`}
                    {entry.user?.userStatus && ` ${entry.user.userStatus}`}
                  </div>
                  {entry.description && (
                    <div className="body2 min-w-0 flex-1 truncate">
                      {entry.description}
                    </div>
                  )}
                </div>
                <div className="body3 text-secondary-icon mb-2 truncate">
                  {entry.timestamp}
                </div>

                {(entry.secondaryDescription ||
                  (entry.beforeValue && entry.afterValue)) && (
                  <div className="body2 mt-3 text-black">
                    {renderSecondaryRow(entry)}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryLogCard;
