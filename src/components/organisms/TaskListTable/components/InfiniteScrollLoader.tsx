import React from "react";
import { Spinner } from "../../../atoms";

/** Controls which loading indicator is rendered during infinite scroll. */
export type LoaderVariant = "spinner" | "skeleton";

interface InfiniteScrollLoaderProps {
  hasMore: boolean;
  isLoadingMore: boolean;
  visibleColumnsCount: number;
  showColumnVisibilityToggle: boolean;
  infiniteScrollLoadingMessage?: string;
  loaderVariant?: LoaderVariant;
}

const InfiniteScrollLoader: React.FC<InfiniteScrollLoaderProps> = ({
  hasMore,
  isLoadingMore,
  visibleColumnsCount,
  showColumnVisibilityToggle,
  infiniteScrollLoadingMessage,
  loaderVariant = "skeleton",
}) => {
  if (!hasMore) return null;

  const colSpan = visibleColumnsCount + (showColumnVisibilityToggle ? 1 : 0);

  const skeletonRowCount = 3;

  // Skeleton rows variant
  if (loaderVariant === "skeleton" && isLoadingMore) {
    return (
      <>
        {Array.from({ length: skeletonRowCount }).map((_, i) => (
          <tr key={`skeleton-${i}`} className="h-[60px]">
            {Array.from({ length: visibleColumnsCount }).map((_, j) => (
              <td
                key={`skeleton-${i}-${j}`}
                className="border-secondary-accent border-r border-b px-3"
              >
                <div className="bg-tertiary-background h-4 animate-pulse rounded" />
              </td>
            ))}
            {showColumnVisibilityToggle && (
              <td className="border-secondary-accent w-[25px] border-b border-l-[2px]" />
            )}
          </tr>
        ))}
      </>
    );
  }

  return (
    <tr>
      <td colSpan={colSpan} className="relative px-4 py-8 text-center">
        <div
          className="sticky right-0 left-0 max-w-screen overflow-hidden"
          role="status"
          aria-live="polite"
        >
          {isLoadingMore ? (
            <div className="flex items-center justify-center space-x-3">
              <Spinner size={20} />
              <p className="body2 text-secondary-text">
                {infiniteScrollLoadingMessage}
              </p>
            </div>
          ) : (
            <div className="h-12" />
          )}
        </div>
      </td>
    </tr>
  );
};

export default InfiniteScrollLoader;
