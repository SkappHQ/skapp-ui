import React, { FC } from "react";

import { ChevronLeftIcon, ChevronRightIcon } from "../../../icons";

export interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onChange: (page: number) => void;
  isDisabled?: boolean;
  className?: string;
  ariaLabel?: string;
  previousPageLabel?: string;
  nextPageLabel?: string;
  getPageAriaLabel?: (page: number) => string;
}

const ELLIPSIS = "ellipsis";
const MAX_NUMBERED_BUTTONS = 6;
const EDGE_PAGE_COUNT = MAX_NUMBERED_BUTTONS - 1;
const SIBLINGS_AROUND_CURRENT = 1;

type PaginationItem = number | typeof ELLIPSIS;

const range = (start: number, end: number): number[] =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

/**
 * Builds the sequence of page numbers/ellipses to render.
 * Always shows every page when there's room; otherwise anchors on the
 * first and last page and slides a window around the current page.
 */
const getPaginationItems = (
  totalPages: number,
  currentPage: number,
): PaginationItem[] => {
  const lastPage = totalPages - 1;

  if (totalPages <= MAX_NUMBERED_BUTTONS) {
    return range(0, lastPage);
  }

  const firstPage = 0;
  const isNearStart = currentPage < EDGE_PAGE_COUNT;
  const isNearEnd = currentPage > lastPage - EDGE_PAGE_COUNT;

  if (isNearStart) {
    return [...range(firstPage, EDGE_PAGE_COUNT - 1), ELLIPSIS, lastPage];
  }

  if (isNearEnd) {
    return [
      firstPage,
      ELLIPSIS,
      ...range(lastPage - EDGE_PAGE_COUNT + 1, lastPage),
    ];
  }

  return [
    firstPage,
    ELLIPSIS,
    ...range(
      currentPage - SIBLINGS_AROUND_CURRENT,
      currentPage + SIBLINGS_AROUND_CURRENT,
    ),
    ELLIPSIS,
    lastPage,
  ];
};

const pageButtonBase =
  "flex h-8 w-8 items-center justify-center rounded-md border body2 transition-colors";
const pageButtonVariant = {
  active:
    "cursor-default border-primary-accent bg-primary-background text-primary-accent",
  disabled:
    "cursor-not-allowed border-border-surface-secondary bg-secondary-accent text-disabled-text",
  default:
    "cursor-pointer border-border-surface-secondary bg-white text-secondary-text hover:bg-secondary-background",
};

const chevronButtonBase =
  "flex h-8 w-8 items-center justify-center rounded-md border border-border-surface-secondary transition-colors";
const chevronButtonVariant = {
  enabled: "cursor-pointer hover:bg-secondary-background",
  disabled: "cursor-not-allowed bg-secondary-accent border-secondary-accent",
};

const getPageButtonClassName = (isActive: boolean, isDisabled: boolean): string => {
  let variant: string;
  if (isActive) {
    variant = pageButtonVariant.active;
  } else if (isDisabled) {
    variant = pageButtonVariant.disabled;
  } else {
    variant = pageButtonVariant.default;
  }
  return `${pageButtonBase} ${variant}`;
};

const ellipsisButtonClassName = `${pageButtonBase} cursor-default border-border-surface-secondary bg-white text-secondary-text`;

const getChevronButtonClassName = (isDisabled: boolean) =>
  `${chevronButtonBase} ${isDisabled ? chevronButtonVariant.disabled : chevronButtonVariant.enabled}`;

const getIconFill = (isDisabled: boolean) =>
  isDisabled ? "var(--color-disabled-text)" : "var(--color-secondary-icon)";

/**
 * Numbered pagination nav with prev/next chevrons. Label props are used as-is
 * (no built-in i18n defaults) — pass translated strings from the consuming app.
 *
 * @param totalPages - Total number of pages
 * @param currentPage - Current active page (0-based)
 * @param onChange - Called when the page changes. Receives the new page number (0-based)
 * @param isDisabled - Disables all pagination controls
 * @param className - CSS class name for the container
 * @param ariaLabel - ARIA label for the pagination nav
 * @param previousPageLabel - ARIA label for the previous-page button
 * @param nextPageLabel - ARIA label for the next-page button
 * @param getPageAriaLabel - Builds the ARIA label for a page button. Receives the 1-based page number
 */
const Pagination: FC<PaginationProps> = ({
  totalPages,
  currentPage,
  onChange,
  isDisabled = false,
  className = "",
  ariaLabel,
  previousPageLabel,
  nextPageLabel,
  getPageAriaLabel,
}) => {
  if (totalPages <= 1) return null;

  const paginationItems = getPaginationItems(totalPages, currentPage);
  const isPrevDisabled = isDisabled || currentPage === 0;
  const isNextDisabled = isDisabled || currentPage === totalPages - 1;

  return (
    <nav
      aria-label={ariaLabel}
      className={`flex items-center gap-2 ${className}`}
    >
      <button
        onClick={() => onChange(currentPage - 1)}
        disabled={isPrevDisabled}
        aria-label={previousPageLabel}
        className={getChevronButtonClassName(isPrevDisabled)}
      >
        <ChevronLeftIcon fill={getIconFill(isPrevDisabled)} />
      </button>

      {paginationItems.map((item, index) => {
        if (item === ELLIPSIS) {
          return (
            <button
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className={ellipsisButtonClassName}
            >
              …
            </button>
          );
        }

        const isActive = item === currentPage;

        return (
          <button
            key={item}
            onClick={() => onChange(item)}
            disabled={isDisabled}
            aria-label={getPageAriaLabel?.(item + 1)}
            className={getPageButtonClassName(isActive, isDisabled)}
          >
            {item + 1}
          </button>
        );
      })}

      <button
        onClick={() => onChange(currentPage + 1)}
        disabled={isNextDisabled}
        aria-label={nextPageLabel}
        className={getChevronButtonClassName(isNextDisabled)}
      >
        <ChevronRightIcon fill={getIconFill(isNextDisabled)} />
      </button>
    </nav>
  );
};

export default Pagination;
